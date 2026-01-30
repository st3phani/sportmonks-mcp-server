import { logger } from '../logging/logger.js';
import { buildCacheKey, getCachedValue, setCachedValue, shouldCacheRequest } from './cache.js';
import { CircuitBreaker } from './circuit-breaker.js';

export type RequestConfig = {
  method: string;
  url: string;
  query?: Record<string, unknown>;
  body?: unknown;
};

export type ClientConfig = {
  apiKey?: string;
  authMode?: 'header' | 'query';
  timeoutMs?: number;
  maxRetries?: number;
  retryBaseMs?: number;
  logContext?: Record<string, unknown>;
};

const DEFAULT_TIMEOUT_MS = 15_000;
const DEFAULT_MAX_RETRIES = 2;
const DEFAULT_RETRY_BASE_MS = 500;
const DEFAULT_CB_FAILURE_THRESHOLD = 5;
const DEFAULT_CB_WINDOW_MS = 30_000;
const DEFAULT_CB_COOLDOWN_MS = 15_000;

const circuitBreaker = new CircuitBreaker({
  enabled: String(process.env.SPORTMONKS_CB_ENABLED || '').toLowerCase() === 'true',
  failureThreshold:
    Number(process.env.SPORTMONKS_CB_FAILURE_THRESHOLD) || DEFAULT_CB_FAILURE_THRESHOLD,
  windowMs: Number(process.env.SPORTMONKS_CB_WINDOW_MS) || DEFAULT_CB_WINDOW_MS,
  cooldownMs: Number(process.env.SPORTMONKS_CB_COOLDOWN_MS) || DEFAULT_CB_COOLDOWN_MS
});

type RateLimitInfo = {
  limit?: number;
  remaining?: number;
  reset?: number;
  resetMs?: number;
  retryAfterMs?: number;
};

function buildQueryString(query?: Record<string, unknown>): string {
  if (!query) return '';
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      params.set(key, value.map(v => String(v)).join(','));
      continue;
    }
    if (typeof value === 'object') {
      params.set(key, JSON.stringify(value));
      continue;
    }
    params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

function withAuth(url: string, apiKey: string, authMode: 'header' | 'query', query?: Record<string, unknown>) {
  if (authMode === 'query') {
    return {
      url: `${url}${buildQueryString({ ...query, api_token: apiKey })}`,
      headers: {}
    };
  }
  return {
    url: `${url}${buildQueryString(query)}`,
    headers: { Authorization: apiKey }
  };
}

function parseRateLimitHeaders(headers: Headers): RateLimitInfo {
  const getNumber = (value: string | null) => {
    if (!value) return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  };
  const limit =
    getNumber(headers.get('x-ratelimit-limit')) ??
    getNumber(headers.get('x-rate-limit-limit'));
  const remaining =
    getNumber(headers.get('x-ratelimit-remaining')) ??
    getNumber(headers.get('x-rate-limit-remaining'));
  const reset =
    getNumber(headers.get('x-ratelimit-reset')) ??
    getNumber(headers.get('x-rate-limit-reset'));
  const resetMs = getNumber(headers.get('x-rate-limit-reset-ms'));
  const retryAfterHeader = headers.get('retry-after');
  const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : undefined;
  const retryAfterMs = Number.isFinite(retryAfter) ? retryAfter! * 1000 : undefined;
  return { limit, remaining, reset, resetMs, retryAfterMs };
}

function inferDelayMs(rateLimit: RateLimitInfo, fallbackMs: number) {
  if (rateLimit.retryAfterMs && rateLimit.retryAfterMs > 0) return rateLimit.retryAfterMs;
  if (rateLimit.resetMs && rateLimit.resetMs > 0) return rateLimit.resetMs;
  if (rateLimit.reset && rateLimit.reset > 0) {
    const resetMs = rateLimit.reset * 1000 - Date.now();
    if (resetMs > 0) return resetMs;
  }
  return fallbackMs;
}

async function sleep(ms: number) {
  await new Promise(resolve => setTimeout(resolve, ms));
}

export async function request(config: RequestConfig, clientConfig: ClientConfig = {}): Promise<unknown> {
  const apiKey = clientConfig.apiKey || process.env.SPORTMONKS_API_KEY;
  if (!apiKey) {
    throw new Error('Missing API key. Set SPORTMONKS_API_KEY in .env.');
  }

  const authMode = clientConfig.authMode || (process.env.SPORTMONKS_AUTH_MODE as 'header' | 'query') || 'header';
  const timeoutMs = clientConfig.timeoutMs ?? (Number(process.env.SPORTMONKS_TIMEOUT_MS) || DEFAULT_TIMEOUT_MS);
  const maxRetries = clientConfig.maxRetries ?? (Number(process.env.SPORTMONKS_MAX_RETRIES) || DEFAULT_MAX_RETRIES);
  const retryBaseMs = clientConfig.retryBaseMs ?? (Number(process.env.SPORTMONKS_RETRY_BASE_MS) || DEFAULT_RETRY_BASE_MS);

  let attempt = 0;
  const body = config.body ? JSON.stringify(config.body) : undefined;
  const method = config.method.toUpperCase();
  const logMeta = clientConfig.logContext || {};
  const allowNonIdempotentRetry =
    String(process.env.SPORTMONKS_ALLOW_NON_IDEMPOTENT_RETRY || '').toLowerCase() === 'true';

  while (true) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    const startedAt = Date.now();

    try {
      const auth = withAuth(config.url, apiKey, authMode, config.query);
      if (!circuitBreaker.allowRequest()) {
        const snapshot = circuitBreaker.getSnapshot();
        logger.warn('circuit.open', { url: auth.url, method, ...snapshot, ...logMeta });
        throw new Error('Circuit breaker open. Request blocked.');
      }
      const cacheKey = buildCacheKey(method, auth.url);
      if (shouldCacheRequest(method, auth.url)) {
        const cached = getCachedValue(cacheKey);
        if (cached) {
          logger.debug('cache.hit', { url: auth.url, method, ...logMeta });
          return cached;
        }
      }

      logger.debug('request.start', { url: auth.url, method, attempt, ...logMeta });
      const res = await fetch(auth.url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...auth.headers
        },
        body,
        signal: controller.signal
      });

      const rateLimit = parseRateLimitHeaders(res.headers);
      if (!res.ok) {
        const status = res.status;
        const text = await res.text();
        const elapsedMs = Date.now() - startedAt;
        logger.warn('request.error', { url: auth.url, method, status, attempt, elapsedMs, ...rateLimit, ...logMeta });
        circuitBreaker.recordFailure();
        const retryable = status === 429 || status >= 500;
        const isIdempotent = method === 'GET' || method === 'HEAD';
        if (retryable && attempt < maxRetries && (isIdempotent || allowNonIdempotentRetry)) {
          const fallback = retryBaseMs * Math.pow(2, attempt);
          const delay = status === 429 ? inferDelayMs(rateLimit, fallback) : fallback;
          attempt += 1;
          logger.info('request.retry', { url: auth.url, method, status, attempt, delayMs: delay, ...logMeta });
          await sleep(delay);
          continue;
        }
        throw new Error(`Sportmonks API error ${status}: ${text}`);
      }

      const elapsedMs = Date.now() - startedAt;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const payload = await res.json();
        if (payload && typeof payload === 'object') {
          (payload as Record<string, unknown>).__meta = {
            rateLimit,
            elapsedMs
          };
        }
        if (shouldCacheRequest(method, auth.url)) {
          setCachedValue(cacheKey, payload);
          logger.debug('cache.store', { url: auth.url, method, elapsedMs, ...logMeta });
        }
        circuitBreaker.recordSuccess();
        logger.info('request.ok', { url: auth.url, method, status: res.status, elapsedMs, ...logMeta });
        return payload;
      }
      const text = await res.text();
      if (shouldCacheRequest(method, auth.url)) {
        setCachedValue(cacheKey, text);
        logger.debug('cache.store', { url: auth.url, method, elapsedMs, ...logMeta });
      }
      circuitBreaker.recordSuccess();
      logger.info('request.ok', { url: auth.url, method, status: res.status, elapsedMs, ...logMeta });
      return text;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        circuitBreaker.recordFailure();
        logger.warn('request.timeout', { url: config.url, method, attempt, ...logMeta });
      }
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }
}
