# Setup

## Environment
- **Node/TypeScript** project.
- `SPORTMONKS_API_KEY` must be present in `.env` (required for Sportmonks API access).

## Base URL
The client builds requests as:

```text
{SPORTMONKS_BASE_URL}/{SPORTMONKS_VERSION}/{SPORTMONKS_SPORT}/...
```

## Local configuration (planned)
- MCP server reads `SPORTMONKS_API_KEY` from `.env` and injects it into every Sportmonks request.
- A single configuration point should allow base URL overrides for testing.

## Development commands
```bash
npm install
npm run dev
node --import tsx/esm src/cli.ts
npm test
node --import tsx/esm src/cli.ts tool sportmonks.health-check
node --import tsx/esm src/cli.ts tool sportmonks.widget.build '{"widgetType":"team","widgetId":"team-123","scriptUrl":"https://widgets.example.com/embed.js"}'
node --import tsx/esm src/cli.ts tool sportmonks.widget.configure '{"widgetType":"league","widgetId":"lg-1","language":"en","theme":"dark"}'
node --import tsx/esm src/cli.ts tool sportmonks.widget.flow '{"widgetType":"team","widgetId":"team-1","scriptUrl":"https://widgets.example.com/embed.js"}'
npm run test:integration
```

## Environment variables
- `SPORTMONKS_API_KEY` (required)
- `SPORTMONKS_BASE_URL` (optional, default `https://api.sportmonks.com`)
- `SPORTMONKS_SPORT` (optional, default `football`)
- `SPORTMONKS_VERSION` (optional, default `v3`)
- `SPORTMONKS_AUTH_MODE` (`header` or `query`, default `header`)
- `SPORTMONKS_TIMEOUT_MS` (optional, default `15000`)
- `SPORTMONKS_MAX_RETRIES` (optional, default `2`)
- `SPORTMONKS_RETRY_BASE_MS` (optional, default `500`)
- `SPORTMONKS_WIDGET_SCRIPT_URL` (optional, required for widget snippet generation)
- `SPORTMONKS_H2H_TEAM1` (optional, fixed team ID for head-to-head test)
- `SPORTMONKS_H2H_TEAM2` (optional, fixed team ID for head-to-head test)
- `SPORTMONKS_H2H_SEASON_ID` (optional, season ID used to pick two stable teams for head-to-head tests)
- `SPORTMONKS_LOG_LEVEL` (optional, `debug|info|warn|error|silent`, default `info`)
- `SPORTMONKS_CACHE_TTL_MS` (optional, default `0` = disabled)
- `SPORTMONKS_CACHE_PATHS` (optional, comma-separated URL substrings to cache, e.g. `/leagues,/seasons`)
- `SPORTMONKS_CACHE_ALL` (optional, `true|false`, default `false`)
- `SPORTMONKS_VALIDATE_RESPONSE` (optional, `off|warn|strict`, default `off`)
- `SPORTMONKS_CB_ENABLED` (optional, default `true`)
- `SPORTMONKS_CB_FAILURE_THRESHOLD` (optional, default `5`)
- `SPORTMONKS_CB_WINDOW_MS` (optional, default `30000`)
- `SPORTMONKS_CB_COOLDOWN_MS` (optional, default `15000`)
- `SPORTMONKS_ALLOW_NON_IDEMPOTENT_RETRY` (optional, default `false`)

## Head-to-head test selection
By default, the integration test tries to find two teams from live fixtures. If you want
more stable results, set `SPORTMONKS_H2H_SEASON_ID` to a season from the league you want
to target and the test will pick the first two teams from that season. For deterministic
IDs, set `SPORTMONKS_H2H_TEAM1` and `SPORTMONKS_H2H_TEAM2`.

## Example env file
Copy `.env.example` to `.env` and set your `SPORTMONKS_API_KEY`.
All configuration for this MCP server lives in `.env` (both here and in any project that uses this MCP server).

## Env loading
The server and CLI load `.env` automatically via `dotenv` (see `src/env.ts`).
