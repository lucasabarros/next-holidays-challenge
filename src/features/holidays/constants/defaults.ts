export const CURRENT_YEAR = 2025;

export const HOLIDAY_TYPES = ["national", "state", "municipal"] as const;

export const SORT_OPTIONS = [
  { id: "date-desc", value: "date-desc", label: "Data - mais recente" },
  { id: "date-asc", value: "date-asc", label: "Data - mais antigo" },
];

export const HOLIDAY_TYPE_LABELS: Record<string, string> = {
  national: "Nacional",
  state: "Estadual",
  municipal: "Municipal",
};
