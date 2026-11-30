import { ChevronRight } from 'lucide-react';
import { BrandLogo } from './CategoryIcon';

/**
 * Upcoming Bill card displaying the next scheduled recurring charges
 * with date badges, brand marks, and View All navigation.
 */
export default function UpcomingBillsCard({ bills, onViewAllBills }) {
  const previewBills = bills.slice(0, 2);

  return (
    <section className="dash-card flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[19px] font-normal text-[#878787]">Upcoming Bill</h2>
        <button
          type="button"
          onClick={onViewAllBills}
          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#878787] hover:text-[#299D91] transition-colors cursor-pointer"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex-1 flex flex-col justify-between divide-y divide-[#F3F3F3]">
        {previewBills.map((bill) => (
          <div
            key={bill.id}
            onClick={onViewAllBills}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onViewAllBills();
            }}
            className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 cursor-pointer group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 py-2 rounded-lg bg-[#F3F3F3] group-hover:bg-[#E9ECEB] transition-colors text-center shrink-0">
                <p className="text-[11px] font-medium text-[#666666] leading-tight">
                  {bill.month}
                </p>
                <p className="text-base font-extrabold text-[#191919] leading-tight mt-0.5 tabular-nums">
                  {bill.day}
                </p>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <BrandLogo brand={bill.brand} size="sm" />
                  <span className="text-xs font-semibold text-[#525256]">{bill.brand}</span>
                </div>
                <p className="text-[14px] font-bold text-[#191919] truncate mt-0.5 group-hover:text-[#299D91] transition-colors">
                  {bill.title}
                </p>
                <p className="text-[11px] text-[#9F9F9F] truncate">
                  Last Charge - {bill.lastCharge}
                </p>
              </div>
            </div>

            <span className="px-3 py-1.5 rounded-md border border-[#E8E8EC] text-sm font-bold text-[#191919] tabular-nums shrink-0 bg-white">
              ${bill.amount}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
