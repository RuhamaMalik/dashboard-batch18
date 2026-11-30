import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Award, Pencil, Target } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

/**
 * Goals summary card with an animated semi-circular SVG gauge
 * and quick-edit button to adjust Target & Present amounts.
 */
export default function GoalsCard({ goals, onEditGoal }) {
  const arcRef = useRef(null);
  const needleRef = useRef(null);

  const target = Math.max(1, Number(goals.targetAmount) || 20000);
  const achieved = Math.max(0, Number(goals.achievedAmount) || 0);
  const ratio = Math.min(1, achieved / target);

  // Semi-circle arc length (r = 48 -> circumference = pi * 48 ≈ 150.8)
  const radius = 48;
  const arcLength = Math.PI * radius;
  const targetOffset = arcLength * (1 - ratio);
  const needleAngleDeg = -90 + ratio * 180;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (arcRef.current) arcRef.current.style.strokeDashoffset = `${targetOffset}`;
      return;
    }

    const ctx = gsap.context(() => {
      if (arcRef.current) {
        gsap.fromTo(
          arcRef.current,
          { strokeDashoffset: arcLength },
          { strokeDashoffset: targetOffset, duration: 0.9, ease: 'power3.out' }
        );
      }
      if (needleRef.current) {
        gsap.fromTo(
          needleRef.current,
          { rotation: -90, transformOrigin: '60px 58px' },
          {
            rotation: needleAngleDeg,
            transformOrigin: '60px 58px',
            duration: 0.9,
            ease: 'power3.out',
          }
        );
      }
    });

    return () => ctx.revert();
  }, [arcLength, targetOffset, needleAngleDeg]);

  const achievedShort =
    achieved >= 1000 ? `${Math.round(achieved / 1000)}K` : `$${achieved}`;
  const targetShort =
    target >= 1000 ? `$${Math.round(target / 1000)}k` : `$${target}`;

  return (
    <section className="dash-card flex flex-col">
      <h2 className="text-[19px] font-normal text-[#878787] mb-3">Goals</h2>

      <div className="bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex-1 flex flex-col justify-between">
        {/* Header Value & Edit Trigger */}
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#F3F3F3]">
          <div className="flex items-center gap-2.5">
            <p className="text-[22px] font-extrabold text-[#191919] tabular-nums tracking-tight">
              {formatCurrency(target, { decimals: 0 })}
            </p>
            <button
              type="button"
              onClick={onEditGoal}
              aria-label="Edit goal amounts"
              className="w-7 h-7 rounded bg-[#F3F3F3] hover:bg-[#E4E7E7] text-[#525256] hover:text-[#191919] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="text-xs sm:text-[13px] font-medium text-[#525256] whitespace-nowrap">
            {goals.monthLabel}
          </span>
        </div>

        {/* Metrics + Gauge Row */}
        <div className="flex items-center justify-between gap-4 pt-4">
          <div className="space-y-4">
            <div className="flex items-start gap-2.5">
              <Award className="w-4 h-4 text-[#878787] mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-xs text-[#878787]">Target Achieved</p>
                <p className="text-[15px] font-bold text-[#191919] tabular-nums mt-0.5">
                  {formatCurrency(achieved, { decimals: 0 })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Target className="w-4 h-4 text-[#878787] mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-xs text-[#878787]">This month Target</p>
                <p className="text-[15px] font-bold text-[#191919] tabular-nums mt-0.5">
                  {formatCurrency(target, { decimals: 0 })}
                </p>
              </div>
            </div>
          </div>

          {/* Semi-Circular Gauge */}
          <div className="flex flex-col items-center shrink-0">
            <div className="relative w-[124px] h-[68px]">
              <svg viewBox="0 0 120 68" className="w-full h-full overflow-visible" aria-hidden="true">
                {/* Background Track Arc */}
                <path
                  d="M 12 58 A 48 48 0 0 1 108 58"
                  fill="none"
                  stroke="#E8E8E8"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                {/* Active Progress Arc */}
                <path
                  ref={arcRef}
                  d="M 12 58 A 48 48 0 0 1 108 58"
                  fill="none"
                  stroke="#299D91"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={arcLength}
                  strokeDashoffset={targetOffset}
                />
                {/* Gauge Needle */}
                <g ref={needleRef}>
                  <line
                    x1="60"
                    y1="58"
                    x2="60"
                    y2="24"
                    stroke="#299D91"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="60" cy="58" r="4.5" fill="#299D91" stroke="#FFFFFF" strokeWidth="2" />
                </g>
              </svg>
            </div>

            <div className="w-full flex items-center justify-between text-[11px] text-[#9F9F9F] tabular-nums -mt-1 px-1">
              <span>$0</span>
              <span className="text-sm font-extrabold text-[#191919]">{achievedShort}</span>
              <span>{targetShort}</span>
            </div>
            <p className="text-[11px] font-medium text-[#525256] mt-1">
              Target vs Achievement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
