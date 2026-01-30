#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const [,, inputPath, outputPath = 'endpoints/endpoint-reference.md'] = process.argv;
if (!inputPath) {
  console.error('Usage: node scripts/generate-endpoint-docs.mjs <endpoint-meta.json> [outputPath]');
  process.exit(1);
}

const raw = fs.readFileSync(inputPath, 'utf8');
const data = JSON.parse(raw);

const byFolder = new Map();
for (const ep of data.endpoints || []) {
  const key = ep.folder || 'Uncategorized';
  if (!byFolder.has(key)) byFolder.set(key, []);
  byFolder.get(key).push(ep);
}

const lines = [];
lines.push('# Endpoint Reference (Generated)');
lines.push('');
lines.push(`Generated from: ${data.source}`);
lines.push(`Generated at: ${data.generatedAt}`);
lines.push('');

for (const [folder, endpoints] of [...byFolder.entries()].sort()) {
  lines.push(`## ${folder}`);
  lines.push('');
  for (const ep of endpoints) {
    const supports = ep.supports || {};
    const supportFlags = [
      supports.include ? 'include' : null,
      supports.select ? 'select' : null,
      supports.filters ? 'filters' : null,
      supports.sortBy ? 'sortBy' : null
    ].filter(Boolean);
    lines.push(`- **${ep.name}**`);
    lines.push(`  - Method: \`${ep.method}\``);
    lines.push(`  - Path: \`${ep.path}\``);
    lines.push(`  - Query keys: ${ep.queryKeys?.length ? ep.queryKeys.join(', ') : 'none'}`);
    lines.push(`  - Supports: ${supportFlags.length ? supportFlags.join(', ') : 'none'}`);
  }
  lines.push('');
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, lines.join('\n'));
console.log(`Wrote endpoint reference to ${outputPath}`);
