import type { EndpointEntry, EndpointMap } from './endpoint-map.js';

export type BuildQueryInput = {
  intent: string;
  endpoint?: string;
  include?: string;
  select?: string;
  filters?: string;
  sortBy?: string;
  cursor?: string;
};

export type BuildQueryOutput = {
  query: Record<string, string | undefined>;
  endpointHint: EndpointEntry | null;
};

export function buildQuery(input: BuildQueryInput, map: EndpointMap | null): BuildQueryOutput {
  const query = {
    include: input.include,
    select: input.select,
    filters: input.filters,
    sortBy: input.sortBy,
    cursor: input.cursor
  };

  let endpointHint: EndpointEntry | null = null;
  if (input.endpoint && map) {
    endpointHint =
      map.endpoints.find(ep => ep.name === input.endpoint || ep.path === input.endpoint) || null;
  }

  return { query, endpointHint };
}

export function suggestEndpoints(goal: string, map: EndpointMap | null, limit = 10) {
  if (!map) return [] as EndpointEntry[];
  const needle = goal.toLowerCase();
  return map.endpoints
    .filter(ep => `${ep.name} ${ep.path} ${ep.folder}`.toLowerCase().includes(needle))
    .slice(0, limit);
}

export function listToolsByFolder(folder: string, tools: Array<{ name: string; method: string; path: string; folder: string }>, limit = 20) {
  const needle = folder.toLowerCase();
  return tools
    .filter(tool => tool.folder.toLowerCase().includes(needle))
    .slice(0, limit);
}
