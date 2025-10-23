"use client";

import Link from "next/link";
import { useMemo } from "react";

import { formatBR } from "@shared/lib/date";
import { slugify } from "@shared/lib/slugify";
import { Badge } from "@shared/ui/Badge";
import { RightChevronCell, Wrap } from "@shared/ui/cells";
import { FilterPills } from "@shared/ui/FilterPills";
import { SearchBar } from "@shared/ui/SearchBar";
import { SortSelect, type SortOption } from "@shared/ui/SortSelect";
import { Table, createColumn } from "@shared/ui/Table";

import { SORT_OPTIONS, HOLIDAY_TYPE_LABELS } from "../constants/defaults";
import { HOLIDAY_MESSAGES } from "../constants/messages";
import { HOLIDAY_TITLES } from "../constants/titles";
import { useHolidaysControls } from "../hooks/useHolidaysControls";
import type { Holiday } from "../types";

const InlineLink = ({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <Link href={href} className={className ?? "hover:underline"}>
    {children}
  </Link>
);

export function HolidaysTable({ data }: { data: Holiday[] }) {
  const { state, setQuery, setSort, items } = useHolidaysControls(data);

  const COL = {
    name: "w-[20%]",
    date: "w-[20%]",
    type: "w-[20%]",
    chev: "w-6",
  };

  const sortOptions: SortOption[] = SORT_OPTIONS;
  const sortValue = state.sortDirection === "desc" ? "date-desc" : "date-asc";

  const columns = useMemo(() => {
    return [
      createColumn<Holiday>({
        id: "name",
        header: HOLIDAY_TITLES.nameLabel,
        headerClassName: `${COL.name} text-left py-4`,
        className: `${COL.name} text-left py-6`,
        accessor: (h) => h.name,
        formatter: (name, h) => (
          <InlineLink href={`/feriados/${slugify(h.name)}`}>{name}</InlineLink>
        ),
      }),
      createColumn<Holiday>({
        id: "date",
        header: HOLIDAY_TITLES.dateLabel,
        headerClassName: `${COL.date} text-left py-4`,
        className: `${COL.date} text-left py-6`,
        accessor: (h) => h.dateISO,
        formatter: (iso) => <Wrap>{formatBR(String(iso))}</Wrap>,
      }),
      createColumn<Holiday>({
        id: "type",
        header: HOLIDAY_TITLES.typeLabel,
        headerClassName: `${COL.type} text-left py-4`,
        className: `${COL.type} text-left py-6`,
        accessor: (h) => h.type,
        formatter: (t) => {
          const v = String(t).toLowerCase();
          const variant =
            v === "national"
              ? "national"
              : v === "state"
              ? "state"
              : v === "municipal"
              ? "municipal"
              : "neutral";

          return (
            <Badge variant={variant as any}>
              {HOLIDAY_TYPE_LABELS[v] ?? t}
            </Badge>
          );
        },
      }),
      createColumn<Holiday>({
        id: "chev",
        header: <span className="sr-only">Abrir</span>,
        headerClassName: `${COL.chev} text-right py-4`,
        className: `${COL.chev} text-right py-6`,
        cell: () => <RightChevronCell />,
      }),
    ];
  }, [COL.chev, COL.date, COL.name, COL.type]);

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between py-2">
        <div className="flex-1 md:mr-8">
          <SearchBar
            onSearch={(q: string) => setQuery({ ...(state.query as any), q })}
          />
        </div>

        <div className="flex items-center gap-6 w-[500px] px-10">
          <div className="text-[11px] tracking-widest uppercase text-gray-500 mr-4">
            {items.length} registros
          </div>
          <div>
            <SortSelect
              label={HOLIDAY_TITLES.sortLabel}
              options={sortOptions}
              value={sortValue}
              onChange={(opt: string) => {
                const dir = opt.endsWith("desc") ? "desc" : "asc";
                setSort(
                  (h: Holiday) => new Date(h.dateISO).getTime(),
                  dir as any
                );
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <FilterPills
          typeValue={(state.query as any).type ?? "all"}
          onType={(v: string) => setQuery({ ...(state.query as any), type: v })}
          onDateRange={(from: Date | null, to: Date | null) =>
            setQuery({ ...(state.query as any), from, to })
          }
        />
      </div>

      <div>
        <Table
          data={items}
          columns={columns}
          ariaLabel={HOLIDAY_TITLES.screen}
          keyExtractor={(h) => h.id}
          className="table-fixed"
          emptyState={
            <div className="text-sm text-gray-500">
              {HOLIDAY_MESSAGES.empty}
            </div>
          }
        />
      </div>
    </section>
  );
}
