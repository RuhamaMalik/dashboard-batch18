import { useEffect, useMemo, useState } from 'react';

/**
 * Reusable pagination hook that computes sliced page items, total pages,
 * and automatically resets currentPage to 1 whenever resetDependencies change
 * (e.g., search query or active filter tab changes).
 */
export function usePagination(items, pageSize = 5, resetDependencies = []) {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset pagination back to page 1 when search query or filter changes
  useEffect(() => {
    setCurrentPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, resetDependencies);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const startIndex = (safePage - 1) * pageSize;
    return items.slice(startIndex, startIndex + pageSize);
  }, [items, safePage, pageSize]);

  const startItem = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalItems);

  const goToPage = (page) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
  };

  return {
    currentPage: safePage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
    nextPage: () => goToPage(safePage + 1),
    prevPage: () => goToPage(safePage - 1),
  };
}
