// Prefix files in /public with the deploy base path (e.g. /portfoliov1 on GitHub Pages).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${basePath}${path}`;
