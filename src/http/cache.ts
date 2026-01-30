type CacheEntry = {
  expiresAt: number;
  value: unknown;
};

const cache = new Map<string, CacheEntry>();

function getTtlMs() {
  const ttl = Number(process.env.SPORTMONKS_CACHE_TTL_MS || 0);
  return Number.isFinite(ttl) ? ttl : 0;
}

function getAllowlist() {
  const raw = process.env.SPORTMONKS_CACHE_PATHS || '';
  return raw
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);
}

function cacheAllEnabled() {
  return String(process.env.SPORTMONKS_CACHE_ALL || '').toLowerCase() === 'true';
}

export function buildCacheKey(method: string, url: string) {
  return `${method.toUpperCase()} ${url}`;
}

export function shouldCacheRequest(method: string, url: string) {
  if (method.toUpperCase() !== 'GET') return false;
  const ttl = getTtlMs();
  if (ttl <= 0) return false;
  if (cacheAllEnabled()) return true;
  const allowlist = getAllowlist();
  if (allowlist.length === 0) return false;
  return allowlist.some(pattern => url.includes(pattern));
}

export function getCachedValue(key: string) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

export function setCachedValue(key: string, value: unknown) {
  const ttl = getTtlMs();
  if (ttl <= 0) return;
  cache.set(key, { expiresAt: Date.now() + ttl, value });
}

export function clearCache() {
  cache.clear();
}
