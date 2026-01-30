import fs from 'node:fs';
import path from 'node:path';

export type EndpointOverride = {
  method: string;
  path: string;
  allowQuery?: string[];
  supports?: {
    include?: boolean;
    select?: boolean;
    filters?: boolean;
    sortBy?: boolean;
  };
  notes?: string;
};

export type EndpointOverrides = {
  generatedAt: string;
  overrides: EndpointOverride[];
};

export function readEndpointOverrides(rootDir = process.cwd()): EndpointOverrides | null {
  const filePath = path.join(rootDir, 'endpoints', 'endpoint-overrides.json');
  if (!fs.existsSync(filePath)) return null;
  const text = fs.readFileSync(filePath, 'utf8');
  try {
    return JSON.parse(text) as EndpointOverrides;
  } catch {
    return null;
  }
}

export function findEndpointOverride(overrides: EndpointOverrides | null, method: string, pathValue: string) {
  if (!overrides) return null;
  return overrides.overrides.find(o => o.method === method && o.path === pathValue) || null;
}
