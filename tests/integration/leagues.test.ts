import test from 'node:test';
import assert from 'node:assert/strict';

import { request } from '../../src/http/client.js';

const baseUrl = process.env.SPORTMONKS_BASE_URL || 'https://api.sportmonks.com';
const version = process.env.SPORTMONKS_VERSION || 'v3';
const sport = process.env.SPORTMONKS_SPORT || 'football';

if (!process.env.SPORTMONKS_API_KEY) {
  test('integration leagues list (skipped - no API key)', { skip: true }, () => {});
} else {
  test('integration leagues list', async () => {
    const url = `${baseUrl}/${version}/${sport}/leagues`;
    const result = await request({ method: 'GET', url });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
    assert.ok(data.length > 0);
  });
}
