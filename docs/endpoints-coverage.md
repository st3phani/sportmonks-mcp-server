# Endpoint Coverage

## Source of truth
- The official API docs and the official Postman collection are the authoritative sources for the complete endpoint catalog. Several endpoint pages link the Postman collection as the "complete and up-to-date list" of endpoints. citeturn0search5turn0search6

## Coverage goal
- Expose **all endpoints** defined in the official catalog via MCP tools.
- Maintain parity with the Postman collection as it changes. citeturn0search5

## Entities and endpoint structure
Endpoints are organized around football entities (e.g., fixtures, teams) and generally provide list and detail operations. citeturn1search0

## Implementation approach
- Create a tool registry that maps each API endpoint to a stable MCP tool name.
- Use a shared request builder that supports authentication and the standard query options (`select`, `include`, `filters`, `sortBy`, `cursor`). citeturn0search4turn1search4
- Add automated coverage checks that compare implemented endpoints against the Postman collection. citeturn0search5
