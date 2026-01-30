import type { ToolDefinition } from './types';
import { createRequestHandler } from './handler';

export const endpointTools: ToolDefinition[] = [
  {
    name: 'sportmonks.core.continents.list',
    method: 'GET',
    pathTemplate: '/:version/core/continents',
    pathParams: [],
    folder: 'Core / Continents',
    rawUrl: '{{baseUrl}}/:version/core/continents',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/continents'
    })
  },
  {
    name: 'sportmonks.core.continents.get',
    method: 'GET',
    pathTemplate: '/:version/core/continents/:continentId',
    pathParams: ["continentId"],
    folder: 'Core / Continents',
    rawUrl: '{{baseUrl}}/:version/core/continents/:continentId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/continents/:continentId'
    })
  },
  {
    name: 'sportmonks.core.countries.list',
    method: 'GET',
    pathTemplate: '/:version/core/countries',
    pathParams: [],
    folder: 'Core / Countries',
    rawUrl: '{{baseUrl}}/:version/core/countries',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/countries'
    })
  },
  {
    name: 'sportmonks.core.countries.get',
    method: 'GET',
    pathTemplate: '/:version/core/countries/:countryId',
    pathParams: ["countryId"],
    folder: 'Core / Countries',
    rawUrl: '{{baseUrl}}/:version/core/countries/:countryId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/countries/:countryId'
    })
  },
  {
    name: 'sportmonks.core.countries.search',
    method: 'GET',
    pathTemplate: '/:version/core/countries/search/:name',
    pathParams: ["name"],
    folder: 'Core / Countries',
    rawUrl: '{{baseUrl}}/:version/core/countries/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/countries/search/:name'
    })
  },
  {
    name: 'sportmonks.core.regions.list',
    method: 'GET',
    pathTemplate: '/:version/core/regions',
    pathParams: [],
    folder: 'Core / Regions',
    rawUrl: '{{baseUrl}}/:version/core/regions',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/regions'
    })
  },
  {
    name: 'sportmonks.core.regions.get',
    method: 'GET',
    pathTemplate: '/:version/core/regions/:regionId',
    pathParams: ["regionId"],
    folder: 'Core / Regions',
    rawUrl: '{{baseUrl}}/:version/core/regions/:regionId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/regions/:regionId'
    })
  },
  {
    name: 'sportmonks.core.regions.search',
    method: 'GET',
    pathTemplate: '/:version/core/regions/search/:name',
    pathParams: ["name"],
    folder: 'Core / Regions',
    rawUrl: '{{baseUrl}}/:version/core/regions/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/regions/search/:name'
    })
  },
  {
    name: 'sportmonks.core.cities.list',
    method: 'GET',
    pathTemplate: '/:version/core/cities',
    pathParams: [],
    folder: 'Core / Cities',
    rawUrl: '{{baseUrl}}/:version/core/cities',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/cities'
    })
  },
  {
    name: 'sportmonks.core.cities.get',
    method: 'GET',
    pathTemplate: '/:version/core/cities/:cityId',
    pathParams: ["cityId"],
    folder: 'Core / Cities',
    rawUrl: '{{baseUrl}}/:version/core/cities/:cityId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/cities/:cityId'
    })
  },
  {
    name: 'sportmonks.core.cities.search',
    method: 'GET',
    pathTemplate: '/:version/core/cities/search/:name',
    pathParams: ["name"],
    folder: 'Core / Cities',
    rawUrl: '{{baseUrl}}/:version/core/cities/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/cities/search/:name'
    })
  },
  {
    name: 'sportmonks.core.types.list',
    method: 'GET',
    pathTemplate: '/:version/core/types',
    pathParams: [],
    folder: 'Core / Types',
    rawUrl: '{{baseUrl}}/:version/core/types',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/types'
    })
  },
  {
    name: 'sportmonks.core.types.get',
    method: 'GET',
    pathTemplate: '/:version/core/types/:typeId',
    pathParams: ["typeId"],
    folder: 'Core / Types',
    rawUrl: '{{baseUrl}}/:version/core/types/:typeId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/types/:typeId'
    })
  },
  {
    name: 'sportmonks.core.types.entities.list',
    method: 'GET',
    pathTemplate: '/:version/core/types/entities',
    pathParams: [],
    folder: 'Core / Types',
    rawUrl: '{{baseUrl}}/:version/core/types/entities',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/types/entities'
    })
  },
  {
    name: 'sportmonks.my.filters.entity.list',
    method: 'GET',
    pathTemplate: '/:version/my/filters/entity',
    pathParams: [],
    folder: 'Core / Filters',
    rawUrl: '{{baseUrl}}/:version/my/filters/entity',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/my/filters/entity'
    })
  },
  {
    name: 'sportmonks.core.timezones.list',
    method: 'GET',
    pathTemplate: '/:version/core/timezones',
    pathParams: [],
    folder: 'Core / Timezones',
    rawUrl: '{{baseUrl}}/:version/core/timezones',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/core/timezones'
    })
  },
  {
    name: 'sportmonks.livescores.inplay.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/livescores/inplay',
    pathParams: [],
    folder: 'Football / Livescores',
    rawUrl: '{{baseUrl}}/:version/:sport/livescores/inplay',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/livescores/inplay'
    })
  },
  {
    name: 'sportmonks.livescores.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/livescores',
    pathParams: [],
    folder: 'Football / Livescores',
    rawUrl: '{{baseUrl}}/:version/:sport/livescores',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/livescores'
    })
  },
  {
    name: 'sportmonks.livescores.latest.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/livescores/latest',
    pathParams: [],
    folder: 'Football / Livescores',
    rawUrl: '{{baseUrl}}/:version/:sport/livescores/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/livescores/latest'
    })
  },
  {
    name: 'sportmonks.fixtures.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures',
    pathParams: [],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures'
    })
  },
  {
    name: 'sportmonks.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.fixtures.multi.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/multi/:fixtureIds',
    pathParams: ["fixtureIds"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/multi/:fixtureIds',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/multi/:fixtureIds'
    })
  },
  {
    name: 'sportmonks.fixtures.date.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/date/:date',
    pathParams: ["date"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/date/:date',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/date/:date'
    })
  },
  {
    name: 'sportmonks.fixtures.between.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/between/:startDate/:endDate',
    pathParams: ["startDate","endDate"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/between/:startDate/:endDate',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/between/:startDate/:endDate'
    })
  },
  {
    name: 'sportmonks.fixtures.between.get.by-startDate-endDate-teamId',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/between/:startDate/:endDate/:teamId',
    pathParams: ["startDate","endDate","teamId"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/between/:startDate/:endDate/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/between/:startDate/:endDate/:teamId'
    })
  },
  {
    name: 'sportmonks.fixtures.head-to-head.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/head-to-head/:firstTeam/:secondTeam',
    pathParams: ["firstTeam","secondTeam"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/head-to-head/:firstTeam/:secondTeam',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/head-to-head/:firstTeam/:secondTeam'
    })
  },
  {
    name: 'sportmonks.fixtures.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/search/:name',
    pathParams: ["name"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/search/:name'
    })
  },
  {
    name: 'sportmonks.fixtures.upcoming.markets.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/upcoming/markets/:marketId',
    pathParams: ["marketId"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/upcoming/markets/:marketId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/upcoming/markets/:marketId'
    })
  },
  {
    name: 'sportmonks.fixtures.upcoming.tv-stations.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/upcoming/tv-stations/:tvStationId',
    pathParams: ["tvStationId"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/upcoming/tv-stations/:tvStationId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/upcoming/tv-stations/:tvStationId'
    })
  },
  {
    name: 'sportmonks.fixtures.past.tv-stations.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/past/tv-stations/:tvStationId',
    pathParams: ["tvStationId"],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/past/tv-stations/:tvStationId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/past/tv-stations/:tvStationId'
    })
  },
  {
    name: 'sportmonks.fixtures.latest.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/fixtures/latest',
    pathParams: [],
    folder: 'Football / Fixtures',
    rawUrl: '{{baseUrl}}/:version/:sport/fixtures/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/fixtures/latest'
    })
  },
  {
    name: 'sportmonks.states.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/states',
    pathParams: [],
    folder: 'Football / States',
    rawUrl: '{{baseUrl}}/:version/:sport/states',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/states'
    })
  },
  {
    name: 'sportmonks.states.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/states/:stateId',
    pathParams: ["stateId"],
    folder: 'Football / States',
    rawUrl: '{{baseUrl}}/:version/:sport/states/:stateId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/states/:stateId'
    })
  },
  {
    name: 'sportmonks.leagues.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues',
    pathParams: [],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues'
    })
  },
  {
    name: 'sportmonks.leagues.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/:leagueId',
    pathParams: ["leagueId"],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/:leagueId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/:leagueId'
    })
  },
  {
    name: 'sportmonks.leagues.live.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/live',
    pathParams: [],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/live',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/live'
    })
  },
  {
    name: 'sportmonks.leagues.date.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/date/:date',
    pathParams: ["date"],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/date/:date',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/date/:date'
    })
  },
  {
    name: 'sportmonks.leagues.countries.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/countries/:countryId',
    pathParams: ["countryId"],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/countries/:countryId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/countries/:countryId'
    })
  },
  {
    name: 'sportmonks.leagues.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/search/:name',
    pathParams: ["name"],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/search/:name'
    })
  },
  {
    name: 'sportmonks.leagues.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.leagues.teams.current.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/teams/:teamId/current',
    pathParams: ["teamId"],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/teams/:teamId/current',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/teams/:teamId/current'
    })
  },
  {
    name: 'sportmonks.leagues.jerseys.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/leagues/:leagueId/jerseys',
    pathParams: ["leagueId"],
    folder: 'Football / Leagues',
    rawUrl: '{{baseUrl}}/:version/:sport/leagues/:leagueId/jerseys',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/leagues/:leagueId/jerseys'
    })
  },
  {
    name: 'sportmonks.seasons.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/seasons',
    pathParams: [],
    folder: 'Football / Seasons',
    rawUrl: '{{baseUrl}}/:version/:sport/seasons',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/seasons'
    })
  },
  {
    name: 'sportmonks.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Seasons',
    rawUrl: '{{baseUrl}}/:version/:sport/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.seasons.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/seasons/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Seasons',
    rawUrl: '{{baseUrl}}/:version/:sport/seasons/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/seasons/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.seasons.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/seasons/search/:name',
    pathParams: ["name"],
    folder: 'Football / Seasons',
    rawUrl: '{{baseUrl}}/:version/:sport/seasons/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/seasons/search/:name'
    })
  },
  {
    name: 'sportmonks.statistics.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/statistics/seasons/:participant/:participantId',
    pathParams: ["participant","participantId"],
    folder: 'Football / Statistics',
    rawUrl: '{{baseUrl}}/:version/:sport/statistics/seasons/:participant/:participantId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/statistics/seasons/:participant/:participantId'
    })
  },
  {
    name: 'sportmonks.statistics.stages.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/statistics/stages/:stageId',
    pathParams: ["stageId"],
    folder: 'Football / Statistics',
    rawUrl: '{{baseUrl}}/:version/:sport/statistics/stages/:stageId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/statistics/stages/:stageId'
    })
  },
  {
    name: 'sportmonks.statistics.rounds.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/statistics/rounds/:roundId',
    pathParams: ["roundId"],
    folder: 'Football / Statistics',
    rawUrl: '{{baseUrl}}/:version/:sport/statistics/rounds/:roundId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/statistics/rounds/:roundId'
    })
  },
  {
    name: 'sportmonks.schedules.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/schedules/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Schedules',
    rawUrl: '{{baseUrl}}/:version/:sport/schedules/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/schedules/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.schedules.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/schedules/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Schedules',
    rawUrl: '{{baseUrl}}/:version/:sport/schedules/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/schedules/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.schedules.seasons.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/schedules/seasons/:seasonId/teams/:teamId',
    pathParams: ["seasonId","teamId"],
    folder: 'Football / Schedules',
    rawUrl: '{{baseUrl}}/:version/:sport/schedules/seasons/:seasonId/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/schedules/seasons/:seasonId/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.stages.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/stages',
    pathParams: [],
    folder: 'Football / Stages',
    rawUrl: '{{baseUrl}}/:version/:sport/stages',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/stages'
    })
  },
  {
    name: 'sportmonks.stages.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/stages/:stageId',
    pathParams: ["stageId"],
    folder: 'Football / Stages',
    rawUrl: '{{baseUrl}}/:version/:sport/stages/:stageId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/stages/:stageId'
    })
  },
  {
    name: 'sportmonks.stages.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/stages/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Stages',
    rawUrl: '{{baseUrl}}/:version/:sport/stages/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/stages/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.stages.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/stages/search/:name',
    pathParams: ["name"],
    folder: 'Football / Stages',
    rawUrl: '{{baseUrl}}/:version/:sport/stages/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/stages/search/:name'
    })
  },
  {
    name: 'sportmonks.rounds.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/rounds',
    pathParams: [],
    folder: 'Football / Rounds',
    rawUrl: '{{baseUrl}}/:version/:sport/rounds',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/rounds'
    })
  },
  {
    name: 'sportmonks.rounds.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/rounds/:roundId',
    pathParams: ["roundId"],
    folder: 'Football / Rounds',
    rawUrl: '{{baseUrl}}/:version/:sport/rounds/:roundId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/rounds/:roundId'
    })
  },
  {
    name: 'sportmonks.rounds.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/rounds/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Rounds',
    rawUrl: '{{baseUrl}}/:version/:sport/rounds/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/rounds/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.rounds.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/rounds/search/:name',
    pathParams: ["name"],
    folder: 'Football / Rounds',
    rawUrl: '{{baseUrl}}/:version/:sport/rounds/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/rounds/search/:name'
    })
  },
  {
    name: 'sportmonks.standings.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/standings',
    pathParams: [],
    folder: 'Football / Standings',
    rawUrl: '{{baseUrl}}/:version/:sport/standings',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/standings'
    })
  },
  {
    name: 'sportmonks.standings.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/standings/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Standings',
    rawUrl: '{{baseUrl}}/:version/:sport/standings/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/standings/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.standings.rounds.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/standings/rounds/:roundId',
    pathParams: ["roundId"],
    folder: 'Football / Standings',
    rawUrl: '{{baseUrl}}/:version/:sport/standings/rounds/:roundId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/standings/rounds/:roundId'
    })
  },
  {
    name: 'sportmonks.standings.corrections.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/standings/corrections/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Standings',
    rawUrl: '{{baseUrl}}/:version/:sport/standings/corrections/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/standings/corrections/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.standings.live.leagues.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/standings/live/leagues/:leagueId',
    pathParams: ["leagueId"],
    folder: 'Football / Standings',
    rawUrl: '{{baseUrl}}/:version/:sport/standings/live/leagues/:leagueId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/standings/live/leagues/:leagueId'
    })
  },
  {
    name: 'sportmonks.topscorers.stages.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/topscorers/stages/:stageId',
    pathParams: ["stageId"],
    folder: 'Football / Topscorers',
    rawUrl: '{{baseUrl}}/:version/:sport/topscorers/stages/:stageId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/topscorers/stages/:stageId'
    })
  },
  {
    name: 'sportmonks.topscorers.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/topscorers/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Topscorers',
    rawUrl: '{{baseUrl}}/:version/:sport/topscorers/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/topscorers/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.teams.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/teams',
    pathParams: [],
    folder: 'Football / Teams',
    rawUrl: '{{baseUrl}}/:version/:sport/teams',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/teams'
    })
  },
  {
    name: 'sportmonks.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Teams',
    rawUrl: '{{baseUrl}}/:version/:sport/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.teams.countries.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/teams/countries/:countryId',
    pathParams: ["countryId"],
    folder: 'Football / Teams',
    rawUrl: '{{baseUrl}}/:version/:sport/teams/countries/:countryId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/teams/countries/:countryId'
    })
  },
  {
    name: 'sportmonks.teams.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/teams/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Teams',
    rawUrl: '{{baseUrl}}/:version/:sport/teams/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/teams/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.teams.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/teams/search/:name',
    pathParams: ["name"],
    folder: 'Football / Teams',
    rawUrl: '{{baseUrl}}/:version/:sport/teams/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/teams/search/:name'
    })
  },
  {
    name: 'sportmonks.players.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/players',
    pathParams: [],
    folder: 'Football / Players',
    rawUrl: '{{baseUrl}}/:version/:sport/players',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/players'
    })
  },
  {
    name: 'sportmonks.players.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/players/:playerId',
    pathParams: ["playerId"],
    folder: 'Football / Players',
    rawUrl: '{{baseUrl}}/:version/:sport/players/:playerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/players/:playerId'
    })
  },
  {
    name: 'sportmonks.players.countries.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/players/countries/:countryId',
    pathParams: ["countryId"],
    folder: 'Football / Players',
    rawUrl: '{{baseUrl}}/:version/:sport/players/countries/:countryId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/players/countries/:countryId'
    })
  },
  {
    name: 'sportmonks.players.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/players/search/:name',
    pathParams: ["name"],
    folder: 'Football / Players',
    rawUrl: '{{baseUrl}}/:version/:sport/players/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/players/search/:name'
    })
  },
  {
    name: 'sportmonks.players.latest.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/players/latest',
    pathParams: [],
    folder: 'Football / Players',
    rawUrl: '{{baseUrl}}/:version/:sport/players/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/players/latest'
    })
  },
  {
    name: 'sportmonks.squads.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/squads/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Squads',
    rawUrl: '{{baseUrl}}/:version/:sport/squads/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/squads/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.squads.teams.extended.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/squads/teams/:teamId/extended',
    pathParams: ["teamId"],
    folder: 'Football / Squads',
    rawUrl: '{{baseUrl}}/:version/:sport/squads/teams/:teamId/extended',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/squads/teams/:teamId/extended'
    })
  },
  {
    name: 'sportmonks.squads.seasons.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/squads/seasons/:seasonId/teams/:teamId',
    pathParams: ["seasonId","teamId"],
    folder: 'Football / Squads',
    rawUrl: '{{baseUrl}}/:version/:sport/squads/seasons/:seasonId/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/squads/seasons/:seasonId/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.coaches.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/coaches',
    pathParams: [],
    folder: 'Football / Coaches',
    rawUrl: '{{baseUrl}}/:version/:sport/coaches',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/coaches'
    })
  },
  {
    name: 'sportmonks.coaches.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/coaches/:coachId',
    pathParams: ["coachId"],
    folder: 'Football / Coaches',
    rawUrl: '{{baseUrl}}/:version/:sport/coaches/:coachId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/coaches/:coachId'
    })
  },
  {
    name: 'sportmonks.coaches.countries.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/coaches/countries/:countryId',
    pathParams: ["countryId"],
    folder: 'Football / Coaches',
    rawUrl: '{{baseUrl}}/:version/:sport/coaches/countries/:countryId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/coaches/countries/:countryId'
    })
  },
  {
    name: 'sportmonks.coaches.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/coaches/search/:name',
    pathParams: ["name"],
    folder: 'Football / Coaches',
    rawUrl: '{{baseUrl}}/:version/:sport/coaches/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/coaches/search/:name'
    })
  },
  {
    name: 'sportmonks.coaches.latest.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/coaches/latest',
    pathParams: [],
    folder: 'Football / Coaches',
    rawUrl: '{{baseUrl}}/:version/:sport/coaches/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/coaches/latest'
    })
  },
  {
    name: 'sportmonks.referees.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/referees',
    pathParams: [],
    folder: 'Football / Referees',
    rawUrl: '{{baseUrl}}/:version/:sport/referees',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/referees'
    })
  },
  {
    name: 'sportmonks.referees.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/referees/:refereeId',
    pathParams: ["refereeId"],
    folder: 'Football / Referees',
    rawUrl: '{{baseUrl}}/:version/:sport/referees/:refereeId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/referees/:refereeId'
    })
  },
  {
    name: 'sportmonks.referees.countries.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/referees/countries/:countryId',
    pathParams: ["countryId"],
    folder: 'Football / Referees',
    rawUrl: '{{baseUrl}}/:version/:sport/referees/countries/:countryId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/referees/countries/:countryId'
    })
  },
  {
    name: 'sportmonks.referees.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/referees/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Referees',
    rawUrl: '{{baseUrl}}/:version/:sport/referees/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/referees/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.referees.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/referees/search/:name',
    pathParams: ["name"],
    folder: 'Football / Referees',
    rawUrl: '{{baseUrl}}/:version/:sport/referees/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/referees/search/:name'
    })
  },
  {
    name: 'sportmonks.transfers.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfers',
    pathParams: [],
    folder: 'Football / Transfers',
    rawUrl: '{{baseUrl}}/:version/:sport/transfers',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfers'
    })
  },
  {
    name: 'sportmonks.transfers.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfers/:transferId',
    pathParams: ["transferId"],
    folder: 'Football / Transfers',
    rawUrl: '{{baseUrl}}/:version/:sport/transfers/:transferId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfers/:transferId'
    })
  },
  {
    name: 'sportmonks.transfers.latest.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfers/latest',
    pathParams: [],
    folder: 'Football / Transfers',
    rawUrl: '{{baseUrl}}/:version/:sport/transfers/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfers/latest'
    })
  },
  {
    name: 'sportmonks.transfers.between.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfers/between/:startDate/:endDate',
    pathParams: ["startDate","endDate"],
    folder: 'Football / Transfers',
    rawUrl: '{{baseUrl}}/:version/:sport/transfers/between/:startDate/:endDate',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfers/between/:startDate/:endDate'
    })
  },
  {
    name: 'sportmonks.transfers.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfers/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Transfers',
    rawUrl: '{{baseUrl}}/:version/:sport/transfers/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfers/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.transfers.players.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfers/players/:playerId',
    pathParams: ["playerId"],
    folder: 'Football / Transfers',
    rawUrl: '{{baseUrl}}/:version/:sport/transfers/players/:playerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfers/players/:playerId'
    })
  },
  {
    name: 'sportmonks.transfer-rumours.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfer-rumours',
    pathParams: [],
    folder: 'Football / Transfer Rumours',
    rawUrl: '{{baseUrl}}/:version/:sport/transfer-rumours',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfer-rumours'
    })
  },
  {
    name: 'sportmonks.transfer-rumours.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfer-rumours/:transferRumourId',
    pathParams: ["transferRumourId"],
    folder: 'Football / Transfer Rumours',
    rawUrl: '{{baseUrl}}/:version/:sport/transfer-rumours/:transferRumourId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfer-rumours/:transferRumourId'
    })
  },
  {
    name: 'sportmonks.transfer-rumours.between.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfer-rumours/between/:startDate/:endDate',
    pathParams: ["startDate","endDate"],
    folder: 'Football / Transfer Rumours',
    rawUrl: '{{baseUrl}}/:version/:sport/transfer-rumours/between/:startDate/:endDate',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfer-rumours/between/:startDate/:endDate'
    })
  },
  {
    name: 'sportmonks.transfer-rumours.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfer-rumours/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Transfer Rumours',
    rawUrl: '{{baseUrl}}/:version/:sport/transfer-rumours/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfer-rumours/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.transfer-rumours.players.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/transfer-rumours/players/:playerId',
    pathParams: ["playerId"],
    folder: 'Football / Transfer Rumours',
    rawUrl: '{{baseUrl}}/:version/:sport/transfer-rumours/players/:playerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/transfer-rumours/players/:playerId'
    })
  },
  {
    name: 'sportmonks.venues.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/venues',
    pathParams: [],
    folder: 'Football / Venues',
    rawUrl: '{{baseUrl}}/:version/:sport/venues',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/venues'
    })
  },
  {
    name: 'sportmonks.venues.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/venues/:venueId',
    pathParams: ["venueId"],
    folder: 'Football / Venues',
    rawUrl: '{{baseUrl}}/:version/:sport/venues/:venueId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/venues/:venueId'
    })
  },
  {
    name: 'sportmonks.venues.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/venues/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / Venues',
    rawUrl: '{{baseUrl}}/:version/:sport/venues/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/venues/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.venues.search',
    method: 'GET',
    pathTemplate: '/:version/:sport/venues/search/:name',
    pathParams: ["name"],
    folder: 'Football / Venues',
    rawUrl: '{{baseUrl}}/:version/:sport/venues/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/venues/search/:name'
    })
  },
  {
    name: 'sportmonks.tv-stations.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/tv-stations',
    pathParams: [],
    folder: 'Football / TV Stations',
    rawUrl: '{{baseUrl}}/:version/:sport/tv-stations',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/tv-stations'
    })
  },
  {
    name: 'sportmonks.tv-stations.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/tv-stations/:tvStationId',
    pathParams: ["tvStationId"],
    folder: 'Football / TV Stations',
    rawUrl: '{{baseUrl}}/:version/:sport/tv-stations/:tvStationId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/tv-stations/:tvStationId'
    })
  },
  {
    name: 'sportmonks.tv-stations.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/tv-stations/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Football / TV Stations',
    rawUrl: '{{baseUrl}}/:version/:sport/tv-stations/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/tv-stations/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.expected.fixtures.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/expected/fixtures',
    pathParams: [],
    folder: 'Football / Expected',
    rawUrl: '{{baseUrl}}/:version/:sport/expected/fixtures',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/expected/fixtures'
    })
  },
  {
    name: 'sportmonks.expected.lineups.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/expected/lineups',
    pathParams: [],
    folder: 'Football / Expected',
    rawUrl: '{{baseUrl}}/:version/:sport/expected/lineups',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/expected/lineups'
    })
  },
  {
    name: 'sportmonks.predictions.probabilities.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/predictions/probabilities',
    pathParams: [],
    folder: 'Football / Predictions',
    rawUrl: '{{baseUrl}}/:version/:sport/predictions/probabilities',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/predictions/probabilities'
    })
  },
  {
    name: 'sportmonks.predictions.predictability.leagues.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/predictions/predictability/leagues/:leagueId',
    pathParams: ["leagueId"],
    folder: 'Football / Predictions',
    rawUrl: '{{baseUrl}}/:version/:sport/predictions/predictability/leagues/:leagueId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/predictions/predictability/leagues/:leagueId'
    })
  },
  {
    name: 'sportmonks.predictions.probabilities.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/predictions/probabilities/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Football / Predictions',
    rawUrl: '{{baseUrl}}/:version/:sport/predictions/probabilities/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/predictions/probabilities/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.predictions.value-bets.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/predictions/value-bets',
    pathParams: [],
    folder: 'Football / Predictions',
    rawUrl: '{{baseUrl}}/:version/:sport/predictions/value-bets',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/predictions/value-bets'
    })
  },
  {
    name: 'sportmonks.predictions.value-bets.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/predictions/value-bets/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Football / Predictions',
    rawUrl: '{{baseUrl}}/:version/:sport/predictions/value-bets/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/predictions/value-bets/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.news.pre-match.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/news/pre-match',
    pathParams: [],
    folder: 'Football / News',
    rawUrl: '{{baseUrl}}/:version/:sport/news/pre-match',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/news/pre-match'
    })
  },
  {
    name: 'sportmonks.news.pre-match.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/news/pre-match/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / News',
    rawUrl: '{{baseUrl}}/:version/:sport/news/pre-match/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/news/pre-match/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.news.pre-match.upcoming.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/news/pre-match/upcoming',
    pathParams: [],
    folder: 'Football / News',
    rawUrl: '{{baseUrl}}/:version/:sport/news/pre-match/upcoming',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/news/pre-match/upcoming'
    })
  },
  {
    name: 'sportmonks.news.post-match.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/news/post-match',
    pathParams: [],
    folder: 'Football / News',
    rawUrl: '{{baseUrl}}/:version/:sport/news/post-match',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/news/post-match'
    })
  },
  {
    name: 'sportmonks.news.post-match.seasons.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/news/post-match/seasons/:seasonId',
    pathParams: ["seasonId"],
    folder: 'Football / News',
    rawUrl: '{{baseUrl}}/:version/:sport/news/post-match/seasons/:seasonId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/news/post-match/seasons/:seasonId'
    })
  },
  {
    name: 'sportmonks.rivals.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/rivals',
    pathParams: [],
    folder: 'Football / Rivals',
    rawUrl: '{{baseUrl}}/:version/:sport/rivals',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/rivals'
    })
  },
  {
    name: 'sportmonks.rivals.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/rivals/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Rivals',
    rawUrl: '{{baseUrl}}/:version/:sport/rivals/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/rivals/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.commentaries.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/commentaries',
    pathParams: [],
    folder: 'Football / Commentaries',
    rawUrl: '{{baseUrl}}/:version/:sport/commentaries',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/commentaries'
    })
  },
  {
    name: 'sportmonks.commentaries.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/commentaries/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Football / Commentaries',
    rawUrl: '{{baseUrl}}/:version/:sport/commentaries/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/commentaries/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.expected-lineups.teams.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/expected-lineups/teams/:teamId',
    pathParams: ["teamId"],
    folder: 'Football / Premium Expected Lineups',
    rawUrl: '{{baseUrl}}/:version/:sport/expected-lineups/teams/:teamId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/expected-lineups/teams/:teamId'
    })
  },
  {
    name: 'sportmonks.expected-lineups.players.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/expected-lineups/players/:playerId',
    pathParams: ["playerId"],
    folder: 'Football / Premium Expected Lineups',
    rawUrl: '{{baseUrl}}/:version/:sport/expected-lineups/players/:playerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/expected-lineups/players/:playerId'
    })
  },
  {
    name: 'sportmonks.match-facts.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/match-facts',
    pathParams: [],
    folder: 'Football / Match Facts - beta',
    rawUrl: '{{baseUrl}}/:version/:sport/match-facts',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/match-facts'
    })
  },
  {
    name: 'sportmonks.match-facts.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/match-facts/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Football / Match Facts - beta',
    rawUrl: '{{baseUrl}}/:version/:sport/match-facts/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/match-facts/:fixtureId'
    })
  },
  {
    name: 'sportmonks.match-facts.fixtures.between.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/match-facts/fixtures/between/:startDate/:endDate',
    pathParams: ["startDate","endDate"],
    folder: 'Football / Match Facts - beta',
    rawUrl: '{{baseUrl}}/:version/:sport/match-facts/fixtures/between/:startDate/:endDate',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/match-facts/fixtures/between/:startDate/:endDate'
    })
  },
  {
    name: 'sportmonks.match-facts.leagues.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/match-facts/leagues/:leagueId',
    pathParams: ["leagueId"],
    folder: 'Football / Match Facts - beta',
    rawUrl: '{{baseUrl}}/:version/:sport/match-facts/leagues/:leagueId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/match-facts/leagues/:leagueId'
    })
  },
  {
    name: 'sportmonks.team-of-the-week.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/team-of-the-week',
    pathParams: [],
    folder: 'Football / Team Of the Week (ToTW) - beta',
    rawUrl: '{{baseUrl}}/:version/:sport/team-of-the-week',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/team-of-the-week'
    })
  },
  {
    name: 'sportmonks.team-of-the-week.rounds.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/team-of-the-week/rounds/:roundId',
    pathParams: ["roundId"],
    folder: 'Football / Team Of the Week (ToTW) - beta',
    rawUrl: '{{baseUrl}}/:version/:sport/team-of-the-week/rounds/:roundId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/team-of-the-week/rounds/:roundId'
    })
  },
  {
    name: 'sportmonks.team-of-the-week.leagues.latest.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/team-of-the-week/leagues/:leagueId/latest',
    pathParams: ["leagueId"],
    folder: 'Football / Team Of the Week (ToTW) - beta',
    rawUrl: '{{baseUrl}}/:version/:sport/team-of-the-week/leagues/:leagueId/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/team-of-the-week/leagues/:leagueId/latest'
    })
  },
  {
    name: 'sportmonks.my.enrichments.list',
    method: 'GET',
    pathTemplate: '/:version/my/enrichments',
    pathParams: [],
    folder: 'My / MySportmonks',
    rawUrl: '{{baseUrl}}/:version/my/enrichments',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/my/enrichments'
    })
  },
  {
    name: 'sportmonks.my.resources.list',
    method: 'GET',
    pathTemplate: '/:version/my/resources',
    pathParams: [],
    folder: 'My / MySportmonks',
    rawUrl: '{{baseUrl}}/:version/my/resources',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/my/resources'
    })
  },
  {
    name: 'sportmonks.my.leagues.list',
    method: 'GET',
    pathTemplate: '/:version/my/leagues',
    pathParams: [],
    folder: 'My / MySportmonks',
    rawUrl: '{{baseUrl}}/:version/my/leagues',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/my/leagues'
    })
  },
  {
    name: 'sportmonks.my.usage.list',
    method: 'GET',
    pathTemplate: '/:version/my/usage',
    pathParams: [],
    folder: 'My / MySportmonks',
    rawUrl: '{{baseUrl}}/:version/my/usage',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/my/usage'
    })
  },
  {
    name: 'sportmonks.odds.markets.list',
    method: 'GET',
    pathTemplate: '/:version/odds/markets',
    pathParams: [],
    folder: 'Odds / Markets',
    rawUrl: '{{baseUrl}}/:version/odds/markets',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/markets'
    })
  },
  {
    name: 'sportmonks.odds.markets.premium.list',
    method: 'GET',
    pathTemplate: '/:version/odds/markets/premium',
    pathParams: [],
    folder: 'Odds / Markets',
    rawUrl: '{{baseUrl}}/:version/odds/markets/premium',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/markets/premium'
    })
  },
  {
    name: 'sportmonks.odds.markets.get',
    method: 'GET',
    pathTemplate: '/:version/odds/markets/:marketId',
    pathParams: ["marketId"],
    folder: 'Odds / Markets',
    rawUrl: '{{baseUrl}}/:version/odds/markets/:marketId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/markets/:marketId'
    })
  },
  {
    name: 'sportmonks.odds.markets.search',
    method: 'GET',
    pathTemplate: '/:version/odds/markets/search/:name',
    pathParams: ["name"],
    folder: 'Odds / Markets',
    rawUrl: '{{baseUrl}}/:version/odds/markets/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/markets/search/:name'
    })
  },
  {
    name: 'sportmonks.odds.bookmakers.list',
    method: 'GET',
    pathTemplate: '/:version/odds/bookmakers/',
    pathParams: [],
    folder: 'Odds / Bookmakers',
    rawUrl: '{{baseUrl}}/:version/odds/bookmakers/',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/bookmakers/'
    })
  },
  {
    name: 'sportmonks.odds.bookmakers.premium.list',
    method: 'GET',
    pathTemplate: '/:version/odds/bookmakers/premium',
    pathParams: [],
    folder: 'Odds / Bookmakers',
    rawUrl: '{{baseUrl}}/:version/odds/bookmakers/premium',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/bookmakers/premium'
    })
  },
  {
    name: 'sportmonks.odds.bookmakers.get',
    method: 'GET',
    pathTemplate: '/:version/odds/bookmakers/:bookmakerId',
    pathParams: ["bookmakerId"],
    folder: 'Odds / Bookmakers',
    rawUrl: '{{baseUrl}}/:version/odds/bookmakers/:bookmakerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/bookmakers/:bookmakerId'
    })
  },
  {
    name: 'sportmonks.odds.bookmakers.search',
    method: 'GET',
    pathTemplate: '/:version/odds/bookmakers/search/:name',
    pathParams: ["name"],
    folder: 'Odds / Bookmakers',
    rawUrl: '{{baseUrl}}/:version/odds/bookmakers/search/:name',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/bookmakers/search/:name'
    })
  },
  {
    name: 'sportmonks.odds.bookmakers.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/odds/bookmakers/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Odds / Bookmakers',
    rawUrl: '{{baseUrl}}/:version/odds/bookmakers/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/bookmakers/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.odds.bookmakers.fixtures.mapping.get',
    method: 'GET',
    pathTemplate: '/:version/odds/bookmakers/fixtures/:fixtureId/mapping',
    pathParams: ["fixtureId"],
    folder: 'Odds / Bookmakers',
    rawUrl: '{{baseUrl}}/:version/odds/bookmakers/fixtures/:fixtureId/mapping',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/odds/bookmakers/fixtures/:fixtureId/mapping'
    })
  },
  {
    name: 'sportmonks.odds.pre-match.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/pre-match',
    pathParams: [],
    folder: 'Odds / Standard Odds Feed / Pre-match Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/pre-match',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/pre-match'
    })
  },
  {
    name: 'sportmonks.odds.pre-match.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/pre-match/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Odds / Standard Odds Feed / Pre-match Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/pre-match/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/pre-match/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.odds.pre-match.fixtures.bookmakers.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/pre-match/fixtures/:fixtureId/bookmakers/:bookmakerId',
    pathParams: ["fixtureId","bookmakerId"],
    folder: 'Odds / Standard Odds Feed / Pre-match Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/pre-match/fixtures/:fixtureId/bookmakers/:bookmakerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/pre-match/fixtures/:fixtureId/bookmakers/:bookmakerId'
    })
  },
  {
    name: 'sportmonks.odds.pre-match.fixtures.markets.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/pre-match/fixtures/:fixtureId/markets/:marketId',
    pathParams: ["fixtureId","marketId"],
    folder: 'Odds / Standard Odds Feed / Pre-match Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/pre-match/fixtures/:fixtureId/markets/:marketId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/pre-match/fixtures/:fixtureId/markets/:marketId'
    })
  },
  {
    name: 'sportmonks.odds.pre-match.latest.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/pre-match/latest',
    pathParams: [],
    folder: 'Odds / Standard Odds Feed / Pre-match Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/pre-match/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/pre-match/latest'
    })
  },
  {
    name: 'sportmonks.odds.inplay.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/inplay',
    pathParams: [],
    folder: 'Odds / Standard Odds Feed / Inplay Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/inplay',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/inplay'
    })
  },
  {
    name: 'sportmonks.odds.inplay.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/inplay/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Odds / Standard Odds Feed / Inplay Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/inplay/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/inplay/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.odds.inplay.fixtures.bookmakers.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/inplay/fixtures/:fixtureId/bookmakers/:bookmakerId',
    pathParams: ["fixtureId","bookmakerId"],
    folder: 'Odds / Standard Odds Feed / Inplay Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/inplay/fixtures/:fixtureId/bookmakers/:bookmakerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/inplay/fixtures/:fixtureId/bookmakers/:bookmakerId'
    })
  },
  {
    name: 'sportmonks.odds.inplay.fixtures.markets.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/inplay/fixtures/:fixtureId/markets/:marketId',
    pathParams: ["fixtureId","marketId"],
    folder: 'Odds / Standard Odds Feed / Inplay Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/inplay/fixtures/:fixtureId/markets/:marketId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/inplay/fixtures/:fixtureId/markets/:marketId'
    })
  },
  {
    name: 'sportmonks.odds.inplay.latest.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/inplay/latest',
    pathParams: [],
    folder: 'Odds / Standard Odds Feed / Inplay Odds',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/inplay/latest',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/inplay/latest'
    })
  },
  {
    name: 'sportmonks.odds.premium.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/premium',
    pathParams: [],
    folder: 'Odds / Premium Odds Feed',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/premium',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/premium'
    })
  },
  {
    name: 'sportmonks.odds.premium.fixtures.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/premium/fixtures/:fixtureId',
    pathParams: ["fixtureId"],
    folder: 'Odds / Premium Odds Feed',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/premium/fixtures/:fixtureId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/premium/fixtures/:fixtureId'
    })
  },
  {
    name: 'sportmonks.odds.premium.fixtures.bookmakers.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/premium/fixtures/:fixtureId/bookmakers/:bookmakerId',
    pathParams: ["fixtureId","bookmakerId"],
    folder: 'Odds / Premium Odds Feed',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/premium/fixtures/:fixtureId/bookmakers/:bookmakerId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/premium/fixtures/:fixtureId/bookmakers/:bookmakerId'
    })
  },
  {
    name: 'sportmonks.odds.premium.fixtures.markets.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/premium/fixtures/:fixtureId/markets/:marketId',
    pathParams: ["fixtureId","marketId"],
    folder: 'Odds / Premium Odds Feed',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/premium/fixtures/:fixtureId/markets/:marketId',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/premium/fixtures/:fixtureId/markets/:marketId'
    })
  },
  {
    name: 'sportmonks.odds.premium.updated.between.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/premium/updated/between/:from/:to',
    pathParams: ["from","to"],
    folder: 'Odds / Premium Odds Feed',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/premium/updated/between/:from/:to',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/premium/updated/between/:from/:to'
    })
  },
  {
    name: 'sportmonks.odds.premium.history.updated.between.get',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/premium/history/updated/between/:from/:to',
    pathParams: ["from","to"],
    folder: 'Odds / Premium Odds Feed',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/premium/history/updated/between/:from/:to',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/premium/history/updated/between/:from/:to'
    })
  },
  {
    name: 'sportmonks.odds.premium.history.list',
    method: 'GET',
    pathTemplate: '/:version/:sport/odds/premium/history',
    pathParams: [],
    folder: 'Odds / Premium Odds Feed',
    rawUrl: '{{baseUrl}}/:version/:sport/odds/premium/history',
    handler: createRequestHandler({
      method: 'GET',
      pathTemplate: '/:version/:sport/odds/premium/history'
    })
  },
];
