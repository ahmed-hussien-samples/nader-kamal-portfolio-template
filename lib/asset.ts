export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Prefix a file in /public for hosting under a sub-path (e.g. a GitHub Pages project site). */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
