export interface HolidayDTO {
  date: string;
  name: string;
  type: string;
}

export interface Holiday {
  id: string;
  name: string;
  dateISO: string;
  type: string;
}
export type HolidayType = Holiday["type"];
