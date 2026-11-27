// Prefix internal links with the deploy base path (e.g. /liveflolife-site on GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const u = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;
export const media = (path: string) => u(`/media/${path}`);
