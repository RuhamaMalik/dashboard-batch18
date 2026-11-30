import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const Y_TICKS = [
  { label: '$250k', value: 250000 },
  { label: '$50k', value: 187500 },
  { label: '$10k', value: 125000 },
  { label: '$2k', value: 62500 },
  { label: '$0', value: 0 },
];

/**
 * Interactive Statistics grouped bar chart matching Figma frame 104.
 * Supports switching between Weekly and Monthly Comparison with GSAP bar
 * animations and hover tooltips.
 */
export default function StatisticsChart({ statistics }) {
  const [period, setPeriod] = useState('weekly');
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const barsRef = useRef(null);

  const series = statistics[period] || statistics.weekly;
  const maxVal = 250000;

  useEffect(() => {
    const container = barsRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stat-bar',
        { scaleY: 0, transformOrigin: 'bottom center' },
        {
          scaleY: 1,
          duration: 0.55,
          stagger: 0.025,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, barsRef);

    return () => ctx.revert();
  }, [period]);

  return (
    <section className="dash-card">
      <h2 className="text-[19px] font-normal text-[#878787] mb-3">Statistics</h2>

      <div className="bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)]">
        {/* Top Controls & Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="relative inline-flex items-center">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              aria-label="Comparison period"
              className="appearance-none bg-transparent pr-6 py-1 text-sm font-bold text-[#191919] cursor-pointer focus:outline-none"
            >
              <option value="weekly">Weekly Comparison</option>
              <option value="monthly">Monthly Comparison</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#525256] absolute right-0 pointer-events-none" />
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-[#525256]">
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-2 rounded-xs bg-[#299D91]" />
              <span>{period === 'weekly' ? 'This week' : 'This month'}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-2 rounded-xs bg-[#E8E8E8]" />
              <span>{period === 'weekly' ? 'Last week' : 'Last month'}</span>
            </span>
          </div>
        </div>

        {/* Chart Area */}
        <div className="relative flex gap-3 sm:gap-4">
          {/* Y-Axis Labels */}
          <div className="flex flex-col justify-between h-[184px] text-[11px] text-[#9F9F9F] tabular-nums py-0.5 shrink-0 text-right">
            {Y_TICKS.map((tick) => (
              <span key={tick.label}>{tick.label}</span>
            ))}
          </div>

          {/* Gridlines + Grouped Bars */}
          <div className="flex-1 min-w-0">
            <div ref={barsRef} className="relative h-[184px] flex items-end justify-between gap-1.5 sm:gap-3 px-1">
              {/* Horizontal Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {Y_TICKS.map((tick) => (
                  <div key={tick.label} className="border-b border-[#F3F3F5] w-full" />
                ))}
              </div>

              {series.map((point, idx) => {
                const thisHeight = Math.max(8, Math.round((point.thisWeek / maxVal) * 100));
                const lastHeight = Math.max(8, Math.round((point.lastWeek / maxVal) * 100));
                const isHovered = hoveredIdx === idx;

                return (
                  <div
                    key={point.label}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="relative flex-1 h-full flex items-end justify-center gap-1 sm:gap-1.5 z-10 cursor-pointer group"
                  >
                    {/* Hover Tooltip */}
                    {isHovered && (
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#191919] text-white text-[11px] rounded-md px-2.5 py-1.5 shadow-lg whitespace-nowrap z-20 pointer-events-none tabular-nums">
                        <p className="font-semibold text-white/80 mb-0.5">{point.label}</p>
                        <p className="text-[#4CD4C5]">Current: {formatCurrency(point.thisWeek, { decimals: 0 })}</p>
                        <p className="text-[#D1D1D6]">Previous: {formatCurrency(point.lastWeek, { decimals: 0 })}</p>
                      </div>
                    )}

                    {/* Previous Period Bar */}
                    <div
                      className="stat-bar w-2.5 sm:w-3.5 rounded-t-[4px] bg-[#E8E8E8] group-hover:bg-[#D5D7DB] transition-colors"
                      style={{ height: `${lastHeight}%` }}
                    />
                    {/* Current Period Bar */}
                    <div
                      className="stat-bar w-2.5 sm:w-3.5 rounded-t-[4px] bg-[#299D91] group-hover:bg-[#218379] transition-colors"
                      style={{ height: `${thisHeight}%` }}
                    />
                  </div>
                );
              })}
            </div>

            {/* X-Axis Labels */}
            <div className="flex items-center justify-between gap-1.5 sm:gap-3 px-1 mt-2.5">
              {series.map((point) => (
                <span
                  key={point.label}
                  className="flex-1 text-center text-[11px] text-[#9F9F9F] truncate"
                >
                  {point.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
