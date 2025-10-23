import { getHolidays } from "@/features/holidays";

import { HolidaysTable } from "./HolidaysTable";
import { CURRENT_YEAR } from "../constants/defaults";

export async function HolidaysRoute() {
  const holidays = await getHolidays(CURRENT_YEAR);
  return <HolidaysTable data={holidays} />;
}
