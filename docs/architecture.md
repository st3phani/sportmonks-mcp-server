# Architecture Diagram

## High-level flow

```mermaid
flowchart LR
  U[Client / App] -->|MCP Request| M[sportmonks-mcp-server]
  M -->|Tool Dispatcher| T[Endpoint Tools]
  M -->|Widget Tools| W[Widget Builder]

  T -->|HTTP| S[Sportmonks API v3]
  W -->|Config + Snippet| E[Embed Snippet]

  M -->|Response| U

  subgraph Config
    ENV[.env API_KEY]
    BASE[Base URL]
  end

  ENV --> M
  BASE --> M
```

## Notes
- The MCP server mediates all calls and injects authentication.
- Endpoint tools map 1:1 to Sportmonks API endpoints.
- Widget tools generate embed snippets from structured inputs.
