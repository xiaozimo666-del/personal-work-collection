const rawBase = import.meta.env.BASE_URL;
const normalizedBase = rawBase.endsWith("/") ? rawBase.slice(0, -1) : rawBase;

export function withBase(path: string) {
  if (!path.startsWith("/")) {
    return `${rawBase}${path}`;
  }

  return `${normalizedBase}${path}`;
}

export function homeAnchorPath(anchor?: string) {
  return `${rawBase}${anchor ? `#${anchor}` : ""}`;
}
