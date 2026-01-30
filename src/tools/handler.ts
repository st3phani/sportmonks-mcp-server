import { request } from '../http/client.js';
import { buildUrl, resolvePath } from '../http/path.js';
import type { ToolHandler } from './types.js';

export type HandlerConfig = {
  method: string;
  pathTemplate: string;
};

export function createRequestHandler(config: HandlerConfig): ToolHandler {
  return async input => {
    const path = resolvePath(config.pathTemplate, input.pathParams);
    const url = buildUrl(path);
    return await request({
      method: config.method,
      url,
      query: input.query,
      body: input.body
    });
  };
}
