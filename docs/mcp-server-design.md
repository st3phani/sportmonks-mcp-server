# sportmonks-mcp-server Design Notes

## Tool naming
- Use stable, descriptive tool names that map directly to API endpoints.
- Prefer a consistent prefix (e.g., `sportmonks.*`) to avoid collisions.
- Tool stubs are generated from `endpoints/endpoint-map.json` into `src/tools/generated.ts`.

## Resources and prompts
- **Resources**: `sportmonks://endpoint-map`, `sportmonks://endpoint-map.csv`, `sportmonks://config`
- **Resource template**: `sportmonks://endpoint/{toolName}` (lookup by tool name)
- **Resource template**: `sportmonks://endpoint-by-path/{path}` (lookup by HTTP path)
- **Resource template**: `sportmonks://tool/{toolName}` (tool metadata)
- **Prompts**:
  - `sportmonks.endpoint-lookup` (keyword-based endpoint search)
  - `sportmonks.build-query` (suggest query params for a request)
  - `sportmonks.suggest-endpoint` (suggest endpoints for a goal)
  - `sportmonks.list-tools-by-folder` (list tools for a folder/category)

## Utility tools
- `sportmonks.health-check` (calls a low-cost endpoint to verify auth/base URL)
- `sportmonks.paginate` (iterates a paginated endpoint and returns a combined dataset)
- `sportmonks.widget.build` (returns an embed snippet for widgets)
- `sportmonks.widget.configure` (returns a widget configuration object)
- `sportmonks.widget.flow` (returns config + embed snippet)

## Prompt examples

### `sportmonks.build-query`
Input:
```json
{
  "intent": "List fixtures for today with teams and venue",
  "include": "participants;venue",
  "select": "id,name,starting_at",
  "sortBy": "starting_at"
}
```

### `sportmonks.suggest-endpoint`
Input:
```json
{
  "goal": "upcoming fixtures for a team"
}
```

### `sportmonks.list-tools-by-folder`
Input:
```json
{
  "folder": "Fixtures"
}
```

## Request execution
- Centralize HTTP request logic with auth injection and query parameter handling.
- Provide structured tool inputs for `include`, `select`, `filters`, `sortBy`, and `cursor` when applicable.
- Optional caching with TTL + allowlist for read-heavy endpoints.
- Log request timings, status codes, retries, and rate-limit metadata.
- Circuit breaker protects upstream during error spikes (open/half-open/closed).
- Retries for non-idempotent methods are disabled by default.

## Backend integration role
- sportmonks-mcp-server is a **stateless integration layer** for backend apps.
- It **retrieves current and historical data** from Sportmonks on demand.
- It **does not store data**; persistence, caching, and analytics belong in the consuming backend.

## Response shaping
- Return raw payloads by default.
- Add optional output shaping for common use cases (e.g., extracting fixtures, standings, or squad lists).

## Pagination helper
Use `sportmonks.paginate` to iterate `cursor` or `page`-based endpoints and aggregate results.
The tool accepts `toolName`, `pathParams`, `query`, `mode`, `maxPages`, `pageSize`, and `delayMs`.

## Widget tooling
- Treat widget generation as tools that return embed snippets and configuration metadata.
- Validate required widget parameters before returning the snippet.

## Testing strategy (planned)
- Endpoint coverage tests should verify parity with the Postman collection.
- Add contract tests for at least one endpoint per entity group.
- Add snapshot tests for widget snippet generation.
