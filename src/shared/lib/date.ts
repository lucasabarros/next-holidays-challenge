import { format } from "date-fns";
export const formatBR = (iso: string) => format(new Date(iso), "dd/MM/yyyy");
