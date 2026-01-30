# Project Overview

This repository builds sportmonks-mcp-server, a Node/TypeScript MCP Server that exposes the Sportmonks Football API v3 and Football Widgets so backend applications can consume both current and historical data through a single MCP integration.

## Scope
- **API v3**: Expose the full endpoint catalog described in the official docs and Postman collection (source of truth for available endpoints).
- **Widgets**: Provide MCP tooling for widget discovery, configuration, and embed workflows.

## Role in a backend system
- **Data access layer**: sportmonks-mcp-server acts as a thin integration layer. It **does not persist** data; it fetches it from Sportmonks on demand.
- **Current + historical**: It enables querying live/ongoing data (fixtures, livescores, standings) and historical data (seasons, results, stats, head-to-head).
- **Composable**: A backend can call MCP tools to fetch data, then store or process it downstream as needed.
