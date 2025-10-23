"use client";
import cn from "classnames";
import { ReactNode } from "react";

export type Accessor<T, V = any> = (row: T, index: number) => V;

export type Column<T, V = any> = {
  id: string;
  header: string | ReactNode;
  cell?: (row: T, index: number) => ReactNode;
  accessor?: Accessor<T, V>;
  formatter?: (value: V, row: T, index: number) => ReactNode;
  className?: string;
  headerClassName?: string;
  width?: string;
  align?: "left" | "center" | "right";
};

export type TableProps<T> = {
  data: T[];
  columns: Array<Column<T>>;
  keyExtractor?: (row: T, index: number) => string | number;
  ariaLabel?: string;
  emptyState?: ReactNode;
  className?: string;
  rowProps?: (
    row: T,
    index: number
  ) => React.HTMLAttributes<HTMLTableRowElement>;
  onRowClick?: (row: T, index: number) => void;
};

export function Table<T>({
  data,
  columns,
  keyExtractor,
  ariaLabel,
  emptyState = null,
  className,
  rowProps,
  onRowClick,
}: TableProps<T>) {
  if (!data?.length) {
    return (
      <div role="status" aria-live="polite">
        {emptyState}
      </div>
    );
  }

  const getAlign = (col: Column<T>) =>
    col.align === "center"
      ? "text-center"
      : col.align === "right"
      ? "text-right"
      : "text-left";

  return (
    <div
      className={cn("w-full overflow-x-auto", className)}
      aria-label={ariaLabel}>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="text-xs uppercase tracking-wide text-gray-500">
            {columns.map((col) => (
              <th
                key={col.id}
                scope="col"
                className={cn(
                  "py-2 px-3 font-medium",
                  getAlign(col),
                  col.headerClassName
                )}
                style={{ width: col.width }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => {
            const rp = rowProps?.(row, i) ?? {};
            return (
              <tr
                key={String(keyExtractor ? keyExtractor(row, i) : i)}
                className={cn("border-b last:border-0", rp.className)}
                onClick={onRowClick ? () => onRowClick(row, i) : undefined}
                {...rp}>
                {columns.map((col) => {
                  const content = col.cell
                    ? col.cell(row, i)
                    : col.formatter && col.accessor
                    ? col.formatter(col.accessor(row, i), row, i)
                    : col.accessor
                    ? (col.accessor(row, i) as any)
                    : null;

                  return (
                    <td
                      key={col.id}
                      className={cn(
                        "py-3 px-3 align-middle",
                        getAlign(col),
                        col.className
                      )}>
                      {content}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Helper genérico para criar uma coluna com accessor/formatter/cell */
export function createColumn<T, V = any>(
  opts: Omit<Column<T, V>, "id" | "header"> & {
    id: string;
    header: string | ReactNode;
  }
): Column<T, V> {
  return opts;
}

/** Atalho para coluna textual simples */
export function textColumn<T, V = any>(
  id: string,
  header: string | ReactNode,
  accessor: Accessor<T, V>,
  options?: Partial<Column<T, V>>
): Column<T, V> {
  return {
    id,
    header,
    accessor,
    formatter: (v) => v as any,
    ...options,
  };
}
