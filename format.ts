export function formatCount(n: number): string {
  return String(n);
}

export function formatPath(p: string): string {
  return p
    .split(/[\\/]+/)
    .filter(Boolean)
    .slice(-2)
    .join("/");
}

export function tag(name: string): string {
  return `[${name}]`;
}
