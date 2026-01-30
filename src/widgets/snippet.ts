export type WidgetBuildInput = {
  widgetType: 'livescore' | 'league' | 'team' | string;
  widgetId: string;
  containerId?: string;
  scriptUrl?: string;
  config?: Record<string, unknown>;
};

export type WidgetBuildOutput = {
  snippet: string;
  containerId: string;
  scriptUrl: string;
};

const DEFAULT_CONTAINER_ID = 'sportmonks-widget';

export function buildWidgetSnippet(input: WidgetBuildInput): WidgetBuildOutput {
  const containerId = input.containerId || DEFAULT_CONTAINER_ID;
  const scriptUrl = input.scriptUrl || process.env.SPORTMONKS_WIDGET_SCRIPT_URL || '';

  if (!scriptUrl) {
    throw new Error('Missing widget script URL. Set SPORTMONKS_WIDGET_SCRIPT_URL or pass scriptUrl.');
  }

  const config = {
    widgetType: input.widgetType,
    widgetId: input.widgetId,
    containerId,
    ...(input.config || {})
  };

  const snippet = [
    `<div id="${containerId}"></div>`,
    `<script src="${scriptUrl}"></script>`,
    '<script>',
    `  window.SportmonksWidget = window.SportmonksWidget || [];`,
    `  window.SportmonksWidget.push(${JSON.stringify(config)});`,
    '</script>'
  ].join('\n');

  return { snippet, containerId, scriptUrl };
}
