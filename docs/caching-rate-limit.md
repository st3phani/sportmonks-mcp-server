# Caching, Quotas, and Backoff

## Quotas
Default plans allow **3,000 requests per entity per hour**, with separate buckets per entity. This should be reflected in MCP responses and logs when available. citeturn1search1

## Caching strategy
- **Short cache (seconds)** for high-frequency lists (livescores, fixtures).
- **Medium cache (minutes)** for standings, schedules.
- **Long cache (hours)** for static data (countries, venues).

## Backoff strategy
- Respect HTTP **429** responses with exponential backoff and jitter.
- Surface retry-after information if provided by the API. citeturn0search1
