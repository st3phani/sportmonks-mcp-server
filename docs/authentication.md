# Authentication

Sportmonks API v3 requires an API token. The docs show two supported methods:
- **Query parameter**: `?api_token=YOUR_TOKEN`
- **Authorization header**: `Authorization: YOUR_TOKEN`

Both are documented and supported for v3 requests. citeturn0search0turn0search1

## MCP behavior (planned)
- Prefer the Authorization header by default.
- Allow explicit override to query parameter for compatibility with specific endpoints or tooling.
