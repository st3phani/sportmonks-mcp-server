# Endpoint Mapping Template

Use this template to track endpoint coverage and MCP tool design. Keep one row per endpoint.

| Area | Endpoint | Method | MCP Tool Name | Required Params | Optional Params | Includes/Relations | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fixtures | /fixtures | GET | sportmonks.fixtures.list | `per_page` | `include`, `select`, `filters`, `cursor` | `venue`, `league` | List fixtures |
| Fixtures | /fixtures/{id} | GET | sportmonks.fixtures.get | `id` | `include`, `select` | `venue`, `league`, `participants` | Fixture detail |

## Guidelines
- **Tool naming**: use a consistent prefix (e.g., `sportmonks.*`).
- **Params**: declare required vs optional inputs explicitly.
- **Includes**: list common relations to expose as `include` choices.
- **Notes**: capture quirks, rate-limit considerations, or response size concerns.
