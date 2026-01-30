import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  readEndpointMap,
  findEndpointByToolName,
  findEndpointByPath,
  searchEndpoints
} from '../src/mcp/endpoint-map.js';

const tmpDir = path.join(process.cwd(), 'tests', '.tmp');
const docsDir = path.join(tmpDir, 'docs');
const endpointsDir = path.join(tmpDir, 'endpoints');
const mapPath = path.join(endpointsDir, 'endpoint-map.json');

const sampleMap = {
  generatedAt: '',
  source: 'sample',
  count: 2,
  endpoints: [
    {
      name: 'All Continents',
      method: 'GET',
      path: '/:version/core/continents',
      rawUrl: '{{baseUrl}}/:version/core/continents',
      folder: 'Core / Continents',
      toolName: 'sportmonks.core.continents.list'
    },
    {
      name: 'Continents by ID',
      method: 'GET',
      path: '/:version/core/continents/:continentId',
      rawUrl: '{{baseUrl}}/:version/core/continents/:continentId',
      folder: 'Core / Continents'
    }
  ]
};

test('readEndpointMap loads JSON', () => {
  fs.mkdirSync(docsDir, { recursive: true });
  fs.mkdirSync(endpointsDir, { recursive: true });
  fs.writeFileSync(mapPath, JSON.stringify(sampleMap, null, 2));
  const map = readEndpointMap(tmpDir);
  assert.ok(map);
  assert.equal(map?.count, 2);
});

test('findEndpointByToolName finds entry', () => {
  const map = sampleMap as any;
  const entry = findEndpointByToolName(map, 'sportmonks.core.continents.list');
  assert.ok(entry);
  assert.equal(entry?.path, '/:version/core/continents');
});

test('findEndpointByPath finds entry', () => {
  const map = sampleMap as any;
  const entry = findEndpointByPath(map, '/:version/core/continents/:continentId');
  assert.ok(entry);
  assert.equal(entry?.name, 'Continents by ID');
});

test('searchEndpoints filters by keyword', () => {
  const map = sampleMap as any;
  const matches = searchEndpoints(map, 'continents', 10);
  assert.equal(matches.length, 2);
});
