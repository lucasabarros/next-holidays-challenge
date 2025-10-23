"use client";
import { useTableControls } from "@shared/hooks/useTableControls";

import type { Holiday } from "../types";
import { matchesQuery, type HolidayQuery } from "../utils/holidayPredicates";

const sortByDate = (h: Holiday) => new Date(h.dateISO).getTime();

export function useHolidaysControls(data: Holiday[]) {
  return useTableControls<Holiday, HolidayQuery>(data, {
    initialQuery: { q: "", type: "all" },
    initialSortSelector: sortByDate,
    initialSortDirection: "desc",
    buildPredicates: (q) => [
      (h) =>
        q.type === "all" ||
        h.type.toLowerCase().includes(String(q.type).toLowerCase()),
    ],
    matchesQuery,
  });
}
