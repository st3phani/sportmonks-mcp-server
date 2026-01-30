export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'silent';

const LEVEL_ORDER: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 50
};

function normalizeLevel(value?: string): LogLevel {
  const raw = (value || '').toLowerCase();
  if (raw === 'debug' || raw === 'info' || raw === 'warn' || raw === 'error' || raw === 'silent') {
    return raw;
  }
  return 'info';
}

const envLevel = normalizeLevel(process.env.SPORTMONKS_LOG_LEVEL);

function canLog(level: LogLevel) {
  return LEVEL_ORDER[level] >= LEVEL_ORDER[envLevel] && envLevel !== 'silent';
}

export const logger = {
  debug(message: string, meta?: Record<string, unknown>) {
    if (!canLog('debug')) return;
    console.debug(message, meta ?? {});
  },
  info(message: string, meta?: Record<string, unknown>) {
    if (!canLog('info')) return;
    console.info(message, meta ?? {});
  },
  warn(message: string, meta?: Record<string, unknown>) {
    if (!canLog('warn')) return;
    console.warn(message, meta ?? {});
  },
  error(message: string, meta?: Record<string, unknown>) {
    if (!canLog('error')) return;
    console.error(message, meta ?? {});
  }
};
