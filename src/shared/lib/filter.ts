export function filterWith<T>(
  items: T[],
  ...predicates: Array<(i: T) => boolean>
): T[] {
  if (!predicates.length) return items;
  return items.filter((it) => predicates.every((p) => p(it)));
}
