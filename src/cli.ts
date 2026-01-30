import './env.js';
import { readEndpointMap, searchEndpoints, findEndpointByToolName, findEndpointByPath } from './mcp/endpoint-map.js';
import { buildQuery, suggestEndpoints, listToolsByFolder } from './mcp/prompts.js';
import { endpointTools } from './tools/generated.js';
import { request } from './http/client.js';
import { buildWidgetSnippet } from './widgets/snippet.js';
import { buildWidgetConfig } from './widgets/config.js';
import { buildWidgetFlow } from './widgets/flow.js';

function readStdin(): Promise<string> {
  return new Promise(resolve => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => (data += chunk));
    process.stdin.on('end', () => resolve(data));
  });
}

async function parseJsonArg(arg?: string) {
  if (arg) return JSON.parse(arg);
  const input = await readStdin();
  return input ? JSON.parse(input) : {};
}

function printJson(value: unknown) {
  process.stdout.write(JSON.stringify(value, null, 2) + '\n');
}

async function main() {
  const [command, subcommand, arg] = process.argv.slice(2);
  const map = readEndpointMap();

  if (!command) {
    console.error('Usage: node --import tsx/esm src/cli.ts <resource|prompt> <name> [json]');
    process.exit(1);
  }

  if (command === 'resource') {
    if (subcommand === 'endpoint-map') return printJson(map || {});
    if (subcommand === 'endpoint') {
      const params = await parseJsonArg(arg);
      const toolName = String(params.toolName || '');
      return printJson(findEndpointByToolName(map, toolName));
    }
    if (subcommand === 'endpoint-by-path') {
      const params = await parseJsonArg(arg);
      const path = String(params.path || '');
      return printJson(findEndpointByPath(map, path));
    }
    console.error('Unknown resource');
    process.exit(1);
  }

  if (command === 'prompt') {
    if (subcommand === 'sportmonks.endpoint-lookup') {
      const params = await parseJsonArg(arg);
      return printJson(searchEndpoints(map, String(params.keyword || ''), Number(params.limit || 10)));
    }
    if (subcommand === 'sportmonks.build-query') {
      const params = await parseJsonArg(arg);
      return printJson(buildQuery(params, map));
    }
    if (subcommand === 'sportmonks.suggest-endpoint') {
      const params = await parseJsonArg(arg);
      return printJson(suggestEndpoints(String(params.goal || ''), map, Number(params.limit || 10)));
    }
    if (subcommand === 'sportmonks.list-tools-by-folder') {
      const params = await parseJsonArg(arg);
      const tools = endpointTools.map(tool => ({
        name: tool.name,
        method: tool.method,
        path: tool.pathTemplate,
        folder: tool.folder
      }));
      return printJson(listToolsByFolder(String(params.folder || ''), tools, Number(params.limit || 20)));
    }
    console.error('Unknown prompt');
    process.exit(1);
  }

  if (command === 'tool') {
    if (subcommand === 'sportmonks.health-check') {
      const params = await parseJsonArg(arg);
      const baseUrl = process.env.SPORTMONKS_BASE_URL || 'https://api.sportmonks.com';
      const version = process.env.SPORTMONKS_VERSION || 'v3';
      const url = `${baseUrl}/${version}/core/continents`;
      const result = await request({ method: 'GET', url, query: params.query });
      return printJson(result);
    }
    if (subcommand === 'sportmonks.widget.build') {
      const params = await parseJsonArg(arg);
      const result = buildWidgetSnippet({
        widgetType: String(params.widgetType || ''),
        widgetId: String(params.widgetId || ''),
        containerId: params.containerId ? String(params.containerId) : undefined,
        scriptUrl: params.scriptUrl ? String(params.scriptUrl) : undefined,
        config: params.config || undefined
      });
      return printJson(result);
    }
    if (subcommand === 'sportmonks.widget.configure') {
      const params = await parseJsonArg(arg);
      const result = buildWidgetConfig({
        widgetType: String(params.widgetType || ''),
        widgetId: String(params.widgetId || ''),
        domainLock: params.domainLock ? String(params.domainLock) : undefined,
        language: params.language ? String(params.language) : undefined,
        theme: params.theme ? String(params.theme) : undefined,
        timezone: params.timezone ? String(params.timezone) : undefined,
        width: typeof params.width === 'number' ? params.width : undefined,
        height: typeof params.height === 'number' ? params.height : undefined,
        options: params.options || undefined
      });
      return printJson(result);
    }
    if (subcommand === 'sportmonks.widget.flow') {
      const params = await parseJsonArg(arg);
      const result = buildWidgetFlow({
        widgetType: String(params.widgetType || ''),
        widgetId: String(params.widgetId || ''),
        containerId: params.containerId ? String(params.containerId) : undefined,
        scriptUrl: params.scriptUrl ? String(params.scriptUrl) : undefined,
        domainLock: params.domainLock ? String(params.domainLock) : undefined,
        language: params.language ? String(params.language) : undefined,
        theme: params.theme ? String(params.theme) : undefined,
        timezone: params.timezone ? String(params.timezone) : undefined,
        width: typeof params.width === 'number' ? params.width : undefined,
        height: typeof params.height === 'number' ? params.height : undefined,
        options: params.options || undefined
      });
      return printJson(result);
    }
    console.error('Unknown tool');
    process.exit(1);
  }

  console.error('Unknown command');
  process.exit(1);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
