import { ReactNode } from "react";

export function RightChevronCell() {
  return <span className="text-gray-400 text-lg leading-none">›</span>;
}

export function Wrap({ children }: { children: ReactNode }) {
  return <span className="whitespace-nowrap">{children}</span>;
}
