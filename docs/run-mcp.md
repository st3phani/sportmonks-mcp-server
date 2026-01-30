# Run sportmonks-mcp-server

## Local
```bash
npm install
npm run dev
```

## Smoke test
```bash
npm run smoke
```

## Environment
All configuration is read from `.env` in this repo (and in any project that uses this MCP server):
- `SPORTMONKS_API_KEY` (required)
- `SPORTMONKS_BASE_URL`, `SPORTMONKS_VERSION`, `SPORTMONKS_SPORT`
- retry/timeouts settings
- widget script URL
- logging (`SPORTMONKS_LOG_LEVEL`)
- caching (`SPORTMONKS_CACHE_TTL_MS`, `SPORTMONKS_CACHE_PATHS`, `SPORTMONKS_CACHE_ALL`)
- response validation (`SPORTMONKS_VALIDATE_RESPONSE`)
- circuit breaker (`SPORTMONKS_CB_ENABLED`, `SPORTMONKS_CB_FAILURE_THRESHOLD`, `SPORTMONKS_CB_WINDOW_MS`, `SPORTMONKS_CB_COOLDOWN_MS`)
- retries for non-idempotent requests (`SPORTMONKS_ALLOW_NON_IDEMPOTENT_RETRY`)
