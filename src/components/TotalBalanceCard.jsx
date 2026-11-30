import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

/**
 * Total Balance widget matching Figma frame 104 (Overview).
 * Displays aggregate balance across accounts and an interactive account card carousel
 * with GSAP transition animations.
 */
export default function TotalBalanceCard({ accounts, onViewAllAccounts, onSelectAccount }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardSlideRef = useRef(null);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const currentAccount = accounts[activeIndex] || accounts[0];

  // Animate card content smoothly on account switch
  useEffect(() => {
    const el = cardSlideRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.45, x: 10 },
        { opacity: 1, x: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }, cardSlideRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? accounts.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === accounts.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="dash-card flex flex-col">
      <h2 className="text-[19px] font-normal text-[#878787] mb-3">Total Balance</h2>

      <div className="bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex-1 flex flex-col justify-between">
        {/* Top Aggregate Balance Row */}
        <div>
          <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#F3F3F3]">
            <p className="text-[22px] font-extrabold text-[#191919] tabular-nums tracking-tight">
              {formatCurrency(totalBalance, { decimals: 0 })}
            </p>
            <button
              type="button"
              onClick={onViewAllAccounts}
              className="text-xs sm:text-[13px] font-medium text-[#525256] hover:text-[#299D91] transition-colors cursor-pointer whitespace-nowrap"
            >
              All Accounts
            </button>
          </div>

          {/* Featured Account Teal Card */}
          <div
            ref={cardSlideRef}
            onClick={() => onSelectAccount(currentAccount)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelectAccount(currentAccount);
            }}
            className="mt-4 rounded-md bg-[#299D91] hover:bg-[#258f84] transition-colors p-4 text-white cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-white/80 font-normal">Account Type</p>
                <p className="text-[15px] font-bold mt-0.5">{currentAccount.accountType}</p>
              </div>

              {currentAccount.cardNetwork === 'mastercard' ? (
                <div className="flex items-center" aria-label="Mastercard">
                  <span className="w-6 h-6 rounded-full bg-[#EB001B] inline-block" />
                  <span className="w-6 h-6 rounded-full bg-[#F79E1B]/90 -ml-2.5 inline-block" />
                </div>
              ) : (
                <span className="text-sm font-extrabold italic tracking-wider text-white">
                  VISA
                </span>
              )}
            </div>

            <div className="flex items-end justify-between gap-2 mt-4">
              <p className="text-[12px] sm:text-[13px] font-mono tracking-wider text-white/90 truncate">
                {currentAccount.maskedNumber}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[15px] font-bold tabular-nums">
                  ${currentAccount.balance.toLocaleString('en-US')}
                </span>
                <span className="w-6 h-6 rounded-full bg-white text-[#299D91] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-between pt-4 mt-2">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#878787] hover:text-[#191919] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Account slides">
            {accounts.map((acc, idx) => (
              <button
                key={acc.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Select ${acc.accountType}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === activeIndex ? 'w-2 bg-[#299D91]' : 'w-2 bg-[#D1D1D6] hover:bg-[#9F9F9F]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#191919] hover:text-[#299D91] transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
