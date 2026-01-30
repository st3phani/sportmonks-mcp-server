import { McpServer, StdioServerTransport } from '@modelcontextprotocol/server';
import { z } from 'zod/v4';
import fs from 'node:fs';
import path from 'node:path';

import { request } from '../http/client.js';
import { endpointTools } from '../tools/generated.js';
import type { ToolDefinition, ToolHandlerInput } from '../tools/types.js';
import { buildWidgetSnippet } from '../widgets/snippet.js';
import { buildWidgetConfig } from '../widgets/config.js';
import { buildWidgetFlow } from '../widgets/flow.js';
import { buildUrl, resolvePath } from '../http/path.js';
import { readEndpointMeta, findEndpointMeta } from './endpoint-meta.js';
import { readEndpointOverrides, findEndpointOverride } from './endpoint-overrides.js';
import { logger } from '../logging/logger.js';

const inputSchema = {
  pathParams: z.record(z.union([z.string(), z.number()])).optional(),
  query: z.record(z.any()).optional(),
  body: z.any().optional()
};

const rootDir = path.resolve(process.cwd());
const endpointMapPath = path.join(rootDir, 'endpoints', 'endpoint-map.json');
const endpointMapCsvPath = path.join(rootDir, 'endpoints', 'endpoint-map.csv');
const endpointMeta = readEndpointMeta(rootDir);
const endpointOverrides = readEndpointOverrides(rootDir);
const responseValidationMode = (process.env.SPORTMONKS_VALIDATE_RESPONSE || 'off').toLowerCase();

function validateQuerySupport(tool: ToolDefinition, input: ToolHandlerInput) {
  if (!input.query) return;
  const meta = findEndpointMeta(endpointMeta, tool.method, tool.pathTemplate);
  const override = findEndpointOverride(endpointOverrides, tool.method, tool.pathTemplate);
  if (!meta && !override) return;
  const allowedKeys = new Set([...(meta?.queryKeys || [])]);
  for (const key of override?.allowQuery || []) {
    allowedKeys.add(key);
  }
  for (const key of Object.keys(input.query)) {
    if (!allowedKeys.has(key)) {
      throw new Error(`Query param "${key}" is not supported for ${tool.method} ${tool.pathTemplate}`);
    }
  }
  const supports = { ...(meta?.supports || {}), ...(override?.supports || {}) };
  const { include, select, filters, sortBy } = input.query as Record<string, unknown>;
  if (include !== undefined && supports.include === false) {
    throw new Error(`include is not supported for ${tool.method} ${tool.pathTemplate}`);
  }
  if (select !== undefined && supports.select === false) {
    throw new Error(`select is not supported for ${tool.method} ${tool.pathTemplate}`);
  }
  if (filters !== undefined && supports.filters === false) {
    throw new Error(`filters is not supported for ${tool.method} ${tool.pathTemplate}`);
  }
  if (sortBy !== undefined && supports.sortBy === false) {
    throw new Error(`sortBy is not supported for ${tool.method} ${tool.pathTemplate}`);
  }
}

function buildToolInputSchema(tool: ToolDefinition) {
  const pathParamsShape: Record<string, z.ZodTypeAny> = {};
  for (const param of tool.pathParams) {
    pathParamsShape[param] = z.union([z.string(), z.number()]);
  }
  const pathParamsSchema =
    tool.pathParams.length > 0 ? z.object(pathParamsShape).strict() : z.undefined().optional();
  const querySchema = z
    .object({
      include: z.string().optional(),
      select: z.string().optional(),
      filters: z.string().optional(),
      sortBy: z.string().optional(),
      cursor: z.string().optional()
    })
    .passthrough()
    .optional();
  return z.object({
    pathParams: pathParamsSchema,
    query: querySchema,
    body: z.any().optional()
  });
}

function validateResponseShape(result: unknown) {
  if (!result || typeof result !== 'object') return;
  const schema = z
    .object({
      data: z.union([z.array(z.any()), z.object({}).passthrough()]).optional(),
      pagination: z.object({}).passthrough().optional()
    })
    .passthrough();
  try {
    schema.parse(result);
  } catch (error) {
    if (responseValidationMode === 'strict') {
      throw error;
    }
    if (responseValidationMode === 'warn') {
      logger.warn('response.validation.failed', { error: String(error) });
    }
  }
}

function summarizeResult(result: unknown) {
  if (!result || typeof result !== 'object') return null;
  const maybe = result as { data?: unknown; pagination?: unknown };
  if (!Array.isArray(maybe.data)) return null;
  const items = maybe.data;
  const sampleIds = items
    .map((item: any) => item?.id)
    .filter((id: unknown) => id !== undefined && id !== null)
    .slice(0, 5);
  return {
    count: items.length,
    sampleIds
  };
}

function formatToolOutput(result: unknown) {
  const summary = summarizeResult(result);
  const body = JSON.stringify(result, null, 2);
  if (!summary) return body;
  return [
    `Summary: count=${summary.count}${summary.sampleIds.length ? `, sampleIds=${summary.sampleIds.join(',')}` : ''}`,
    '',
    body
  ].join('\n');
}

function formatToolOutputJson(result: unknown) {
  const summary = summarizeResult(result);
  return JSON.stringify(
    summary ? { summary, data: result } : { data: result },
    null,
    2
  );
}

function readFileIfExists(filePath: string) {
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf8');
}

function withRuntimeHandler(tool: ToolDefinition): ToolDefinition {
  return {
    ...tool,
    handler: async (input: ToolHandlerInput) => {
      const path = resolvePath(tool.pathTemplate, input.pathParams);
      const url = buildUrl(path);
      return await request({
        method: tool.method,
        url,
        query: input.query,
        body: input.body
      });
    }
  };
}

export async function startStdioServer() {
  const server = new McpServer({
    name: 'sportmonks-mcp-server',
    version: '0.1.0'
  });

  server.registerResource(
    'endpoint-map',
    'sportmonks://endpoint-map',
    { title: 'Sportmonks endpoint map (JSON)' },
    () => {
      const text = readFileIfExists(endpointMapPath) || '{}';
      return { contents: [{ uri: 'sportmonks://endpoint-map', text, mimeType: 'application/json' }] };
    }
  );

  server.registerResource(
    'endpoint-map-entry',
    { uriTemplate: 'sportmonks://endpoint/{toolName}' },
    { title: 'Endpoint map entry by tool name' },
    ({ params }) => {
      const text = readFileIfExists(endpointMapPath) || '{}';
      const toolName = String(params.toolName || '');
      let entry: unknown = null;
      try {
        const data = JSON.parse(text);
        const endpoints = (data.endpoints || []) as Array<any>;
        entry = endpoints.find(ep => ep.toolName === toolName) || null;
      } catch {
        entry = null;
      }
      return {
        contents: [
          {
            uri: `sportmonks://endpoint/${encodeURIComponent(toolName)}`,
            text: JSON.stringify(entry, null, 2),
            mimeType: 'application/json'
          }
        ]
      };
    }
  );

  server.registerResource(
    'tool-metadata',
    { uriTemplate: 'sportmonks://tool/{toolName}' },
    { title: 'Tool metadata by tool name' },
    ({ params }) => {
      const toolName = String(params.toolName || '');
      const tool = endpointTools.find(t => t.name === toolName) || null;
      const text = JSON.stringify(
        tool
          ? {
              name: tool.name,
              method: tool.method,
              pathTemplate: tool.pathTemplate,
              pathParams: tool.pathParams,
              folder: tool.folder
            }
          : null,
        null,
        2
      );
      return {
        contents: [
          {
            uri: `sportmonks://tool/${encodeURIComponent(toolName)}`,
            text,
            mimeType: 'application/json'
          }
        ]
      };
    }
  );

  server.registerPrompt(
    'sportmonks.list-tools-by-folder',
    {
      title: 'List tools under a folder',
      argsSchema: {
        folder: z.string().min(1),
        limit: z.number().int().min(1).max(50).optional()
      }
    },
    async ({ folder, limit }) => {
      const needle = folder.toLowerCase();
      const matches = endpointTools
        .filter(tool => tool.folder.toLowerCase().includes(needle))
        .slice(0, limit ?? 20)
        .map(tool => ({
          name: tool.name,
          method: tool.method,
          path: tool.pathTemplate,
          folder: tool.folder
        }));
      return {
        description: `Tools under folder: ${folder}`,
        messages: [
          {
            role: 'assistant',
            content: {
              type: 'text',
              text: matches.length ? JSON.stringify(matches, null, 2) : 'No matches found.'
            }
          }
        ]
      };
    }
  );

  server.registerResource(
    'endpoint-map-csv',
    'sportmonks://endpoint-map.csv',
    { title: 'Sportmonks endpoint map (CSV)' },
    () => {
      const text = readFileIfExists(endpointMapCsvPath) || '';
      return { contents: [{ uri: 'sportmonks://endpoint-map.csv', text, mimeType: 'text/csv' }] };
    }
  );

  server.registerResource(
    'config',
    'sportmonks://config',
    { title: 'Sportmonks MCP server config (non-secret)' },
    () => {
      const baseUrl = process.env.SPORTMONKS_BASE_URL || 'https://api.sportmonks.com';
      const version = process.env.SPORTMONKS_VERSION || 'v3';
      const sport = process.env.SPORTMONKS_SPORT || 'football';
      const authMode = process.env.SPORTMONKS_AUTH_MODE || 'header';
      const text = JSON.stringify({ baseUrl, version, sport, authMode }, null, 2);
      return { contents: [{ uri: 'sportmonks://config', text, mimeType: 'application/json' }] };
    }
  );

  server.registerPrompt(
    'sportmonks.endpoint-lookup',
    {
      title: 'Suggest endpoints by keyword',
      argsSchema: {
        keyword: z.string().min(1)
      }
    },
    async ({ keyword }) => {
      const text = readFileIfExists(endpointMapPath) || '{}';
      let matches: Array<{ name: string; method: string; path: string; folder: string }> = [];
      try {
        const data = JSON.parse(text);
        const endpoints = (data.endpoints || []) as Array<any>;
        const needle = keyword.toLowerCase();
        matches = endpoints
          .filter(ep => `${ep.name} ${ep.path} ${ep.folder}`.toLowerCase().includes(needle))
          .slice(0, 10)
          .map(ep => ({ name: ep.name, method: ep.method, path: ep.path, folder: ep.folder }));
      } catch {
        // ignore parse errors
      }
      return {
        description: `Matches for "${keyword}"`,
        messages: [
          {
            role: 'assistant',
            content: {
              type: 'text',
              text: matches.length ? JSON.stringify(matches, null, 2) : 'No matches found.'
            }
          }
        ]
      };
    }
  );

  server.registerResource(
    'endpoint-map-by-path',
    { uriTemplate: 'sportmonks://endpoint-by-path/{path*}' },
    { title: 'Endpoint map entry by HTTP path' },
    ({ params }) => {
      const text = readFileIfExists(endpointMapPath) || '{}';
      const pathParam = String(params['path*'] || params.path || '');
      const decoded = decodeURIComponent(pathParam);
      let entry: unknown = null;
      try {
        const data = JSON.parse(text);
        const endpoints = (data.endpoints || []) as Array<any>;
        entry =
          endpoints.find(ep => ep.path === decoded || ep.rawUrl === decoded) || null;
      } catch {
        entry = null;
      }
      return {
        contents: [
          {
            uri: `sportmonks://endpoint-by-path/${encodeURIComponent(pathParam)}`,
            text: JSON.stringify(entry, null, 2),
            mimeType: 'application/json'
          }
        ]
      };
    }
  );

  server.registerPrompt(
    'sportmonks.build-query',
    {
      title: 'Build query params for Sportmonks requests',
      argsSchema: {
        intent: z.string().min(1),
        endpoint: z.string().optional(),
        include: z.string().optional(),
        select: z.string().optional(),
        filters: z.string().optional(),
        sortBy: z.string().optional(),
        cursor: z.string().optional()
      }
    },
    async args => {
      const query = {
        include: args.include,
        select: args.select,
        filters: args.filters,
        sortBy: args.sortBy,
        cursor: args.cursor
      };
      let endpointHint: unknown = null;
      if (args.endpoint) {
        const text = readFileIfExists(endpointMapPath) || '{}';
        try {
          const data = JSON.parse(text);
          const endpoints = (data.endpoints || []) as Array<any>;
          endpointHint =
            endpoints.find(ep => ep.name === args.endpoint || ep.path === args.endpoint) || null;
        } catch {
          endpointHint = null;
        }
      }
      return {
        description: `Suggested query for: ${args.intent}`,
        messages: [
          {
            role: 'assistant',
            content: {
              type: 'text',
              text: JSON.stringify({ query, endpointHint }, null, 2)
            }
          }
        ]
      };
    }
  );

  server.registerPrompt(
    'sportmonks.suggest-endpoint',
    {
      title: 'Suggest endpoints for a goal',
      argsSchema: {
        goal: z.string().min(1),
        limit: z.number().int().min(1).max(20).optional()
      }
    },
    async ({ goal, limit }) => {
      const text = readFileIfExists(endpointMapPath) || '{}';
      let matches: Array<{ name: string; method: string; path: string; folder: string }> = [];
      try {
        const data = JSON.parse(text);
        const endpoints = (data.endpoints || []) as Array<any>;
        const needle = goal.toLowerCase();
        matches = endpoints
          .filter(ep => `${ep.name} ${ep.path} ${ep.folder}`.toLowerCase().includes(needle))
          .slice(0, limit ?? 10)
          .map(ep => ({ name: ep.name, method: ep.method, path: ep.path, folder: ep.folder }));
      } catch {
        matches = [];
      }
      return {
        description: `Endpoint suggestions for: ${goal}`,
        messages: [
          {
            role: 'assistant',
            content: {
              type: 'text',
              text: matches.length ? JSON.stringify(matches, null, 2) : 'No matches found.'
            }
          }
        ]
      };
    }
  );

  server.registerTool(
    'sportmonks.health-check',
    {
      description: 'Verify API key and base URL with a low-cost endpoint.',
      inputSchema: {
        query: z.record(z.any()).optional()
      }
    },
    async (input: ToolHandlerInput = {}) => {
      const baseUrl = process.env.SPORTMONKS_BASE_URL || 'https://api.sportmonks.com';
      const version = process.env.SPORTMONKS_VERSION || 'v3';
      const url = `${baseUrl}/${version}/core/continents`;
      const result = await request({
        method: 'GET',
        url,
        query: input.query
      });
      return {
        content: [
          { type: 'text', text: formatToolOutput(result) },
          { type: 'json', text: formatToolOutputJson(result) }
        ]
      };
    }
  );

  server.registerTool(
    'sportmonks.paginate',
    {
      description: 'Iterate through paginated endpoints and return a combined data list.',
      inputSchema: {
        toolName: z.string().min(1),
        pathParams: z.record(z.union([z.string(), z.number()])).optional(),
        query: z.record(z.any()).optional(),
        mode: z.enum(['cursor', 'page']).optional(),
        maxPages: z.number().int().min(1).max(50).optional(),
        pageSize: z.number().int().min(1).max(250).optional(),
        delayMs: z.number().int().min(0).max(5_000).optional()
      }
    },
    async input => {
      const toolName = String(input?.toolName);
      const tool = endpointTools.find(candidate => candidate.name === toolName);
      if (!tool) {
        throw new Error(`Unknown tool "${toolName}".`);
      }
      const runtimeTool = withRuntimeHandler(tool);
      validateQuerySupport(tool, input as ToolHandlerInput);
      const mode = input?.mode ?? 'cursor';
      const maxPages = typeof input?.maxPages === 'number' ? input.maxPages : 5;
      const pageSize = typeof input?.pageSize === 'number' ? input.pageSize : undefined;
      const delayMs = typeof input?.delayMs === 'number' ? input.delayMs : 0;

      let cursor: string | undefined = undefined;
      let page = 1;
      const items: unknown[] = [];
      let pagesFetched = 0;

      while (pagesFetched < maxPages) {
        const query = { ...(input?.query || {}) } as Record<string, unknown>;
        if (mode === 'cursor') {
          if (cursor) query.cursor = cursor;
        } else {
          query.page = page;
          if (pageSize !== undefined) query.per_page = pageSize;
        }

        const result = await runtimeTool.handler({
          pathParams: input?.pathParams,
          query
        });

        const data = (result as any)?.data;
        if (Array.isArray(data)) {
          items.push(...data);
        } else if (data) {
          items.push(data);
        }

        const pagination = (result as any)?.pagination || (result as any)?.meta?.pagination;
        const nextCursor =
          pagination?.next_cursor ??
          pagination?.nextCursor ??
          pagination?.next;
        const nextPage = pagination?.next_page ?? pagination?.nextPage;
        const totalPages = pagination?.total_pages ?? pagination?.totalPages;
        pagesFetched += 1;

        if (mode === 'cursor') {
          if (!nextCursor) break;
          cursor = String(nextCursor);
        } else {
          if (nextPage !== undefined) {
            page = Number(nextPage);
          } else if (totalPages !== undefined) {
            if (page >= Number(totalPages)) break;
            page += 1;
          } else {
            page += 1;
          }
        }

        if (delayMs > 0) {
          await new Promise(resolve => setTimeout(resolve, delayMs));
        }
      }

      const payload = {
        data: items,
        meta: {
          toolName,
          mode,
          pagesFetched,
          pageSize,
          cursor
        }
      };

      return {
        content: [
          { type: 'text', text: formatToolOutput(payload) },
          { type: 'json', text: formatToolOutputJson(payload) }
        ]
      };
    }
  );

  server.registerTool(
    'sportmonks.widget.build',
    {
      description: 'Generate a Sportmonks widget embed snippet.',
      inputSchema: {
        widgetType: z.string().min(1),
        widgetId: z.string().min(1),
        containerId: z.string().optional(),
        scriptUrl: z.string().url().optional(),
        config: z.record(z.any()).optional()
      }
    },
    async input => {
      const result = buildWidgetSnippet({
        widgetType: String(input?.widgetType),
        widgetId: String(input?.widgetId),
        containerId: input?.containerId ? String(input.containerId) : undefined,
        scriptUrl: input?.scriptUrl ? String(input.scriptUrl) : undefined,
        config: (input?.config as Record<string, unknown>) || undefined
      });
      return {
        content: [
          { type: 'text', text: result.snippet },
          { type: 'json', text: JSON.stringify(result, null, 2) }
        ]
      };
    }
  );

  server.registerTool(
    'sportmonks.widget.configure',
    {
      description: 'Build a widget configuration object.',
      inputSchema: {
        widgetType: z.string().min(1),
        widgetId: z.string().min(1),
        domainLock: z.string().optional(),
        language: z.string().optional(),
        theme: z.string().optional(),
        timezone: z.string().optional(),
        width: z.number().optional(),
        height: z.number().optional(),
        options: z.record(z.any()).optional()
      }
    },
    async input => {
      const config = buildWidgetConfig({
        widgetType: String(input?.widgetType),
        widgetId: String(input?.widgetId),
        domainLock: input?.domainLock ? String(input.domainLock) : undefined,
        language: input?.language ? String(input.language) : undefined,
        theme: input?.theme ? String(input.theme) : undefined,
        timezone: input?.timezone ? String(input.timezone) : undefined,
        width: typeof input?.width === 'number' ? input.width : undefined,
        height: typeof input?.height === 'number' ? input.height : undefined,
        options: (input?.options as Record<string, unknown>) || undefined
      });
      return {
        content: [
          { type: 'text', text: JSON.stringify(config, null, 2) },
          { type: 'json', text: JSON.stringify(config, null, 2) }
        ]
      };
    }
  );

  server.registerTool(
    'sportmonks.widget.flow',
    {
      description: 'Build widget config and embed snippet in one step.',
      inputSchema: {
        widgetType: z.string().min(1),
        widgetId: z.string().min(1),
        containerId: z.string().optional(),
        scriptUrl: z.string().url().optional(),
        domainLock: z.string().optional(),
        language: z.string().optional(),
        theme: z.string().optional(),
        timezone: z.string().optional(),
        width: z.number().optional(),
        height: z.number().optional(),
        options: z.record(z.any()).optional()
      }
    },
    async input => {
      const result = buildWidgetFlow({
        widgetType: String(input?.widgetType),
        widgetId: String(input?.widgetId),
        containerId: input?.containerId ? String(input.containerId) : undefined,
        scriptUrl: input?.scriptUrl ? String(input.scriptUrl) : undefined,
        domainLock: input?.domainLock ? String(input.domainLock) : undefined,
        language: input?.language ? String(input.language) : undefined,
        theme: input?.theme ? String(input.theme) : undefined,
        timezone: input?.timezone ? String(input.timezone) : undefined,
        width: typeof input?.width === 'number' ? input.width : undefined,
        height: typeof input?.height === 'number' ? input.height : undefined,
        options: (input?.options as Record<string, unknown>) || undefined
      });
      return {
        content: [
          { type: 'text', text: result.snippet },
          { type: 'json', text: JSON.stringify(result, null, 2) }
        ]
      };
    }
  );

  for (const tool of endpointTools.map(withRuntimeHandler)) {
    server.registerTool(
      tool.name,
      {
        description: `${tool.method} ${tool.pathTemplate}`,
        inputSchema
      },
      async (input: ToolHandlerInput = {}) => {
        const schema = buildToolInputSchema(tool);
        schema.parse(input);
        validateQuerySupport(tool, input);
        if (tool.pathParams.length > 0) {
          const missing = tool.pathParams.filter(param => input.pathParams?.[param] === undefined);
          if (missing.length > 0) {
            throw new Error(`Missing required path params: ${missing.join(', ')}`);
          }
        }
        const result = await tool.handler(input);
        validateResponseShape(result);
        return {
          content: [
            { type: 'text', text: formatToolOutput(result) },
            { type: 'json', text: formatToolOutputJson(result) }
          ]
        };
      }
    );
  }

  const transport = new StdioServerTransport();
  await server.connect(transport);
}
