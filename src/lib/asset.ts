/**
 * GitHub Pages serves this project site from /rt-auto-solutions.
 * Next.js adds that prefix to scripts and styles automatically, but not to
 * unoptimized next/image sources or metadata icons, so we add it ourselves.
 */
export const BASE_PATH = process.env.NODE_ENV === "production" ? "/rt-auto-solutions" : "";

export function asset(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
