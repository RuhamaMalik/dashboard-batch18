import { useRef } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { useGsapStagger } from '../../hooks/useGsapEntrance';
import { formatCurrency } from '../../utils/formatters';
import { CategoryIcon } from '../CategoryIcon';
import StatisticsChart from '../StatisticsChart';

/**
 * Expenses Comparison & Breakdown view matching Figma frame 109.
 */
export default function ExpensesView({ statistics, expenses, highlightedCategory }) {
  const containerRef = useRef(null);

  useGsapStagger(containerRef, '.expense-cat-card', [highlightedCategory], {
    y: 12,
    duration: 0.36,
    stagger: 0.05,
  });

  return (
    <div ref={containerRef} className="space-y-6">
      <div>
        <h2 className="text-[20px] font-normal text-[#878787] mb-3">Expenses Comparison</h2>
        <div className="[&>section>h2]:hidden">
          <StatisticsChart statistics={{ weekly: statistics.monthly, monthly: statistics.weekly }} />
        </div>
      </div>

      <div>
        <h2 className="text-[20px] font-normal text-[#878787] mb-3">Expenses Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {expenses.map((cat) => {
            const isUp = cat.trend === 'up';
            const isHighlighted = highlightedCategory === cat.category;

            return (
              <div
                key={cat.id}
                className={`expense-cat-card bg-white rounded-lg overflow-hidden shadow-[0_20px_25px_rgba(76,103,100,0.06)] transition-all ${
                  isHighlighted ? 'ring-2 ring-[#299D91]' : ''
                }`}
              >
                {/* Grey Category Header Strip */}
                <div className="bg-[#EDEDEF] px-5 py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#DCDCE0] flex items-center justify-center shrink-0">
                      <CategoryIcon type={cat.icon} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#666666]">{cat.category}</p>
                      <p className="text-lg font-extrabold text-[#191919] tabular-nums">
                        {formatCurrency(cat.amount)}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#525256] tabular-nums">
                      <span>{cat.percentChange}</span>
                      {isUp ? (
                        <ArrowUp className="w-3.5 h-3.5 text-[#E73D1C]" strokeWidth={2.5} />
                      ) : (
                        <ArrowDown className="w-3.5 h-3.5 text-[#299D91]" strokeWidth={2.5} />
                      )}
                    </p>
                    <p className="text-[11px] text-[#878787] mt-0.5">Compare to last month</p>
                  </div>
                </div>

                {/* Line Items */}
                <div className="px-5 py-2 divide-y divide-[#F3F3F5]">
                  {cat.items.map((sub) => (
                    <div key={sub.name} className="py-3.5 flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-[#525256]">{sub.name}</p>
                      <div className="text-right tabular-nums">
                        <p className="text-sm font-bold text-[#191919]">
                          {formatCurrency(sub.amount)}
                        </p>
                        <p className="text-[11px] text-[#9F9F9F]">{sub.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
