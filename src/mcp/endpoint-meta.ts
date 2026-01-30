import fs from 'node:fs';
import path from 'node:path';

export type EndpointMetaEntry = {
  name: string;
  method: string;
  path: string;
  folder: string;
  queryKeys: string[];
  supports: {
    include: boolean;
    select: boolean;
    filters: boolean;
    sortBy: boolean;
  };
};

export type EndpointMeta = {
  generatedAt: string;
  source: string;
  count: number;
  endpoints: EndpointMetaEntry[];
};

export function readEndpointMeta(rootDir = process.cwd()): EndpointMeta | null {
  const metaPath = path.join(rootDir, 'endpoints', 'endpoint-meta.json');
  if (!fs.existsSync(metaPath)) return null;
  const text = fs.readFileSync(metaPath, 'utf8');
  try {
    return JSON.parse(text) as EndpointMeta;
  } catch {
    return null;
  }
}

export function findEndpointMeta(meta: EndpointMeta | null, method: string, pathValue: string) {
  if (!meta) return null;
  return meta.endpoints.find(ep => ep.method === method && ep.path === pathValue) || null;
}
