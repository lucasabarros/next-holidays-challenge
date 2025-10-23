export type SortDirection = "asc" | "desc";
export function createSorter<T, K>(
  selector: (item: T) => K,
  cmp?: (a: K, b: K) => number
) {
  return (data: T[], dir: SortDirection = "asc") => {
    const compare = cmp ?? defaultCompare;
    const factor = dir === "asc" ? 1 : -1;
    return [...data].sort((a, b) => factor * compare(selector(a), selector(b)));
  };
}
function defaultCompare(a: unknown, b: unknown) {
  if (a === b) return 0;
  return (a as any) < (b as any) ? -1 : 1;
}
