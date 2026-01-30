import 'dotenv/config';

const required = [
  'SPORTMONKS_API_KEY',
  'SPORTMONKS_BASE_URL',
  'SPORTMONKS_SPORT',
  'SPORTMONKS_VERSION'
];

const optional = [
  'SPORTMONKS_AUTH_MODE',
  'SPORTMONKS_TIMEOUT_MS',
  'SPORTMONKS_MAX_RETRIES',
  'SPORTMONKS_RETRY_BASE_MS',
  'SPORTMONKS_WIDGET_SCRIPT_URL',
  'SPORTMONKS_H2H_TEAM1',
  'SPORTMONKS_H2H_TEAM2',
  'SPORTMONKS_H2H_SEASON_ID',
  'SPORTMONKS_LOG_LEVEL',
  'SPORTMONKS_CACHE_TTL_MS',
  'SPORTMONKS_CACHE_PATHS',
  'SPORTMONKS_CACHE_ALL',
  'SPORTMONKS_VALIDATE_RESPONSE',
  'SPORTMONKS_CB_ENABLED',
  'SPORTMONKS_CB_FAILURE_THRESHOLD',
  'SPORTMONKS_CB_WINDOW_MS',
  'SPORTMONKS_CB_COOLDOWN_MS',
  'SPORTMONKS_ALLOW_NON_IDEMPOTENT_RETRY'
];

const missing = required.filter((key) => !process.env[key] || String(process.env[key]).trim() === '');

if (missing.length > 0) {
  console.error(`Missing required env vars: ${missing.join(', ')}`);
  process.exit(1);
}

const emptyOptional = optional.filter((key) => !process.env[key] || String(process.env[key]).trim() === '');
if (emptyOptional.length > 0) {
  console.warn(`Optional env vars not set: ${emptyOptional.join(', ')}`);
}

console.log('Environment OK.');
