import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Clean pagination bar displaying the current item range,
 * Previous/Next controls, and numbered page buttons.
 */
export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  startItem,
  endItem,
  onPageChange,
  compact = false,
}) {
  if (totalItems === 0) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F0F0F2] ${
        compact ? 'text-xs' : 'text-xs sm:text-sm'
      }`}
    >
      <p className="text-[#878787] tabular-nums whitespace-nowrap">
        Showing <span className="font-semibold text-[#191919]">{startItem}</span>–
        <span className="font-semibold text-[#191919]">{endItem}</span> of{' '}
        <span className="font-semibold text-[#191919]">{totalItems}</span>
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#E8E8EC] text-[#525256] font-medium hover:bg-[#F4F5F7] hover:text-[#191919] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <div className="flex items-center gap-1">
          {pages.map((page) => {
            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-w-[30px] h-[30px] px-2 rounded-md font-semibold tabular-nums transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#299D91] text-white shadow-xs'
                    : 'text-[#525256] hover:bg-[#F4F5F7] hover:text-[#191919]'
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#E8E8EC] text-[#525256] font-medium hover:bg-[#F4F5F7] hover:text-[#191919] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
