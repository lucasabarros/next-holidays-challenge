"use client";
import { useState, useMemo } from "react";

type Props = {
  typeValue: string;
  onType: (v: string) => void;
  onDateRange: (from: Date | null, to: Date | null) => void;
};

const TYPE_LABELS: Record<string, string> = {
  all: "Todos",
  national: "Nacional",
  state: "Estadual",
  municipal: "Municipal",
};

export function FilterPills({ typeValue, onType, onDateRange }: Props) {
  const [openDate, setOpenDate] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const currentTypeLabel = useMemo(
    () => TYPE_LABELS[typeValue] ?? "Tipo",
    [typeValue]
  );

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <button className="rounded-full border border-gray-300 bg-white px-5 py-2 text-sm text-gray-700 shadow-sm hover:bg-gray-50">
          {currentTypeLabel}
        </button>
        <select
          aria-label="Tipo"
          className="absolute left-0 top-0 h-full w-full cursor-pointer opacity-0"
          value={typeValue}
          onChange={(e) => onType(e.target.value)}>
          <option value="all">Todos</option>
          <option value="national">Nacional</option>
          <option value="state">Estadual</option>
          <option value="municipal">Municipal</option>
        </select>
      </div>

      <div className="relative">
        <button
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2 text-sm text-gray-700 shadow-sm hover:bg-gray-50"
          onClick={() => setOpenDate(!openDate)}>
          Data do Feriado <span>▾</span>
        </button>
        {openDate && (
          <div className="absolute z-10 mt-2 w-72 rounded-xl border bg-white p-4 shadow-lg">
            <label className="block text-xs text-gray-500">De</label>
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="mb-2 w-full rounded border px-2 py-1 text-sm"
            />
            <label className="block text-xs text-gray-500">Até</label>
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="mb-4 w-full rounded border px-2 py-1 text-sm"
            />
            <div className="flex items-center justify-between">
              <button
                className="rounded border px-3 py-1 text-sm"
                onClick={() => {
                  setFrom("");
                  setTo("");
                  onDateRange(null, null);
                  setOpenDate(false);
                }}>
                Limpar
              </button>
              <button
                className="rounded border px-3 py-1 text-sm"
                onClick={() => {
                  const fromDate = from ? new Date(from) : null;
                  const toDate = to ? new Date(to) : null;
                  onDateRange(fromDate, toDate);
                  setOpenDate(false);
                }}>
                Aplicar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
