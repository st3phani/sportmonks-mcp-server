# Endpoint Catalog & Coverage

## Source of truth
The **official Postman collection** is the authoritative, complete, and up-to-date list of endpoints. The MCP server must stay in sync with this collection. citeturn0search9

## Coverage policy
- **Expose all endpoints** listed in the Postman collection.
- Keep a generated endpoint map in version control (see `docs/endpoint-mapping-template.md`).
- Generate endpoint metadata to validate query support (see `endpoints/endpoint-meta.json`).
- Re-generate the map whenever the Postman collection changes. citeturn0search9

## Generated docs
- `endpoints/endpoint-reference.md` is generated from `endpoints/endpoint-meta.json` for quick browsing by folder.

## Overrides
Use `endpoints/endpoint-overrides.json` to manually allow/deny query params per endpoint when Postman metadata is incomplete.

## Base URL families
The docs show multiple base paths under API v3, such as:
- Football: `https://api.sportmonks.com/v3/football/...`
- Odds: `https://api.sportmonks.com/v3/odds/...`
- Core: `https://api.sportmonks.com/v3/core/...` (shown in the Postman collection examples)

The MCP server should support all base paths found in the collection. citeturn0search2turn0search6turn0search9

## Endpoint model
Each endpoint should map to a single MCP tool with:
- **Method** (GET/POST etc.)
- **Path** (including path params)
- **Standard query options** (`include`, `select`, `filters`, `sortBy`, `cursor`, `locale`) when supported

Endpoint-specific limits (such as include depth) must be enforced per endpoint page. citeturn0search2turn0search3turn0search7
