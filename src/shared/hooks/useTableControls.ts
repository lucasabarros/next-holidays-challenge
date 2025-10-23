"use client";
import { useMemo, useReducer } from "react";

import { filterWith } from "../lib/filter";
import { createSorter } from "../lib/sort";
import type { SortDirection } from "../types";

type QueryState<T, Q> = {
  query: Q;
  sortSelector: (row: T) => any;
  sortDirection: SortDirection;
  predicates: Array<(row: T) => boolean>;
};

type Action<T, Q> =
  | { type: "set-query"; payload: Q }
  | {
      type: "set-sort";
      payload: { selector: (row: T) => any; direction: SortDirection };
    }
  | { type: "set-predicates"; payload: Array<(row: T) => boolean> };

function reducer<T, Q>(
  state: QueryState<T, Q>,
  action: Action<T, Q>
): QueryState<T, Q> {
  switch (action.type) {
    case "set-query":
      return { ...state, query: action.payload };
    case "set-sort":
      return {
        ...state,
        sortSelector: action.payload.selector,
        sortDirection: action.payload.direction,
      };
    case "set-predicates":
      return { ...state, predicates: action.payload };
    default:
      return state;
  }
}

export function useTableControls<T, Q>(
  data: T[],
  {
    initialQuery,
    initialSortSelector,
    initialSortDirection = "desc",
    buildPredicates,
    matchesQuery,
  }: {
    initialQuery: Q;
    initialSortSelector: (row: T) => any;
    initialSortDirection?: SortDirection;
    buildPredicates: (query: Q) => Array<(row: T) => boolean>;
    matchesQuery?: (row: T, query: Q) => boolean;
  }
) {
  const [state, dispatch] = useReducer(reducer<T, Q>, {
    query: initialQuery,
    sortSelector: initialSortSelector,
    sortDirection: initialSortDirection,
    predicates: buildPredicates(initialQuery),
  } as QueryState<T, Q>);

  const setQuery = (q: Q) => {
    dispatch({ type: "set-query", payload: q });
    dispatch({ type: "set-predicates", payload: buildPredicates(q) });
  };

  const setSort = (selector: (row: T) => any, direction: SortDirection) => {
    dispatch({ type: "set-sort", payload: { selector, direction } });
  };

  const sorter = useMemo(
    () => createSorter<T, any>(state.sortSelector),
    [state.sortSelector]
  );

  const filtered = useMemo(() => {
    const byPredicates = filterWith<T>(data, ...state.predicates);
    if (matchesQuery) {
      return byPredicates.filter((r) => matchesQuery(r, state.query));
    }
    return byPredicates;
  }, [data, state.predicates, state.query, matchesQuery]);

  const items = useMemo(
    () => sorter(filtered, state.sortDirection),
    [filtered, sorter, state.sortDirection]
  );

  return { state, setQuery, setSort, items };
}
