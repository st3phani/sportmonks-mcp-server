export function resolvePath(pathTemplate: string, params: Record<string, string | number> | undefined) {
  const version = String(params?.version ?? process.env.SPORTMONKS_VERSION ?? 'v3');
  const sport = String(params?.sport ?? process.env.SPORTMONKS_SPORT ?? 'football');

  let path = pathTemplate
    .replace(':version', version)
    .replace(':sport', sport);

  const missing = [] as string[];
  path = path.replace(/:([A-Za-z0-9_]+)/g, (_, key: string) => {
    const value = params?.[key];
    if (value === undefined || value === null || value === '') {
      missing.push(key);
      return `:${key}`;
    }
    return encodeURIComponent(String(value));
  });

  if (missing.length > 0) {
    throw new Error(`Missing required path params: ${missing.join(', ')}`);
  }

  return path;
}

export function buildUrl(path: string) {
  const baseUrl = process.env.SPORTMONKS_BASE_URL || 'https://api.sportmonks.com';
  return `${baseUrl}${path}`;
}
