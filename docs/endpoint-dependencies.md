# Endpoint Dependencies Diagram

This diagram shows typical flows, data relationships, and ID dependencies between common Sportmonks endpoints.

```mermaid
flowchart TB
  %% Typical flows
  A[Leagues] --> B[Seasons]
  B --> C[Stages]
  C --> D[Rounds]
  D --> E[Fixtures]
  E --> F[Events / Stats / Lineups]

  %% Entity relationships
  E --> T[Teams]
  E --> V[Venues]
  E --> R[Referees]
  E --> CO[Coaches]
  E --> TV[TV Stations]
  E --> ST[Standings]

  %% Player-centric
  T --> P[Players]
  T --> SQ[Squads]
  P --> TR[Transfers]
  P --> PR[Rankings]

  %% Competition-centric
  B --> LTB[League Tables]
  B --> LS[League Stats]

  %% ID dependencies (inputs)
  A -. league_id .-> B
  B -. season_id .-> C
  C -. stage_id .-> D
  D -. round_id .-> E
  E -. fixture_id .-> F
  T -. team_id .-> SQ
  T -. team_id .-> ST
  P -. player_id .-> TR

  %% Widgets (logical dependency)
  A --> WLG[League Widgets]
  T --> WTM[Team Widgets]
  E --> WLS[Livescore Widgets]
```

## Notes
- Use list endpoints first to obtain IDs, then call detail endpoints with those IDs.
- Most downstream calls require an ID from a parent entity (e.g., `season_id`, `fixture_id`).
- Widgets typically depend on the same IDs used by API endpoints (league/team/fixture).
