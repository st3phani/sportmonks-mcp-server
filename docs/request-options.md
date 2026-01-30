# Request Options & Query Syntax

Sportmonks API v3 provides several request modifiers for efficiency and control:

## Select (field selection)
Use `select` to limit returned fields and reduce payload size. citeturn0search4turn0search6

## Include (relationships)
Use `include` to load related data in a single request. Includes can be nested; the docs allow chained relationships (e.g., `include=team;venue`). citeturn0search4turn0search6

## Filters
Filters can be applied via dedicated filter endpoints and query syntax to constrain results. The v3 docs include a filters endpoint for listing available filters per entity. citeturn0search5

## Sorting
Some endpoints support `sortBy` to order results. citeturn0search6

## Pagination
API v3 uses cursor-based pagination with a `cursor` parameter. This should be exposed as an MCP input for list endpoints. citeturn1search4

## Notes for MCP tool design
- Always pass through `select`, `include`, `filters`, `sortBy`, and `cursor` when supported.
- Validate request parameters per endpoint and surface clear errors for unsupported options.
