#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const [,, inputPath, outputPath = 'src/tools/generated.ts'] = process.argv;
if (!inputPath) {
  console.error('Usage: node scripts/generate-tools.mjs <endpoint-map.json> [outputPath]');
  process.exit(1);
}

const raw = fs.readFileSync(inputPath, 'utf8');
const data = JSON.parse(raw);

const usedNames = new Set();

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
  if (usedNames.has(name)) {
    const suffix = params.length ? `by-${params.join('-')}` : 'alt';
    name = `${name}.${suffix}`;
  }

  if (usedNames.has(name)) {
    const suffix = Buffer.from(`${rawUrl}`).toString('base64').replace(/=+$/g, '').slice(0, 8);
    name = `${name}.${suffix}`;
  }

  usedNames.add(name);
  return { name, params };
}

const endpoints = data.endpoints || [];
const tools = endpoints.map(ep => {
  const method = ep.method || 'GET';
  const pathTemplate = ep.path || '';
  const rawUrl = ep.rawUrl || '';
  const folder = ep.folder || '';
  const { name, params } = toToolName(method, pathTemplate, rawUrl);
  return {
    name,
    method,
    pathTemplate,
    rawUrl,
    folder,
    pathParams: params
  };
});

const outputLines = [];
outputLines.push("import type { ToolDefinition } from './types';");
outputLines.push("import { createRequestHandler } from './handler';");
outputLines.push('');
outputLines.push('export const endpointTools: ToolDefinition[] = [');
for (const tool of tools) {
  outputLines.push('  {');
  outputLines.push(`    name: '${tool.name}',`);
  outputLines.push(`    method: '${tool.method}',`);
  outputLines.push(`    pathTemplate: '${tool.pathTemplate}',`);
  outputLines.push(`    pathParams: ${JSON.stringify(tool.pathParams)},`);
  outputLines.push(`    folder: '${tool.folder.replace(/'/g, "\\'")}',`);
  outputLines.push(`    rawUrl: '${tool.rawUrl.replace(/'/g, "\\'")}',`);
  outputLines.push('    handler: createRequestHandler({');
  outputLines.push(`      method: '${tool.method}',`);
  outputLines.push(`      pathTemplate: '${tool.pathTemplate}'`);
  outputLines.push('    })');
  outputLines.push('  },');
}
outputLines.push('];');
outputLines.push('');

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, outputLines.join('\n'));
console.log(`Wrote ${tools.length} tools to ${outputPath}`);
