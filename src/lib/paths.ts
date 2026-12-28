const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** An address on this site. It also works if the host serves the site from a folder, as github.io does. */
export function sitePath(path: `/${string}`): string {
  return base + path;
}
