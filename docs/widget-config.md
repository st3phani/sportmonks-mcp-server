# Widget Configuration

## Overview
Football Widgets are configured in the Sportmonks dashboard and embedded via a code snippet. The docs emphasize a 3-step flow: request widgets, configure them, then embed. citeturn5view3

## Typical configuration fields
The widget docs describe configuration and embed snippets for Livescore, League, and Team widgets. The MCP server should support passing widget options and returning a ready-to-embed snippet. citeturn5view3turn6view4

## MCP tool responsibilities
- Accept widget type (livescore/league/team).
- Accept configuration inputs (appearance, content scope, IDs).
- Return a validated embed snippet.

## Embed snippet structure
The documentation shows that widgets are embedded using a script tag plus a container and configuration payload. MCP tools should return a single snippet string for easy copy/paste. citeturn6view4
