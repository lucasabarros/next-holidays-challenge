import "server-only";
import { slugify } from "@shared/lib/slugify";

import type { Holiday } from "../types";

/**
 * Fetches holidays from BrasilAPI for a given year and normalizes them.
 * The `id` is now a Portuguese, URL-safe slug based on the holiday `name`.
 * Example: "Natal" -> "natal", "Dia da Consciência Negra" -> "dia-da-consciencia-negra".
 */
export async function getHolidays(year: number): Promise<Holiday[]> {
  const res = await fetch(`https://brasilapi.com.br/api/feriados/v1/${year}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch holidays: ${res.status}`);
  }
  const data: Array<{ date: string; name: string; type: string }> =
    await res.json();

  return data.map((item) => {
    const id = slugify(item.name); // <-- URL em português, sem acentos/cedilha, minúscula
    return {
      id,
      name: item.name,
      type: item.type,
      dateISO: item.date, // manter ISO (yyyy-mm-dd)
    } as Holiday;
  });
}
