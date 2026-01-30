# Endpoint Reference (Generated)

Generated from: /Users/st3phan/Sites/Projects/AI/iTech/Codex/MCP_Sportmonks/MCP_Sportmonks/postman/API3.postman_collection.json
Generated at: 2026-01-30T14:07:17.375Z

## Core / Cities

- **All Cities**
  - Method: `GET`
  - Path: `/:version/core/cities`
  - Query keys: none
  - Supports: none
- **City by ID**
  - Method: `GET`
  - Path: `/:version/core/cities/:cityId`
  - Query keys: none
  - Supports: none
- **Cities by Search**
  - Method: `GET`
  - Path: `/:version/core/cities/search/:name`
  - Query keys: none
  - Supports: none

## Core / Continents

- **All Continents**
  - Method: `GET`
  - Path: `/:version/core/continents`
  - Query keys: none
  - Supports: none
- **Continents by ID**
  - Method: `GET`
  - Path: `/:version/core/continents/:continentId`
  - Query keys: none
  - Supports: none

## Core / Countries

- **All Countries**
  - Method: `GET`
  - Path: `/:version/core/countries`
  - Query keys: none
  - Supports: none
- **Country by ID**
  - Method: `GET`
  - Path: `/:version/core/countries/:countryId`
  - Query keys: none
  - Supports: none
- **Countries by Search**
  - Method: `GET`
  - Path: `/:version/core/countries/search/:name`
  - Query keys: none
  - Supports: none

## Core / Filters

- **All Entity Filters**
  - Method: `GET`
  - Path: `/:version/my/filters/entity`
  - Query keys: none
  - Supports: none

## Core / Regions

- **All Regions**
  - Method: `GET`
  - Path: `/:version/core/regions`
  - Query keys: none
  - Supports: none
- **Region by ID**
  - Method: `GET`
  - Path: `/:version/core/regions/:regionId`
  - Query keys: none
  - Supports: none
- **Regions by Search**
  - Method: `GET`
  - Path: `/:version/core/regions/search/:name`
  - Query keys: none
  - Supports: none

## Core / Timezones

- **All Supported Time Zones**
  - Method: `GET`
  - Path: `/:version/core/timezones`
  - Query keys: none
  - Supports: none

## Core / Types

- **All Types**
  - Method: `GET`
  - Path: `/:version/core/types`
  - Query keys: none
  - Supports: none
- **Type by ID**
  - Method: `GET`
  - Path: `/:version/core/types/:typeId`
  - Query keys: none
  - Supports: none
- **Type by Entity**
  - Method: `GET`
  - Path: `/:version/core/types/entities`
  - Query keys: none
  - Supports: none

## Football / Coaches

- **All Coaches**
  - Method: `GET`
  - Path: `/:version/:sport/coaches`
  - Query keys: none
  - Supports: none
- **Coach by ID**
  - Method: `GET`
  - Path: `/:version/:sport/coaches/:coachId`
  - Query keys: none
  - Supports: none
- **Coaches by Country ID**
  - Method: `GET`
  - Path: `/:version/:sport/coaches/countries/:countryId`
  - Query keys: none
  - Supports: none
- **Coaches Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/coaches/search/:name`
  - Query keys: none
  - Supports: none
- **Last Updated Coaches**
  - Method: `GET`
  - Path: `/:version/:sport/coaches/latest`
  - Query keys: none
  - Supports: none

## Football / Commentaries

- **All Commentaries**
  - Method: `GET`
  - Path: `/:version/:sport/commentaries`
  - Query keys: none
  - Supports: none
- **Commentaries by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/commentaries/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none

## Football / Expected

- **Expected by Team**
  - Method: `GET`
  - Path: `/:version/:sport/expected/fixtures`
  - Query keys: none
  - Supports: none
- **Expected by Player**
  - Method: `GET`
  - Path: `/:version/:sport/expected/lineups`
  - Query keys: none
  - Supports: none

## Football / Fixtures

- **All Fixtures**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures`
  - Query keys: none
  - Supports: none
- **Fixture by ID**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none
- **Fixtures by Multiple IDs**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/multi/:fixtureIds`
  - Query keys: none
  - Supports: none
- **Fixtures by Date**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/date/:date`
  - Query keys: none
  - Supports: none
- **Fixtures by Date Range**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/between/:startDate/:endDate`
  - Query keys: none
  - Supports: none
- **Fixtures by Date Range for Team**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/between/:startDate/:endDate/:teamId`
  - Query keys: none
  - Supports: none
- **Fixtures by Head to Head**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/head-to-head/:firstTeam/:secondTeam`
  - Query keys: none
  - Supports: none
- **Fixtures by Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/search/:name`
  - Query keys: none
  - Supports: none
- **Upcoming Fixtures by Market ID**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/upcoming/markets/:marketId`
  - Query keys: none
  - Supports: none
- **Upcoming Fixtures by TV Station ID**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/upcoming/tv-stations/:tvStationId`
  - Query keys: none
  - Supports: none
- **Past Fixtures by TV Station ID**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/past/tv-stations/:tvStationId`
  - Query keys: none
  - Supports: none
- **Latest Updated Fixtures**
  - Method: `GET`
  - Path: `/:version/:sport/fixtures/latest`
  - Query keys: none
  - Supports: none

## Football / Leagues

- **All Leagues**
  - Method: `GET`
  - Path: `/:version/:sport/leagues`
  - Query keys: none
  - Supports: none
- **League by ID**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/:leagueId`
  - Query keys: none
  - Supports: none
- **Leagues by Live**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/live`
  - Query keys: none
  - Supports: none
- **Leagues by Fixture Date**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/date/:date`
  - Query keys: none
  - Supports: none
- **Leagues by Country ID**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/countries/:countryId`
  - Query keys: none
  - Supports: none
- **Leagues Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/search/:name`
  - Query keys: none
  - Supports: none
- **All Leagues by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Current Leagues by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/teams/:teamId/current`
  - Query keys: none
  - Supports: none
- **Shirts By League ID**
  - Method: `GET`
  - Path: `/:version/:sport/leagues/:leagueId/jerseys`
  - Query keys: none
  - Supports: none

## Football / Livescores

- **All Inplay**
  - Method: `GET`
  - Path: `/:version/:sport/livescores/inplay`
  - Query keys: none
  - Supports: none
- **All**
  - Method: `GET`
  - Path: `/:version/:sport/livescores`
  - Query keys: none
  - Supports: none
- **Latest Updated Livescores**
  - Method: `GET`
  - Path: `/:version/:sport/livescores/latest`
  - Query keys: none
  - Supports: none

## Football / Match Facts - beta

- **All Available Match Facts**
  - Method: `GET`
  - Path: `/:version/:sport/match-facts`
  - Query keys: none
  - Supports: none
- **Match Facts by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/match-facts/:fixtureId`
  - Query keys: none
  - Supports: none
- **Match Facts by Date Range**
  - Method: `GET`
  - Path: `/:version/:sport/match-facts/fixtures/between/:startDate/:endDate`
  - Query keys: none
  - Supports: none
- **Match Facts by League ID**
  - Method: `GET`
  - Path: `/:version/:sport/match-facts/leagues/:leagueId`
  - Query keys: none
  - Supports: none

## Football / News

- **All Pre-match News**
  - Method: `GET`
  - Path: `/:version/:sport/news/pre-match`
  - Query keys: none
  - Supports: none
- **Pre-match News by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/news/pre-match/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Pre-match News for Upcoming Fixtures**
  - Method: `GET`
  - Path: `/:version/:sport/news/pre-match/upcoming`
  - Query keys: none
  - Supports: none
- **Post-match News**
  - Method: `GET`
  - Path: `/:version/:sport/news/post-match`
  - Query keys: none
  - Supports: none
- **Post-match News by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/news/post-match/seasons/:seasonId`
  - Query keys: none
  - Supports: none

## Football / Players

- **All Players**
  - Method: `GET`
  - Path: `/:version/:sport/players`
  - Query keys: none
  - Supports: none
- **Player by ID**
  - Method: `GET`
  - Path: `/:version/:sport/players/:playerId`
  - Query keys: none
  - Supports: none
- **Players by Country ID**
  - Method: `GET`
  - Path: `/:version/:sport/players/countries/:countryId`
  - Query keys: none
  - Supports: none
- **Players by Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/players/search/:name`
  - Query keys: none
  - Supports: none
- **Last Updated Players**
  - Method: `GET`
  - Path: `/:version/:sport/players/latest`
  - Query keys: none
  - Supports: none

## Football / Predictions

- **Probabilities**
  - Method: `GET`
  - Path: `/:version/:sport/predictions/probabilities`
  - Query keys: none
  - Supports: none
- **Predictability by League ID**
  - Method: `GET`
  - Path: `/:version/:sport/predictions/predictability/leagues/:leagueId`
  - Query keys: none
  - Supports: none
- **Probabilities by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/predictions/probabilities/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none
- **All Value Bets**
  - Method: `GET`
  - Path: `/:version/:sport/predictions/value-bets`
  - Query keys: none
  - Supports: none
- **Value Bets by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/predictions/value-bets/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none

## Football / Premium Expected Lineups

- **Expected Lineup by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/expected-lineups/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Expected Lineups by Player ID**
  - Method: `GET`
  - Path: `/:version/:sport/expected-lineups/players/:playerId`
  - Query keys: none
  - Supports: none

## Football / Referees

- **All Referees**
  - Method: `GET`
  - Path: `/:version/:sport/referees`
  - Query keys: none
  - Supports: none
- **Referee by ID**
  - Method: `GET`
  - Path: `/:version/:sport/referees/:refereeId`
  - Query keys: none
  - Supports: none
- **Referees by Country ID**
  - Method: `GET`
  - Path: `/:version/:sport/referees/countries/:countryId`
  - Query keys: none
  - Supports: none
- **Referees by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/referees/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Referees Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/referees/search/:name`
  - Query keys: none
  - Supports: none

## Football / Rivals

- **All Rivals**
  - Method: `GET`
  - Path: `/:version/:sport/rivals`
  - Query keys: none
  - Supports: none
- **Rivals by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/rivals/teams/:teamId`
  - Query keys: none
  - Supports: none

## Football / Rounds

- **All Rounds**
  - Method: `GET`
  - Path: `/:version/:sport/rounds`
  - Query keys: none
  - Supports: none
- **Round by ID**
  - Method: `GET`
  - Path: `/:version/:sport/rounds/:roundId`
  - Query keys: none
  - Supports: none
- **Rounds by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/rounds/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Rounds by Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/rounds/search/:name`
  - Query keys: none
  - Supports: none

## Football / Schedules

- **Schedules by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/schedules/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Schedules by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/schedules/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Schedules by Season ID and Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/schedules/seasons/:seasonId/teams/:teamId`
  - Query keys: none
  - Supports: none

## Football / Seasons

- **All Seasons**
  - Method: `GET`
  - Path: `/:version/:sport/seasons`
  - Query keys: none
  - Supports: none
- **Seasons by ID**
  - Method: `GET`
  - Path: `/:version/:sport/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Seasons by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/seasons/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Seasons by Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/seasons/search/:name`
  - Query keys: none
  - Supports: none

## Football / Squads

- **Team Squad by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/squads/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Extended Team Squad by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/squads/teams/:teamId/extended`
  - Query keys: none
  - Supports: none
- **Team Squad by Season and Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/squads/seasons/:seasonId/teams/:teamId`
  - Query keys: none
  - Supports: none

## Football / Stages

- **All Stages**
  - Method: `GET`
  - Path: `/:version/:sport/stages`
  - Query keys: none
  - Supports: none
- **Stage by ID**
  - Method: `GET`
  - Path: `/:version/:sport/stages/:stageId`
  - Query keys: none
  - Supports: none
- **Stages by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/stages/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Stages by Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/stages/search/:name`
  - Query keys: none
  - Supports: none

## Football / Standings

- **All Standings**
  - Method: `GET`
  - Path: `/:version/:sport/standings`
  - Query keys: none
  - Supports: none
- **Standings by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/standings/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Standings by Round ID**
  - Method: `GET`
  - Path: `/:version/:sport/standings/rounds/:roundId`
  - Query keys: none
  - Supports: none
- **Standing Correction by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/standings/corrections/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Live Standings by League ID**
  - Method: `GET`
  - Path: `/:version/:sport/standings/live/leagues/:leagueId`
  - Query keys: none
  - Supports: none

## Football / States

- **All States**
  - Method: `GET`
  - Path: `/:version/:sport/states`
  - Query keys: none
  - Supports: none
- **States by ID**
  - Method: `GET`
  - Path: `/:version/:sport/states/:stateId`
  - Query keys: none
  - Supports: none

## Football / Statistics

- **Season Statistics by Participant ID**
  - Method: `GET`
  - Path: `/:version/:sport/statistics/seasons/:participant/:participantId`
  - Query keys: none
  - Supports: none
- **Stage Statistics by Stage ID**
  - Method: `GET`
  - Path: `/:version/:sport/statistics/stages/:stageId`
  - Query keys: none
  - Supports: none
- **Round Statistics by ID**
  - Method: `GET`
  - Path: `/:version/:sport/statistics/rounds/:roundId`
  - Query keys: none
  - Supports: none

## Football / TV Stations

- **All TV Stations**
  - Method: `GET`
  - Path: `/:version/:sport/tv-stations`
  - Query keys: none
  - Supports: none
- **TV Stations by ID**
  - Method: `GET`
  - Path: `/:version/:sport/tv-stations/:tvStationId`
  - Query keys: none
  - Supports: none
- **TV Stations by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/tv-stations/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none

## Football / Team Of the Week (ToTW) - beta

- **All available TOTWs**
  - Method: `GET`
  - Path: `/:version/:sport/team-of-the-week`
  - Query keys: none
  - Supports: none
- **TOTW by Round ID**
  - Method: `GET`
  - Path: `/:version/:sport/team-of-the-week/rounds/:roundId`
  - Query keys: none
  - Supports: none
- **Latest TOTW by League ID**
  - Method: `GET`
  - Path: `/:version/:sport/team-of-the-week/leagues/:leagueId/latest`
  - Query keys: none
  - Supports: none

## Football / Teams

- **All Teams**
  - Method: `GET`
  - Path: `/:version/:sport/teams`
  - Query keys: none
  - Supports: none
- **Teams by ID**
  - Method: `GET`
  - Path: `/:version/:sport/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Teams by Country ID**
  - Method: `GET`
  - Path: `/:version/:sport/teams/countries/:countryId`
  - Query keys: none
  - Supports: none
- **Teams by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/teams/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Teams by Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/teams/search/:name`
  - Query keys: none
  - Supports: none

## Football / Topscorers

- **Topscorers by Stage ID**
  - Method: `GET`
  - Path: `/:version/:sport/topscorers/stages/:stageId`
  - Query keys: none
  - Supports: none
- **Topscorers by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/topscorers/seasons/:seasonId`
  - Query keys: none
  - Supports: none

## Football / Transfer Rumours

- **All Transfer Rumours**
  - Method: `GET`
  - Path: `/:version/:sport/transfer-rumours`
  - Query keys: none
  - Supports: none
- **Transfer Rumours by ID**
  - Method: `GET`
  - Path: `/:version/:sport/transfer-rumours/:transferRumourId`
  - Query keys: none
  - Supports: none
- **Transfers Rumours Between Date Range**
  - Method: `GET`
  - Path: `/:version/:sport/transfer-rumours/between/:startDate/:endDate`
  - Query keys: none
  - Supports: none
- **Transfer Rumours by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/transfer-rumours/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Transfer Rumours by Player ID**
  - Method: `GET`
  - Path: `/:version/:sport/transfer-rumours/players/:playerId`
  - Query keys: none
  - Supports: none

## Football / Transfers

- **All Transfers**
  - Method: `GET`
  - Path: `/:version/:sport/transfers`
  - Query keys: none
  - Supports: none
- **Transfers by ID**
  - Method: `GET`
  - Path: `/:version/:sport/transfers/:transferId`
  - Query keys: none
  - Supports: none
- **Latest Transfers**
  - Method: `GET`
  - Path: `/:version/:sport/transfers/latest`
  - Query keys: none
  - Supports: none
- **Transfers Between Date Range**
  - Method: `GET`
  - Path: `/:version/:sport/transfers/between/:startDate/:endDate`
  - Query keys: none
  - Supports: none
- **Transfers by Team ID**
  - Method: `GET`
  - Path: `/:version/:sport/transfers/teams/:teamId`
  - Query keys: none
  - Supports: none
- **Transfers by Player ID**
  - Method: `GET`
  - Path: `/:version/:sport/transfers/players/:playerId`
  - Query keys: none
  - Supports: none

## Football / Venues

- **All Venues**
  - Method: `GET`
  - Path: `/:version/:sport/venues`
  - Query keys: none
  - Supports: none
- **Venue by ID**
  - Method: `GET`
  - Path: `/:version/:sport/venues/:venueId`
  - Query keys: none
  - Supports: none
- **Venues by Season ID**
  - Method: `GET`
  - Path: `/:version/:sport/venues/seasons/:seasonId`
  - Query keys: none
  - Supports: none
- **Venues by Search by Name**
  - Method: `GET`
  - Path: `/:version/:sport/venues/search/:name`
  - Query keys: none
  - Supports: none

## My / MySportmonks

- **My Enrichments**
  - Method: `GET`
  - Path: `/:version/my/enrichments`
  - Query keys: none
  - Supports: none
- **My Resources**
  - Method: `GET`
  - Path: `/:version/my/resources`
  - Query keys: none
  - Supports: none
- **My Leagues**
  - Method: `GET`
  - Path: `/:version/my/leagues`
  - Query keys: none
  - Supports: none
- **My Usage**
  - Method: `GET`
  - Path: `/:version/my/usage`
  - Query keys: none
  - Supports: none

## Odds / Bookmakers

- **All Bookmakers**
  - Method: `GET`
  - Path: `/:version/odds/bookmakers/`
  - Query keys: none
  - Supports: none
- **All Premium Bookmakers**
  - Method: `GET`
  - Path: `/:version/odds/bookmakers/premium`
  - Query keys: none
  - Supports: none
- **Bookmaker by ID**
  - Method: `GET`
  - Path: `/:version/odds/bookmakers/:bookmakerId`
  - Query keys: none
  - Supports: none
- **Bookmaker by Search**
  - Method: `GET`
  - Path: `/:version/odds/bookmakers/search/:name`
  - Query keys: none
  - Supports: none
- **Bookmaker by Fixture ID**
  - Method: `GET`
  - Path: `/:version/odds/bookmakers/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none
- **Bookmaker Mapping by Fixture ID**
  - Method: `GET`
  - Path: `/:version/odds/bookmakers/fixtures/:fixtureId/mapping`
  - Query keys: none
  - Supports: none

## Odds / Markets

- **All Markets**
  - Method: `GET`
  - Path: `/:version/odds/markets`
  - Query keys: none
  - Supports: none
- **All Premium Markets**
  - Method: `GET`
  - Path: `/:version/odds/markets/premium`
  - Query keys: none
  - Supports: none
- **Market by ID**
  - Method: `GET`
  - Path: `/:version/odds/markets/:marketId`
  - Query keys: none
  - Supports: none
- **Market by Search**
  - Method: `GET`
  - Path: `/:version/odds/markets/search/:name`
  - Query keys: none
  - Supports: none

## Odds / Premium Odds Feed

- **All Premium Odds**
  - Method: `GET`
  - Path: `/:version/:sport/odds/premium`
  - Query keys: none
  - Supports: none
- **Premium Odds by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/premium/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none
- **Premium Odds by Fixture and Bookmaker ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/premium/fixtures/:fixtureId/bookmakers/:bookmakerId`
  - Query keys: none
  - Supports: none
- **Premium Odds by Fixture and Market ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/premium/fixtures/:fixtureId/markets/:marketId`
  - Query keys: none
  - Supports: none
- **Updated Premium Odds Between Time Range**
  - Method: `GET`
  - Path: `/:version/:sport/odds/premium/updated/between/:from/:to`
  - Query keys: none
  - Supports: none
- **Updated Historical Odds Between Time Range**
  - Method: `GET`
  - Path: `/:version/:sport/odds/premium/history/updated/between/:from/:to`
  - Query keys: none
  - Supports: none
- **All Historical Odds**
  - Method: `GET`
  - Path: `/:version/:sport/odds/premium/history`
  - Query keys: none
  - Supports: none

## Odds / Standard Odds Feed / Inplay Odds

- **All Inplay Odds**
  - Method: `GET`
  - Path: `/:version/:sport/odds/inplay`
  - Query keys: none
  - Supports: none
- **Inplay Odds by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/inplay/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none
- **Inplay Odds by Fixture and Bookmaker ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/inplay/fixtures/:fixtureId/bookmakers/:bookmakerId`
  - Query keys: none
  - Supports: none
- **Inplay Odds by Fixture and Market ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/inplay/fixtures/:fixtureId/markets/:marketId`
  - Query keys: none
  - Supports: none
- **Latest Updated Inplay Odds**
  - Method: `GET`
  - Path: `/:version/:sport/odds/inplay/latest`
  - Query keys: none
  - Supports: none

## Odds / Standard Odds Feed / Pre-match Odds

- **All Pre-match Odds**
  - Method: `GET`
  - Path: `/:version/:sport/odds/pre-match`
  - Query keys: none
  - Supports: none
- **Pre-match Odds by Fixture ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/pre-match/fixtures/:fixtureId`
  - Query keys: none
  - Supports: none
- **Pre-match Odds by Fixture and Bookmaker ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/pre-match/fixtures/:fixtureId/bookmakers/:bookmakerId`
  - Query keys: none
  - Supports: none
- **Pre-match Odds by Fixture and Market ID**
  - Method: `GET`
  - Path: `/:version/:sport/odds/pre-match/fixtures/:fixtureId/markets/:marketId`
  - Query keys: none
  - Supports: none
- **Last Updated Pre-match Odds**
  - Method: `GET`
  - Path: `/:version/:sport/odds/pre-match/latest`
  - Query keys: none
  - Supports: none
