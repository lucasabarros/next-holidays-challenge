"use client";
import cn from "classnames";

export type SortOption = {
  /** Unique id for this option (e.g. 'date_desc') */
  id: string;
  /** Human label to show in the UI */
  label: string;
};

export function SortSelect({
  label = "ORDENAR POR",
  options,
  value,
  onChange,
  className,
}: {
  label?: string;
  options: SortOption[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "inline-flex items-center gap-2 text-xs tracking-wider text-gray-700",
        className
      )}>
      <span>{label}:</span>
      <span className="relative">
        <select
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-semibold text-gray-800 pr-6">
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-500">
          ▾
        </span>
      </span>
    </label>
  );
}
