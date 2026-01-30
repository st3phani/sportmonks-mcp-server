import test from 'node:test';
import assert from 'node:assert/strict';

import { request } from '../../src/http/client.js';

const baseUrl = process.env.SPORTMONKS_BASE_URL || 'https://api.sportmonks.com';
const version = process.env.SPORTMONKS_VERSION || 'v3';
const sport = process.env.SPORTMONKS_SPORT || 'football';

if (!process.env.SPORTMONKS_API_KEY) {
  test('integration fixtures list (skipped - no API key)', { skip: true }, () => {});
} else {
  test('integration fixtures list', async () => {
    const url = `${baseUrl}/${version}/${sport}/fixtures`;
    const result = await request({ method: 'GET', url });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
    assert.ok(data.length > 0);
  });

  test('integration fixtures list with include/select', async () => {
    const url = `${baseUrl}/${version}/${sport}/fixtures`;
    const result = await request({
      method: 'GET',
      url,
      query: {
        include: 'participants;venue',
        select: 'id,name,starting_at'
      }
    });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
    assert.ok(data.length > 0);
  });

  test('integration fixtures list with sortBy', async () => {
    const url = `${baseUrl}/${version}/${sport}/fixtures`;
    const result = await request({
      method: 'GET',
      url,
      query: {
        sortBy: 'starting_at'
      }
    });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
  });

  test('integration fixtures list with filters (date)', async () => {
    // Fetch a real fixture date from the API, then query by that date.
    const listUrl = `${baseUrl}/${version}/${sport}/fixtures`;
    const listResult = await request({ method: 'GET', url: listUrl });
    assert.ok(listResult);
    const listData = (listResult as any).data;
    assert.ok(Array.isArray(listData));
    assert.ok(listData.length > 0);

    const startingAt = listData[0]?.starting_at || listData[0]?.startingAt || listData[0]?.starts_at;
    assert.ok(startingAt);

    const date = String(startingAt).slice(0, 10);
    const url = `${baseUrl}/${version}/${sport}/fixtures/date/${date}`;
    const result = await request({ method: 'GET', url });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
  });

  test('integration fixtures list with between (real fixture range)', async () => {
    const listUrl = `${baseUrl}/${version}/${sport}/fixtures`;
    const listResult = await request({ method: 'GET', url: listUrl });
    assert.ok(listResult);
    const listData = (listResult as any).data;
    assert.ok(Array.isArray(listData));
    assert.ok(listData.length > 0);

    const startingAt = listData[0]?.starting_at || listData[0]?.startingAt || listData[0]?.starts_at;
    assert.ok(startingAt);
    const date = String(startingAt).slice(0, 10);
    const url = `${baseUrl}/${version}/${sport}/fixtures/between/${date}/${date}`;
    const result = await request({ method: 'GET', url });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
  });

  test('integration fixtures head-to-head (real teams)', async (t) => {
    const listUrl = `${baseUrl}/${version}/${sport}/fixtures`;
    const normalizeParticipants = (value: any): any[] => {
      if (Array.isArray(value)) return value;
      if (Array.isArray(value?.data)) return value.data;
      return [];
    };

    const parseId = (value: unknown) => {
      if (typeof value === 'number' && Number.isFinite(value)) return value;
      if (typeof value === 'string' && value.trim().length > 0) {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : undefined;
      }
      return undefined;
    };

    const extractTeamIds = (participantsValue: any) => {
      const participants = normalizeParticipants(participantsValue);
      const ids: number[] = [];
      for (const participant of participants) {
        const candidate =
          participant?.id ??
          participant?.participant_id ??
          participant?.participantId ??
          participant?.participant?.id ??
          participant?.participant?.data?.id ??
          participant?.entity_id ??
          participant?.entityId;
        const parsed = parseId(candidate);
        if (parsed !== undefined && !ids.includes(parsed)) {
          ids.push(parsed);
        }
      }
      return ids;
    };

    const getTeamsFromSeason = async () => {
      const seasonId = process.env.SPORTMONKS_H2H_SEASON_ID;
      if (!seasonId) return [];
      const url = `${baseUrl}/${version}/${sport}/teams/seasons/${seasonId}`;
      const result = await request({ method: 'GET', url });
      const data = (result as any)?.data;
      if (!Array.isArray(data)) return [];
      const ids: number[] = [];
      for (const team of data) {
        const parsed = parseId(team?.id);
        if (parsed !== undefined && !ids.includes(parsed)) {
          ids.push(parsed);
        }
        if (ids.length >= 2) break;
      }
      return ids;
    };

    const getTeamsFromFixtures = async () => {
      const listResult = await request({
        method: 'GET',
        url: listUrl,
        query: { include: 'participants' }
      });
      assert.ok(listResult);
      const listData = (listResult as any).data;
      assert.ok(Array.isArray(listData));
      assert.ok(listData.length > 0);

      for (const fixture of listData) {
        const teamIds = extractTeamIds(fixture?.participants ?? fixture?.participants?.data);
        if (teamIds.length >= 2) {
          return teamIds;
        }
      }
      return [];
    };

    let teamIds = await getTeamsFromSeason();
    if (teamIds.length < 2) {
      teamIds = await getTeamsFromFixtures();
    }

    if (teamIds.length < 2) {
      t.skip('No fixture with participants found for head-to-head lookup.');
      return;
    }

    const [firstTeam, secondTeam] = teamIds;
    const url = `${baseUrl}/${version}/${sport}/fixtures/head-to-head/${firstTeam}/${secondTeam}`;
    const result = await request({
      method: 'GET',
      url,
      query: {
        include: 'participants;venue',
        select: 'id,name,starting_at'
      }
    });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
  });

  test('integration fixtures head-to-head (fixed team ids from env)', async (t) => {
    const firstTeam = process.env.SPORTMONKS_H2H_TEAM1;
    const secondTeam = process.env.SPORTMONKS_H2H_TEAM2;
    if (!firstTeam || !secondTeam) {
      t.skip('SPORTMONKS_H2H_TEAM1/SPORTMONKS_H2H_TEAM2 not set.');
      return;
    }

    const url = `${baseUrl}/${version}/${sport}/fixtures/head-to-head/${firstTeam}/${secondTeam}`;
    const result = await request({ method: 'GET', url });
    assert.ok(result);
    const data = (result as any).data;
    assert.ok(Array.isArray(data));
  });
}
