/**
 * Join class names, dropping any falsy values. A tiny, dependency-free
 * stand-in for `clsx` — sufficient for the conditional class composition used
 * across the site, and keeps the dependency surface minimal.
 */
export type ClassValue = string | number | false | null | undefined;

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
