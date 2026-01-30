export type WidgetConfigInput = {
  widgetType: string;
  widgetId: string;
  domainLock?: string;
  language?: string;
  theme?: string;
  timezone?: string;
  width?: number;
  height?: number;
  options?: Record<string, unknown>;
};

export function buildWidgetConfig(input: WidgetConfigInput) {
  if (!input.widgetType || !input.widgetId) {
    throw new Error('widgetType and widgetId are required.');
  }

  return {
    widgetType: input.widgetType,
    widgetId: input.widgetId,
    domainLock: input.domainLock,
    language: input.language,
    theme: input.theme,
    timezone: input.timezone,
    width: input.width,
    height: input.height,
    ...(input.options || {})
  };
}
