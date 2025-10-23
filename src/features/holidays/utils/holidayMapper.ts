import type { Holiday, HolidayDTO } from "../types";
export function mapHolidayDTO(dto: HolidayDTO): Holiday {
  return {
    id: `${dto.name}-${dto.date}`,
    name: dto.name,
    dateISO: dto.date,
    type: dto.type,
  };
}
export function mapHolidayListDTO(list: HolidayDTO[]): Holiday[] {
  return list.map(mapHolidayDTO);
}
