/**
 * Path prefix the site is served under. Empty locally; '/solutions-orbital'
 * on GitHub Pages. next/link adds it automatically, but plain <img> tags and
 * unoptimized next/image sources need it added by hand via withBase().
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const withBase = (path: string) => (path.startsWith('/') ? basePath + path : path);
