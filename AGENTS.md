# Repository Guidelines

## Project Structure & Module Organization
- Root contains IDE configuration (`.idea/`) and the IntelliJ module file (`MCP_Sportmonks.iml`).
- A local environment file (`.env`) exists at the repo root for developer-specific settings.
- No source, tests, or build scripts are present yet. When code is added, keep it in Node/TypeScript-friendly folders (for example: `src/`, `tests/`, `scripts/`).

## Build, Test, and Development Commands
- There are currently no Node/TypeScript commands defined in this repository (no `package.json` yet).
- When you add scripts, document them here, for example:
  - `npm run dev` — start local development
  - `npm run build` — compile TypeScript to `dist/`
  - `npm test` — run the test suite

## Coding Style & Naming Conventions
- Use 2-space indentation for JavaScript/TypeScript.
- Prefer `camelCase` for variables/functions, `PascalCase` for classes/types, and `kebab-case` for filenames.
- Write code, identifiers, and comments in English.
- Codex comunicate with humans in Romanian.
- Use ESLint + Prettier (or an equivalent formatter) once tooling is introduced. Document commands like `npm run lint` and `npm run format`, and ensure they run in CI.

## Testing Guidelines
- No testing framework is configured.
- When adding tests, prefer a standard Node/TS option (for example, Vitest or Jest) and document:
  - where tests live (`tests/` or `src/**/__tests__/`)
  - naming patterns (`*.test.ts`)
  - how to run them locally (`npm test`)

## Commit & Pull Request Guidelines
- Git history is not available in this repository, so no commit convention is defined.
- If you initialize git, prefer a clear, imperative subject line (for example, "Add client setup"), and include brief context in the body for non-trivial changes.
- For PRs, include:
  - a concise summary of changes
  - testing notes (commands run or "not run" with reason)
  - any required configuration updates (for example, `.env` keys)

## Security & Configuration Tips
- Do not commit secrets to `.env`. Keep a `.env.example` with placeholder values if you add configuration.
- If credentials are required, document how to obtain them and how to load them locally.
