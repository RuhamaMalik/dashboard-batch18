import { useRef, useState } from 'react';
import { Award, ChevronDown, Pencil, Target } from 'lucide-react';
import { useGsapStagger } from '../../hooks/useGsapEntrance';
import { formatCurrency } from '../../utils/formatters';
import { CategoryIcon } from '../CategoryIcon';
import GoalModal from '../GoalModal';

/**
 * Goals & Saving Summary view matching Figma frame 110, 110.1, and 110.2.
 */
export default function GoalsView({ goals, onUpdateSavingsGoal, onUpdateCategoryGoal }) {
  const containerRef = useRef(null);
  const [selectedMonth, setSelectedMonth] = useState('Mar 2022');
  const [adjustingCategory, setAdjustingCategory] = useState(null);
  const [editingMainGoal, setEditingMainGoal] = useState(false);

  useGsapStagger(containerRef, '.goal-block', [], {
    y: 12,
    duration: 0.36,
    stagger: 0.05,
  });

  const target = Math.max(1, Number(goals.targetAmount) || 20000);
  const achieved = Math.max(0, Number(goals.achievedAmount) || 0);
  const ratio = Math.min(1, achieved / target);
  const radius = 48;
  const arcLength = Math.PI * radius;
  const targetOffset = arcLength * (1 - ratio);

  // Build smooth SVG path points for Saving Summary area chart
  const series = goals.summarySeries;
  const svgW = 540;
  const svgH = 140;
  const maxY = 5000;

  const toCoords = (key) =>
    series.map((pt, idx) => ({
      x: (idx / (series.length - 1)) * svgW,
      y: svgH - (pt[key] / maxY) * (svgH - 20) - 10,
    }));

  const buildSmoothPath = (coords) => {
    if (!coords.length) return '';
    return coords.reduce((acc, pt, idx, arr) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = arr[idx - 1];
      const cx = (prev.x + pt.x) / 2;
      return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    }, '');
  };

  const thisMonthCoords = toCoords('thisMonth');
  const lastMonthCoords = toCoords('lastMonth');
  const thisMonthLine = buildSmoothPath(thisMonthCoords);
  const lastMonthLine = buildSmoothPath(lastMonthCoords);
  const thisMonthArea = `${thisMonthLine} L ${svgW} ${svgH} L 0 ${svgH} Z`;

  return (
    <div ref={containerRef} className="space-y-6">
      <h2 className="text-[20px] font-normal text-[#878787]">Goals</h2>

      {/* Top Row: Savings Goal + Saving Summary Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Savings Goal Card */}
        <div className="goal-block xl:col-span-4 bg-white rounded-lg p-6 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#F3F3F3]">
            <p className="text-base font-bold text-[#666666]">Savings Goal</p>
            <span className="px-3 py-1 rounded bg-[#F3F3F3] text-xs font-medium text-[#525256]">
              {goals.dateRange}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 py-5">
            <div className="space-y-5">
              <div className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-[#878787] mt-0.5" />
                <div>
                  <p className="text-xs text-[#878787]">Target Achieved</p>
                  <p className="text-base font-extrabold text-[#191919] tabular-nums">
                    {formatCurrency(achieved, { decimals: 0 })}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Target className="w-4 h-4 text-[#878787] mt-0.5" />
                <div>
                  <p className="text-xs text-[#878787]">This month Target</p>
                  <p className="text-base font-extrabold text-[#191919] tabular-nums">
                    {formatCurrency(target, { decimals: 0 })}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center shrink-0">
              <div className="w-[120px] h-[66px]">
                <svg viewBox="0 0 120 68" className="w-full h-full overflow-visible">
                  <path
                    d="M 12 58 A 48 48 0 0 1 108 58"
                    fill="none"
                    stroke="#E8E8E8"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 12 58 A 48 48 0 0 1 108 58"
                    fill="none"
                    stroke="#299D91"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={arcLength}
                    strokeDashoffset={targetOffset}
                  />
                </svg>
              </div>
              <div className="w-full flex items-center justify-between text-[11px] text-[#9F9F9F] tabular-nums">
                <span>$0</span>
                <span className="text-sm font-extrabold text-[#191919]">
                  {Math.round(achieved / 1000)}K
                </span>
                <span>${Math.round(target / 1000)}k</span>
              </div>
              <p className="text-[11px] font-medium text-[#525256] mt-1">Target vs Achievement</p>
            </div>
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setEditingMainGoal(true)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-md border border-[#299D91] text-[#299D91] hover:bg-[#299D91] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Adjust Goal</span>
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Saving Summary Area Chart */}
        <div className="goal-block xl:col-span-8 bg-white rounded-lg p-6 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-4">
              <p className="text-base font-bold text-[#191919]">Saving Summary</p>
              <div className="relative inline-flex items-center">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="appearance-none bg-transparent pr-5 text-xs font-medium text-[#525256] cursor-pointer focus:outline-none"
                >
                  <option value="Mar 2022">Mar 2022</option>
                  <option value="Apr 2023">Apr 2023</option>
                  <option value="May 2023">May 2023</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#525256] absolute right-0 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-5 text-xs text-[#525256]">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-1.5 rounded-xs bg-[#299D91]" />
                <span>This month</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-1.5 rounded-xs bg-[#D1D1D6]" />
                <span>Same period last month</span>
              </span>
            </div>
          </div>

          <div className="flex gap-3 items-stretch">
            <div className="flex flex-col justify-between text-[11px] text-[#9F9F9F] tabular-nums py-1 text-right">
              <span>$5000</span>
              <span>$2000</span>
              <span>$500</span>
              <span>$0</span>
            </div>

            <div className="flex-1 min-w-0">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-[145px] overflow-visible">
                <defs>
                  <linearGradient id="savingAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#299D91" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#299D91" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[0.2, 0.5, 0.8].map((pos) => (
                  <line
                    key={pos}
                    x1="0"
                    y1={svgH * pos}
                    x2={svgW}
                    y2={svgH * pos}
                    stroke="#F3F3F5"
                    strokeWidth="1"
                  />
                ))}

                <path
                  d={lastMonthLine}
                  fill="none"
                  stroke="#D1D1D6"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path d={thisMonthArea} fill="url(#savingAreaGrad)" />
                <path
                  d={thisMonthLine}
                  fill="none"
                  stroke="#299D91"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="flex justify-between text-[11px] text-[#9F9F9F] mt-2">
                {series.map((pt) => (
                  <span key={pt.day}>{pt.day}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Expenses Goals by Category */}
      <div>
        <h3 className="text-[20px] font-normal text-[#878787] mb-3">
          Expenses Goals by Category
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {goals.categoryGoals.map((cat) => (
            <div
              key={cat.id}
              className="goal-block bg-white rounded-lg p-5 shadow-[0_20px_25px_rgba(76,103,100,0.06)] flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-12 rounded-lg bg-[#F3F3F3] flex items-center justify-center shrink-0">
                  <CategoryIcon type={cat.icon} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#878787] truncate">{cat.category}</p>
                  <p className="text-base font-extrabold text-[#191919] tabular-nums mt-0.5">
                    {formatCurrency(cat.target)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAdjustingCategory(cat)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#299D91] text-[#299D91] hover:bg-[#299D91] hover:text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                <span>Adjust</span>
                <Pencil className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main Savings Goal Adjust Modal (Frame 110.1) */}
      <GoalModal
        isOpen={editingMainGoal}
        title="Adjust Savings Goal"
        initialTarget={goals.targetAmount}
        initialPresent={goals.achievedAmount}
        showPresentField
        onClose={() => setEditingMainGoal(false)}
        onSave={onUpdateSavingsGoal}
      />

      {/* Category Target Adjust Modal (Frame 110.2) */}
      <GoalModal
        isOpen={Boolean(adjustingCategory)}
        title={`Adjust ${adjustingCategory?.category || ''} Target`}
        initialTarget={adjustingCategory?.target}
        showPresentField={false}
        onClose={() => setAdjustingCategory(null)}
        onSave={({ targetAmount }) => {
          if (adjustingCategory) {
            onUpdateCategoryGoal(adjustingCategory.id, targetAmount);
          }
        }}
      />
    </div>
  );
}
