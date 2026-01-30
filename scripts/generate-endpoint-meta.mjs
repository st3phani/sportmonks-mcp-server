#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const [,, inputPath, outputPath = 'endpoints/endpoint-meta.json'] = process.argv;
if (!inputPath) {
  console.error('Usage: node scripts/generate-endpoint-meta.mjs <postman-collection.json> [outputPath]');
  process.exit(1);
}

const raw = fs.readFileSync(inputPath, 'utf8');
const collection = JSON.parse(raw);

function normalizeUrl(requestUrl) {
  if (!requestUrl) return { path: '', query: [] };
  if (typeof requestUrl === 'string') return { path: requestUrl, query: [] };
  const pathSegments = Array.isArray(requestUrl.path)
    ? requestUrl.path.join('/')
    : (requestUrl.path || '');
  const pathValue = pathSegments ? `/${pathSegments}` : (requestUrl.raw || '');
  const query = Array.isArray(requestUrl.query) ? requestUrl.query : [];
  return { path: pathValue, query };
}

function walkItems(items, folderStack = []) {
  const metas = [];
  for (const item of items || []) {
    if (item.item) {
      metas.push(...walkItems(item.item, folderStack.concat(item.name || '')));
      continue;
    }
    const request = item.request || {};
    const method = request.method || 'GET';
    const { path: pathValue, query } = normalizeUrl(request.url);
    const queryKeys = query.map(q => q.key).filter(Boolean);
    metas.push({
      name: item.name || '',
      method,
      path: pathValue,
      folder: folderStack.join(' / '),
      queryKeys,
      supports: {
        include: queryKeys.includes('include'),
        select: queryKeys.includes('select'),
        filters: queryKeys.includes('filters'),
        sortBy: queryKeys.includes('sortBy')
      }
    });
  }
  return metas;
}

const endpoints = walkItems(collection.item || []);
const output = {
  generatedAt: new Date().toISOString(),
  source: path.resolve(inputPath),
  count: endpoints.length,
  endpoints
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
console.log(`Wrote ${endpoints.length} endpoint meta entries to ${outputPath}`);
