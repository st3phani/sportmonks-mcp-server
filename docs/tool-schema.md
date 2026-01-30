# MCP Tool Schema

## Tool naming
Use a stable prefix and mirror the endpoint path:
- Example: `sportmonks.football.fixtures.list` → `GET /v3/football/fixtures`
- Example: `sportmonks.core.countries.list` → `GET /v3/core/countries`

## Required inputs
- `pathParams` for any `{id}` segments
- `query` object for standard options (`include`, `select`, `filters`, `sortBy`, `cursor`, `locale`) when supported

## Standard query options
Sportmonks API v3 documents the following request modifiers and their syntax:
- **include** (relations) with support for nested includes and include delimiters. citeturn0search6turn0search7
- **select** (field selection) to limit response size. citeturn0search6turn0search7
- **filters** via the filters endpoints and query syntax. citeturn0search7turn0search9
- **sortBy** for ordering (when supported). citeturn0search7
- **cursor** for pagination. citeturn1search4

## Example tool input (TypeScript-ish)
```ts
{
  pathParams: { id: 123 },
  query: {
    include: "team;venue",
    select: "id,name,starts_at",
    sortBy: "starts_at",
    cursor: "eyJpZCI6MTIzfQ=="
  }
}
```

## Output shape
- Default to **raw API response** from Sportmonks.
- Optionally add a `summary` field for common views (fixtures list, standings table).
