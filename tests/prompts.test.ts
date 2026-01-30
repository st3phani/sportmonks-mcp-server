import test from 'node:test';
import assert from 'node:assert/strict';

import { buildQuery, suggestEndpoints, listToolsByFolder } from '../src/mcp/prompts.js';

const sampleMap = {
  generatedAt: '',
  source: '',
  count: 2,
  endpoints: [
    { name: 'Fixtures', method: 'GET', path: '/v3/football/fixtures', rawUrl: '', folder: 'Fixtures' },
    { name: 'Teams', method: 'GET', path: '/v3/football/teams', rawUrl: '', folder: 'Teams' }
  ]
};

test('buildQuery returns query and endpoint hint', () => {
  const out = buildQuery(
    {
      intent: 'fixtures today',
      endpoint: '/v3/football/fixtures',
      include: 'participants',
      select: 'id,name'
    },
    sampleMap
  );
  assert.equal(out.query.include, 'participants');
  assert.equal(out.query.select, 'id,name');
  assert.equal(out.endpointHint?.path, '/v3/football/fixtures');
});

test('suggestEndpoints returns matches', () => {
  const matches = suggestEndpoints('fixtures', sampleMap, 5);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].path, '/v3/football/fixtures');
});

test('listToolsByFolder filters tools', () => {
  const tools = [
    { name: 'sportmonks.fixtures.list', method: 'GET', path: '/v3/football/fixtures', folder: 'Fixtures' },
    { name: 'sportmonks.teams.list', method: 'GET', path: '/v3/football/teams', folder: 'Teams' }
  ];
  const out = listToolsByFolder('fixtures', tools, 10);
  assert.equal(out.length, 1);
  assert.equal(out[0].name, 'sportmonks.fixtures.list');
});
