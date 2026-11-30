import { useRef, useState } from 'react';
import { ChevronRight, Search, SearchX, X } from 'lucide-react';
import { usePagination } from '../hooks/usePagination';
import { useGsapStagger } from '../hooks/useGsapEntrance';
import { filterTransactions, formatCurrency } from '../utils/formatters';
import { CategoryIcon } from './CategoryIcon';
import Pagination from './Pagination';

const TABS = ['All', 'Revenue', 'Expenses'];

/**
 * Recent Transaction card on the Overview screen.
 * Supports tab filtering (All / Revenue / Expenses), live search filtering,
 * an empty state with reset, and GSAP-animated pagination.
 */
export default function RecentTransactions({
  transactions,
  globalSearchQuery,
  onClearGlobalSearch,
  onViewAllTransactions,
}) {
  const [activeTab, setActiveTab] = useState('All');
  const [localSearch, setLocalSearch] = useState('');
  const listRef = useRef(null);

  // Combine global header search and local card search cleanly
  const effectiveQuery = localSearch.trim() ? localSearch : globalSearchQuery;
  const filteredTransactions = filterTransactions(transactions, effectiveQuery, activeTab);

  // Pagination automatically resets to page 1 when effectiveQuery or activeTab changes
  const {
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
  } = usePagination(filteredTransactions, 5, [effectiveQuery, activeTab]);

  // Smooth GSAP stagger when page, tab, or search results update
  useGsapStagger(listRef, '.tx-row', [currentPage, activeTab, effectiveQuery], {
    y: 8,
    duration: 0.3,
    stagger: 0.04,
  });

  const handleClearSearch = () => {
    setLocalSearch('');
    if (globalSearchQuery) {
      onClearGlobalSearch();
    }
  };

  return (
    <section className="dash-card flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[19px] font-normal text-[#878787]">Recent Transaction</h2>
        <button
          type="button"
          onClick={onViewAllTransactions}
          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#878787] hover:text-[#299D91] transition-colors cursor-pointer"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex-1 flex flex-col justify-between">
        <div>
          {/* Filter Tabs */}
          <div className="flex items-center justify-between gap-2 border-b border-[#F3F3F3]">
            <div className="flex items-center gap-5">
              {TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-sm font-semibold transition-colors relative cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#299D91]'
                        : 'text-[#525256] hover:text-[#191919]'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#299D91] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inline Search Filter */}
          <div className="relative mt-3.5 mb-2">
            <Search className="w-3.5 h-3.5 text-[#9F9F9F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Filter by item, shop, category, or amount..."
              aria-label="Filter recent transactions"
              className="w-full h-9 pl-8 pr-8 rounded-md bg-[#F7F8FA] border border-[#ECEEF2] text-xs text-[#191919] placeholder:text-[#9F9F9F] focus:outline-none focus:bg-white focus:border-[#299D91] transition-colors"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => setLocalSearch('')}
                aria-label="Clear filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#878787] hover:text-[#191919] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Transaction List or Empty State */}
          <div ref={listRef} className="divide-y divide-[#F3F3F3] mt-1">
            {paginatedItems.length === 0 ? (
              <div className="py-12 px-4 text-center flex flex-col items-center justify-center">
                <div className="w-11 h-11 rounded-full bg-[#F4F5F7] flex items-center justify-center text-[#878787] mb-3">
                  <SearchX className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-[#191919]">No matching transactions</p>
                <p className="text-xs text-[#878787] mt-1 max-w-[230px]">
                  No entries matched &ldquo;{effectiveQuery}&rdquo; in {activeTab.toLowerCase()}.
                </p>
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="mt-3 px-3.5 py-1.5 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Clear search
                </button>
              </div>
            ) : (
              paginatedItems.map((tx) => (
                <div
                  key={tx.id}
                  className="tx-row py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAFBFB] -mx-2 px-2 rounded-md transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#F3F3F3] flex items-center justify-center shrink-0">
                      <CategoryIcon type={tx.iconType} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-[#191919] truncate">
                        {tx.item}
                      </p>
                      <p className="text-xs text-[#9F9F9F] truncate mt-0.5">{tx.shopName}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p
                      className={`text-[14px] font-bold tabular-nums ${
                        tx.type === 'Revenue' ? 'text-[#299D91]' : 'text-[#191919]'
                      }`}
                    >
                      {tx.type === 'Revenue' ? '+' : ''}
                      {formatCurrency(tx.amount)}
                    </p>
                    <p className="text-[11px] text-[#9F9F9F] mt-0.5 tabular-nums">{tx.date}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination Bar */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          startItem={startItem}
          endItem={endItem}
          onPageChange={goToPage}
          compact
        />
      </div>
    </section>
  );
}
