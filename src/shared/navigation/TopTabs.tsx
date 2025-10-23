"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { href: string; label: string };

const TABS: Tab[] = [
  { href: "/tela-a", label: "Tela A" },
  { href: "/tela-b", label: "Tela B" },
  { href: "/tela-c", label: "Tela C" },
  { href: "/feriados", label: "Feriados" },
];

export function TopTabs() {
  const pathname = usePathname();

  const activeHref = pathname.startsWith("/tela-a")
    ? "/tela-a"
    : pathname.startsWith("/tela-b")
    ? "/tela-b"
    : pathname.startsWith("/tela-c")
    ? "/tela-c"
    : pathname.startsWith("/feriados")
    ? "/feriados"
    : "";

  return (
    <nav
      role="tablist"
      aria-label="Seções"
      className="mt-3 flex items-center gap-8 border-b border-gray-200">
      {TABS.map((tab, index) => {
        const isActive = tab.href === activeHref;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            role="tab"
            aria-selected={isActive}
            aria-current={isActive ? "page" : undefined}
            className={[
              "relative -mb-px rounded-md px-4 py-4 text-sm font-semibold transition-all",
              index === 0 ? "ml-8" : "",
              isActive ? "text-gray-900" : "text-gray-400 hover:text-gray-600",
            ].join(" ")}>
            {tab.label}
            {isActive && (
              <span className="absolute left-0 right-0 -bottom-[1px] h-[3px] rounded-t-full bg-blue-700" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
