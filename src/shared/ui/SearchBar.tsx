"use client";
import cn from "classnames";
import { useState, KeyboardEvent } from "react";

export function SearchBar({
  onSearch,
  className,
}: {
  onSearch: (q: string) => void;
  className?: string;
}) {
  const [value, setValue] = useState("");

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") onSearch(value);
  }

  return (
    <div className={cn("relative", className)}>
      <input
        placeholder="Busque por nome"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full border-0 border-b border-gray-200 bg-transparent py-3 pr-12 text-sm outline-none focus:border-gray-400"
      />
      <button
        aria-label="Buscar"
        className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full p-2 text-white"
        style={{ backgroundColor: "#0E1F8A" }}
        onClick={() => onSearch(value)}>
        🔎
      </button>
    </div>
  );
}
