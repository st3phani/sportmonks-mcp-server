export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ToolDefinition {
  name: string;
  method: HttpMethod;
  pathTemplate: string;
  pathParams: string[];
  folder: string;
  rawUrl: string;
  handler: ToolHandler;
}

export type ToolHandlerInput = {
  pathParams?: Record<string, string | number>;
  query?: Record<string, unknown>;
  body?: unknown;
};

export type ToolHandler = (input: ToolHandlerInput) => Promise<unknown>;
