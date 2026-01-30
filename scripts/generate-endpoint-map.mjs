#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const [,, inputPath, outputDir = 'docs'] = process.argv;
if (!inputPath) {
  console.error('Usage: node scripts/generate-endpoint-map.mjs <postman-collection.json> [outputDir]');
  process.exit(1);
}

const raw = fs.readFileSync(inputPath, 'utf8');
const collection = JSON.parse(raw);

function normalizeUrl(requestUrl) {
  if (!requestUrl) return { raw: '', path: '' };
  if (typeof requestUrl === 'string') return { raw: requestUrl, path: requestUrl };
  const rawUrl = requestUrl.raw || '';
  const pathSegments = Array.isArray(requestUrl.path)
    ? requestUrl.path.join('/')
    : (requestUrl.path || '');
  const pathValue = pathSegments ? `/${pathSegments}` : rawUrl;
  return { raw: rawUrl, path: pathValue };
}

function toToolName(method, pathTemplate, rawUrl) {
  const segments = pathTemplate.split('/').filter(Boolean);
  const filtered = segments.filter(seg => seg !== ':version' && seg !== ':sport');
  const baseSegments = [];
  const params = [];
  for (const seg of filtered) {
    if (seg.startsWith(':')) {
      params.push(seg.slice(1));
    } else {
      baseSegments.push(seg);
    }
  }

  let verb = method.toLowerCase();
  if (method === 'GET') {
    if (baseSegments.includes('search')) {
      verb = 'search';
    } else if (params.length > 0) {
      verb = 'get';
    } else {
      verb = 'list';
    }
  }

  let nameSegments = baseSegments.filter(seg => seg !== 'search');
  if (nameSegments.length === 0) nameSegments = ['root'];

  let name = `sportmonks.${nameSegments.join('.')}.${verb}`;
  if (nameSegments.length === 0 && rawUrl) {
    const suffix = Buffer.from(`${rawUrl}`).toString('base64').replace(/=+$/g, '').slice(0, 8);
    name = `${name}.${suffix}`;
  }

  return name;
}

function walkItems(items, folderStack = []) {
  const endpoints = [];
  for (const item of items || []) {
    if (item.item) {
      endpoints.push(...walkItems(item.item, folderStack.concat(item.name || '')));
      continue;
    }
    const request = item.request || {};
    const method = request.method || 'GET';
    const { raw: rawUrl, path: pathValue } = normalizeUrl(request.url);
    const toolName = toToolName(method, pathValue, rawUrl);
    endpoints.push({
      name: item.name || '',
      method,
      rawUrl,
      path: pathValue,
      folder: folderStack.join(' / '),
      toolName
    });
  }
  return endpoints;
}

const endpoints = walkItems(collection.item || []);
const output = {
  generatedAt: new Date().toISOString(),
  source: path.resolve(inputPath),
  count: endpoints.length,
  endpoints
};

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'endpoint-map.json'), JSON.stringify(output, null, 2));

const csvHeader = 'name,method,path,rawUrl,folder\n';
const csvLines = endpoints.map(e => {
  const esc = v => `"${String(v).replace(/"/g, '""')}"`;
  return [e.name, e.method, e.path, e.rawUrl, e.folder].map(esc).join(',');
});
fs.writeFileSync(path.join(outputDir, 'endpoint-map.csv'), csvHeader + csvLines.join('\n'));

console.log(`Wrote ${endpoints.length} endpoints to ${path.join(outputDir, 'endpoint-map.json')}`);
