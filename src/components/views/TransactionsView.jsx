import { useRef, useState } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import { useGsapStagger } from '../../hooks/useGsapEntrance';
import { usePagination } from '../../hooks/usePagination';
import { filterTransactions, formatCurrency } from '../../utils/formatters';
import { CategoryIcon } from '../CategoryIcon';
import Pagination from '../Pagination';

const TABS = ['All', 'Revenue', 'Expenses'];

/**
 * Full Transactions table view matching Figma frame 107.
 * Includes segmented tabs, live search filter, empty state, and pagination.
 */
export default function TransactionsView({
  transactions,
  globalSearchQuery,
  onClearGlobalSearch,
}) {
  const [activeTab, setActiveTab] = useState('All');
  const [localSearch, setLocalSearch] = useState('');
  const tableRef = useRef(null);

  const effectiveQuery = localSearch.trim() ? localSearch : globalSearchQuery;
  const filtered = filterTransactions(transactions, effectiveQuery, activeTab);

  const {
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
  } = usePagination(filtered, 7, [effectiveQuery, activeTab]);

  useGsapStagger(tableRef, '.tx-table-row', [currentPage, activeTab, effectiveQuery], {
    y: 8,
    duration: 0.3,
    stagger: 0.035,
  });

  const handleReset = () => {
    setLocalSearch('');
    setActiveTab('All');
    if (globalSearchQuery) onClearGlobalSearch();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-normal text-[#878787]">Recent Transaction</h2>
      </div>

      {/* Tabs + Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-6 border-b border-transparent">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pb-2 text-sm font-semibold relative transition-colors cursor-pointer ${
                  isActive ? 'text-[#299D91]' : 'text-[#525256] hover:text-[#191919]'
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

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#9F9F9F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter by item, shop, ID, status..."
            aria-label="Filter transactions table"
            className="w-full h-10 pl-9 pr-8 rounded-lg bg-white border border-[#EAECEF] text-sm text-[#191919] placeholder:text-[#9F9F9F] focus:outline-none focus:border-[#299D91]"
          />
          {localSearch && (
            <button
              type="button"
              onClick={() => setLocalSearch('')}
              aria-label="Clear table filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#878787] hover:text-[#191919] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-lg p-6 shadow-[0_20px_25px_rgba(76,103,100,0.06)]">
        {paginatedItems.length === 0 ? (
          <div className="py-14 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#F4F5F7] flex items-center justify-center text-[#878787] mb-3">
              <SearchX className="w-6 h-6" />
            </div>
            <p className="text-base font-semibold text-[#191919]">No transactions found</p>
            <p className="text-sm text-[#878787] mt-1">
              No records match your current search or filter criteria.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 px-4 py-2 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table ref={tableRef} className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#F0F0F2] text-xs font-bold text-[#191919]">
                    <th className="py-3 pr-4">Items</th>
                    <th className="py-3 px-4">Shop Name</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Payment Method</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 pl-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F7] text-sm">
                  {paginatedItems.map((tx) => (
                    <tr
                      key={tx.id}
                      className="tx-table-row hover:bg-[#FAFBFB] transition-colors"
                    >
                      <td className="py-4 pr-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-md bg-[#F3F3F3] flex items-center justify-center shrink-0">
                            <CategoryIcon type={tx.iconType} className="w-4 h-4 text-[#525256]" />
                          </div>
                          <div>
                            <p className="font-bold text-[#191919]">{tx.item}</p>
                            <p className="text-[11px] text-[#9F9F9F]">{tx.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[#666666] whitespace-nowrap">{tx.shopName}</td>
                      <td className="py-4 px-4 text-[#666666] tabular-nums whitespace-nowrap">
                        {tx.date}
                      </td>
                      <td className="py-4 px-4 text-[#666666] whitespace-nowrap">
                        {tx.paymentMethod}
                      </td>
                      <td className="py-4 px-4 text-[#525256] whitespace-nowrap">{tx.status}</td>
                      <td
                        className={`py-4 pl-4 text-right font-bold tabular-nums whitespace-nowrap ${
                          tx.type === 'Revenue' ? 'text-[#299D91]' : 'text-[#191919]'
                        }`}
                      >
                        {tx.type === 'Revenue' ? '+' : ''}
                        {formatCurrency(tx.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              startItem={startItem}
              endItem={endItem}
              onPageChange={goToPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
