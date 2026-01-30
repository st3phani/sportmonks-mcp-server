# sportmonks-mcp-server (Football API v3)

## Overview
This project provides sportmonks-mcp-server, a Node/TypeScript MCP Server that exposes the Sportmonks Football API v3 and Football Widgets so you can build backend applications on top of the REST APIs and widget embeds. The goal is to make all API endpoints available via MCP tools while supporting widget discovery and embed workflows.

## Official links
- Docs: https://docs.sportmonks.com/v3
- Website: https://www.sportmonks.com

## Scope
We expose the full endpoint catalog listed in the official API v3 endpoints index (e.g., livescores, fixtures, leagues, seasons, statistics, schedules, stages, rounds, standings, teams, players, squads, match facts, rankings, coaches, referees, transfers, venues, TV stations, xG, predictions, odds feeds, markets, bookmakers, news, rivals, commentaries, and more). The official Postman collection is the reference for the complete, up-to-date endpoint list.

## Backend role
- **Integration layer**: sportmonks-mcp-server fetches data from Sportmonks on demand.
- **Current + historical**: Supports both live/current data and historical data.
- **No storage**: sportmonks-mcp-server is stateless; persistence and analytics belong in the consuming backend.

## Capabilities
- **All endpoints as MCP tools**: Each Sportmonks API endpoint is exposed as a tool with predictable naming.
- **Query support**: Built-in handling for `include`, `select`, `filters`, `sortBy`, and pagination parameters.
- **Endpoint discovery**: Prompt tools to search endpoints by keyword or folder.
- **Pagination helper**: `sportmonks.paginate` aggregates multi-page results.
- **Widgets**: Tooling to build widget configs and embed snippets.
- **Auth handling**: API key injection via header or query (`SPORTMONKS_AUTH_MODE`).
- **Reliability**: Retries with backoff, circuit breaker, and timeout control.
- **Caching**: Optional in-memory cache for read-heavy endpoints.
- **Observability**: Structured logging and request timing metadata.
- **Validation**: Input validation per tool and optional response shape validation.

## Authentication
Sportmonks API requests require an API token, provided either as a query parameter or via the `Authorization` header. Store your token securely in `.env` as `SPORTMONKS_API_KEY`.

## Request Options & Query Syntax
The API supports common request modifiers such as `select` (field selection), `include` (relations), and `filters`, with separators like `;`, `:`, and `,` for chained includes and field scoping. These are exposed in the MCP server as query parameters or structured tool inputs.

## Rate Limits & Error Handling
The MCP server surfaces errors consistently and supports retry/backoff. Refer to the docs folder for the exact handling strategy.

## Football Widgets Support
We include widget support for discovery, configuration, and embed snippets, matching the Football Widgets flow.

## Implementation Notes
- Node/TypeScript MCP server that maps tools/resources to Sportmonks endpoints and widget embed data.
- All endpoints are exposed; endpoint coverage is validated against the Postman collection.
- Widget tooling supports discovery of available widgets, configuration options, and generation of embed snippets.
- Includes pagination helper tooling, optional caching, and structured request logging.
- Adds a circuit breaker with conservative defaults and disables retries for non-idempotent requests by default.

## Documentation
Start here for project docs and MCP usage:
- `docs/README.md` - Documentation index
- `docs/overview.md` - Project goal and scope
- `docs/setup.md` - Local setup and environment
- `docs/authentication.md` - Sportmonks authentication basics
- `docs/request-options.md` - Query parameters (select/include/filters/pagination)
- `docs/endpoints-coverage.md` - Endpoint coverage strategy
- `docs/rate-limits.md` - Rate limits and error handling
- `docs/widgets.md` - Football Widgets support and embed flow
- `docs/mcp-server-design.md` - MCP server design notes and tool mapping
- `docs/architecture.md` - High-level architecture diagram
- `docs/endpoint-mapping-template.md` - Template for endpoint/tool coverage tracking
- `docs/endpoint-dependencies.md` - Endpoint dependency diagram (flows, relationships, ID dependencies)
- `docs/endpoint-catalog.md` - Source-of-truth endpoint catalog and coverage policy
- `docs/tool-schema.md` - MCP tool naming and input/output schema conventions
- `docs/caching-rate-limit.md` - Caching, quota handling, and backoff strategy
- `docs/retries-timeouts.md` - Error handling, retry policy, and timeouts
- `docs/widget-config.md` - Widget configuration and embed snippet support
- `endpoints/endpoint-map.json` - Generated endpoint map (requires Postman collection input)
- `endpoints/endpoint-map.csv` - CSV version of the generated endpoint map
- `endpoints/endpoint-meta.json` - Generated endpoint metadata (query support per endpoint)
- `endpoints/endpoint-reference.md` - Generated endpoint reference (by folder)
- `endpoints/endpoint-overrides.json` - Manual overrides for query param validation
- `docs/run-mcp.md` - How to run the MCP server and smoke test
