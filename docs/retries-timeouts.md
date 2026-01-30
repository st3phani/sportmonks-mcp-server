# Retries & Timeouts

## Error handling
The API documents common error codes including **400, 401, 403, 429, 500**. These should map to clear MCP errors. citeturn0search1

## Retry policy
- **Retry** on 429 and 5xx with exponential backoff.
- **Do not retry** on 400/401/403 (invalid request or auth).

## Timeout defaults
- Use a conservative default (e.g., 10–15s) for list endpoints.
- Allow per-tool override for heavy endpoints (e.g., large includes).
