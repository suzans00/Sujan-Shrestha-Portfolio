const byName = (files: Record<string, unknown>): Record<string, string> =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), url as string]));

export const projectImages = byName(import.meta.glob('../assets/projects/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }));
export const certificateImages = byName(import.meta.glob('../assets/certificates/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }));
