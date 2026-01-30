import test from 'node:test';
import assert from 'node:assert/strict';

import { endpointTools } from '../src/tools/generated.js';

function getToolMetadata(toolName: string) {
  const tool = endpointTools.find(t => t.name === toolName) || null;
  if (!tool) return null;
  return {
    name: tool.name,
    method: tool.method,
    pathTemplate: tool.pathTemplate,
    pathParams: tool.pathParams,
    folder: tool.folder
  };
}

test('tool metadata lookup returns expected fields', () => {
  const tool = endpointTools[0];
  const metadata = getToolMetadata(tool.name);
  assert.ok(metadata);
  assert.equal(metadata?.name, tool.name);
  assert.equal(metadata?.method, tool.method);
  assert.equal(metadata?.pathTemplate, tool.pathTemplate);
});
