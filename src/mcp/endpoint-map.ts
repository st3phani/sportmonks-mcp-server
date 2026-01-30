import fs from 'node:fs';
import path from 'node:path';

export type EndpointEntry = {
  name: string;
  method: string;
  path: string;
  rawUrl: string;
  folder: string;
  toolName?: string;
};

export type EndpointMap = {
  generatedAt: string;
  source: string;
  count: number;
  endpoints: EndpointEntry[];
};

export function readEndpointMap(rootDir = process.cwd()): EndpointMap | null {
  const endpointMapPath = path.join(rootDir, 'endpoints', 'endpoint-map.json');
  if (!fs.existsSync(endpointMapPath)) return null;
  const text = fs.readFileSync(endpointMapPath, 'utf8');
  try {
    return JSON.parse(text) as EndpointMap;
  } catch {
    return null;
  }
}

export function findEndpointByToolName(map: EndpointMap | null, toolName: string) {
  if (!map) return null;
  return map.endpoints.find(ep => (ep.toolName || ep.name) === toolName) || null;
}

export function findEndpointByPath(map: EndpointMap | null, value: string) {
  if (!map) return null;
  return map.endpoints.find(ep => ep.path === value || ep.rawUrl === value) || null;
}

export function searchEndpoints(map: EndpointMap | null, keyword: string, limit = 10) {
  if (!map) return [] as EndpointEntry[];
  const needle = keyword.toLowerCase();
  return map.endpoints
    .filter(ep => `${ep.name} ${ep.path} ${ep.folder}`.toLowerCase().includes(needle))
    .slice(0, limit);
}
