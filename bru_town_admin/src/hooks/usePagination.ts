import { useState, useMemo } from "react";

export function usePagination<T>(data: T[], pageSize = 20) {
  const [page, setPage] = useState(1);

  const total = data.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);

  const paginatedData = useMemo(
    () => data.slice((safePage - 1) * pageSize, safePage * pageSize),
    [data, safePage, pageSize]
  );

  function goTo(p: number) {
    setPage(Math.max(1, Math.min(p, totalPages)));
  }

  return { page: safePage, setPage: goTo, totalPages, paginatedData, pageSize, total };
}
