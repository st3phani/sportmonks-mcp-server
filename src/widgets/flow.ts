import { buildWidgetConfig, type WidgetConfigInput } from './config.js';
import { buildWidgetSnippet, type WidgetBuildInput } from './snippet.js';

export type WidgetFlowInput = WidgetConfigInput & {
  containerId?: string;
  scriptUrl?: string;
};

export function buildWidgetFlow(input: WidgetFlowInput) {
  const config = buildWidgetConfig(input);
  const snippet = buildWidgetSnippet({
    widgetType: input.widgetType,
    widgetId: input.widgetId,
    containerId: input.containerId,
    scriptUrl: input.scriptUrl,
    config
  } as WidgetBuildInput);

  return {
    config,
    snippet: snippet.snippet,
    containerId: snippet.containerId,
    scriptUrl: snippet.scriptUrl
  };
}
