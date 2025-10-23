import type { Holiday } from "../types";

export interface HolidayQuery {
  q?: string; // ✅ campo usado na busca genérica
  name?: string;
  type?: "all" | string; // ✅ inclui opção "all"
  from?: Date | null;
  to?: Date | null;
}

export function matchesQuery(h: Holiday, q: HolidayQuery): boolean {
  // Busca genérica (campo "q")
  const queryText = q.q?.toLowerCase() ?? "";
  const okQuery =
    !queryText ||
    h.name.toLowerCase().includes(queryText) ||
    h.type.toLowerCase().includes(queryText);

  // Filtros específicos
  const okName = !q.name || h.name.toLowerCase().includes(q.name.toLowerCase());
  const okType = !q.type || q.type === "all" || h.type === q.type;

  // Filtros de data
  const d = new Date(h.dateISO).getTime();
  const okFrom = !q.from || d >= q.from.getTime();
  const okTo = !q.to || d <= q.to.getTime();

  return okQuery && okName && okType && okFrom && okTo;
}
