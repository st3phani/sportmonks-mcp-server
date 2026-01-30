# Rate Limits & Error Handling

## Rate limits
Default plans allow **3,000 API calls per entity per hour**, with separate buckets per entity. This should be reflected in MCP responses and metrics when possible. citeturn1search1

## Error responses
Common errors include:
- **400** (bad request)
- **401** (unauthorized)
- **403** (forbidden)
- **429** (too many requests)
- **500** (server error)

These are documented by Sportmonks and should be mapped to clear MCP errors. citeturn0search1
