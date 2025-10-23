"use client";
import { usePathname } from "next/navigation";

export function PageHeader() {
  const pathname = usePathname();
  let title = "";

  if (pathname.startsWith("/feriados")) title = "MEUS FERIADOS";
  else if (pathname.startsWith("/tela-a")) title = "TELA A";
  else if (pathname.startsWith("/tela-b")) title = "TELA B";
  else if (pathname.startsWith("/tela-c")) title = "TELA C";

  return (
    <header className="mb-6">
      <h1 className="text-xs font-medium tracking-wide text-gray-500">
        {title}
      </h1>
    </header>
  );
}
