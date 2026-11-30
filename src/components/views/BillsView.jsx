import { useRef } from 'react';
import { SearchX } from 'lucide-react';
import { useGsapStagger } from '../../hooks/useGsapEntrance';
import { usePagination } from '../../hooks/usePagination';
import { filterBills } from '../../utils/formatters';
import { BrandLogo } from '../CategoryIcon';
import Pagination from '../Pagination';

/**
 * Upcoming Bills full table view matching Figma frame 108.
 */
export default function BillsView({ bills, searchQuery, onClearSearch }) {
  const tableRef = useRef(null);
  const filtered = filterBills(bills, searchQuery);

  const {
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
  } = usePagination(filtered, 4, [searchQuery]);

  useGsapStagger(tableRef, '.bill-row', [currentPage, searchQuery], {
    y: 10,
    duration: 0.35,
    stagger: 0.05,
  });

  return (
    <div className="space-y-4">
      <h2 className="text-[20px] font-normal text-[#878787]">Upcoming Bills</h2>

      <div className="bg-white rounded-lg p-6 shadow-[0_20px_25px_rgba(76,103,100,0.06)]">
        {paginatedItems.length === 0 ? (
          <div className="py-14 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#F4F5F7] flex items-center justify-center text-[#878787] mb-3">
              <SearchX className="w-6 h-6" />
            </div>
            <p className="text-base font-semibold text-[#191919]">No matching bills</p>
            <p className="text-sm text-[#878787] mt-1">
              No scheduled bills matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-4 px-4 py-2 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table ref={tableRef} className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#F0F0F2] text-xs font-bold text-[#191919]">
                    <th className="py-3 pr-4">Due Date</th>
                    <th className="py-3 px-4">Logo</th>
                    <th className="py-3 px-4">Item Description</th>
                    <th className="py-3 px-4">Last Charge</th>
                    <th className="py-3 pl-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F3F5]">
                  {paginatedItems.map((bill) => (
                    <tr key={bill.id} className="bill-row hover:bg-[#FAFBFB] transition-colors">
                      <td className="py-5 pr-4 whitespace-nowrap">
                        <div className="w-12 py-2.5 rounded-lg bg-[#F3F3F3] text-center">
                          <p className="text-[11px] font-medium text-[#666666]">{bill.month}</p>
                          <p className="text-lg font-extrabold text-[#191919] tabular-nums leading-tight">
                            {bill.day}
                          </p>
                        </div>
                      </td>
                      <td className="py-5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <BrandLogo brand={bill.brand} size="lg" />
                          <span className="text-base font-semibold text-[#191919]">
                            {bill.brand}
                          </span>
                        </div>
                      </td>
                      <td className="py-5 px-4 max-w-md">
                        <p className="text-sm font-bold text-[#191919]">{bill.planTitle}</p>
                        <p className="text-xs text-[#9F9F9F] mt-1 leading-relaxed">
                          {bill.description}
                        </p>
                      </td>
                      <td className="py-5 px-4 text-xs text-[#9F9F9F] whitespace-nowrap tabular-nums">
                        {bill.lastCharge}
                      </td>
                      <td className="py-5 pl-4 text-right whitespace-nowrap">
                        <span className="inline-block px-4 py-2 rounded-md border border-[#E8E8EC] text-sm font-bold text-[#191919] tabular-nums">
                          ${bill.amount}
                        </span>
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
