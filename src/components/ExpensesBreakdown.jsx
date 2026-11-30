import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { CategoryIcon } from './CategoryIcon';

/**
 * Expenses Breakdown 3x2 grid card matching Figma frame 104.
 * Clicking any category navigates directly to the detailed Expenses view.
 */
export default function ExpensesBreakdown({ expenses, onSelectCategory }) {
  return (
    <section className="dash-card">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="text-[19px] font-normal text-[#878787]">Expenses Breakdown</h2>
        <span className="text-xs text-[#9F9F9F]">*Compare to last month</span>
      </div>

      <div className="bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-5">
          {expenses.map((item) => {
            const isUp = item.trend === 'up';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCategory(item.category)}
                className="flex items-center justify-between gap-3 p-2 -m-2 rounded-lg hover:bg-[#F7F8FA] transition-colors text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-12 rounded-lg bg-[#F3F3F3] group-hover:bg-[#E8ECEB] transition-colors flex items-center justify-center shrink-0">
                    <CategoryIcon type={item.icon} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#878787] truncate">{item.category}</p>
                    <p className="text-[15px] font-extrabold text-[#191919] tabular-nums mt-0.5">
                      {formatCurrency(item.amount)}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[11px] text-[#9F9F9F] tabular-nums mt-0.5">
                      <span>{item.percentChange}*</span>
                      {isUp ? (
                        <ArrowUp className="w-3 h-3 text-[#E73D1C]" strokeWidth={2.5} />
                      ) : (
                        <ArrowDown className="w-3 h-3 text-[#299D91]" strokeWidth={2.5} />
                      )}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#9F9F9F] group-hover:text-[#299D91] group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
