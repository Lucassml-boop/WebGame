const frameNumber = (path: string): number => {
  const match = path.match(/_(\d+)\.png$/);
  return match ? Number(match[1]) : 0;
};

export const sortedAssetUrls = (modules: Record<string, string>): string[] =>
  Object.entries(modules)
    .sort(([a], [b]) => frameNumber(a) - frameNumber(b) || a.localeCompare(b))
    .map(([, url]) => url);
