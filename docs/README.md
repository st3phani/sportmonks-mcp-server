# Documentation Index

sportmonks-mcp-server acts as a stateless integration layer for backend apps, exposing both current and historical Sportmonks data plus widget tooling. Data persistence and analytics remain the responsibility of the consuming backend.

- `docs/overview.md` - Project goal and scope.
- `docs/setup.md` - Local setup and environment.
- `docs/authentication.md` - Sportmonks authentication basics.
- `docs/request-options.md` - Query parameters (select/include/filters/pagination).
- `docs/endpoints-coverage.md` - Endpoint coverage strategy.
- `docs/rate-limits.md` - Rate limits and error handling.
- `docs/widgets.md` - Football Widgets support and embed flow.
- `docs/mcp-server-design.md` - MCP server design notes and tool mapping.
- `docs/architecture.md` - High-level architecture diagram.
- `docs/endpoint-mapping-template.md` - Template for endpoint/tool coverage tracking.
- `docs/endpoint-dependencies.md` - Endpoint dependency diagram (flows, relationships, ID dependencies).
- `docs/endpoint-catalog.md` - Source-of-truth endpoint catalog and coverage policy.
- `docs/tool-schema.md` - MCP tool naming and input/output schema conventions.
- `docs/caching-rate-limit.md` - Caching, quota handling, and backoff strategy.
- `docs/retries-timeouts.md` - Error handling, retry policy, and timeouts.
- `docs/widget-config.md` - Widget configuration and embed snippet support.
- `endpoints/endpoint-map.json` - Generated endpoint map (requires Postman collection input).
- `endpoints/endpoint-map.csv` - CSV version of the generated endpoint map.
- `endpoints/endpoint-meta.json` - Generated endpoint metadata (query support per endpoint).
- `endpoints/endpoint-reference.md` - Generated endpoint reference (by folder).
- `endpoints/endpoint-overrides.json` - Manual overrides for query param validation.
- `docs/run-mcp.md` - How to run the MCP server and smoke test.
- `postman/API3.postman_collection.json` - Official Postman collection (source for generated maps).
- `postman/Sportmonks API V3.postman_environment.json` - Postman environment (base URL + variables).

## Examples

### Head-to-head fixtures (MCP tool)
```bash
node --import tsx/esm src/cli.ts tool sportmonks.fixtures.head-to-head.get \
  '{"path":{"firstTeam":2447,"secondTeam":2650},"query":{"include":"participants;venue","select":"id,name,starting_at"}}'
```

### Widget snippet (MCP tool)
```bash
node --import tsx/esm src/cli.ts tool sportmonks.widget.flow \
  '{"widgetType":"team","widgetId":"team-2447","language":"en","theme":"light"}'
```

### Pagination helper (MCP tool)
```bash
node --import tsx/esm src/cli.ts tool sportmonks.paginate \
  '{"toolName":"sportmonks.fixtures.list","mode":"page","maxPages":3,"pageSize":50}'
```
