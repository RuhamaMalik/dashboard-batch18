import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';

/**
 * Target & Present Amounts modal matching Figma frames 104.1 and 110.1/110.2.
 */
export default function GoalModal({
  isOpen,
  title = 'Adjust Savings Goal',
  initialTarget,
  initialPresent,
  showPresentField = true,
  onClose,
  onSave,
}) {
  const [targetInput, setTargetInput] = useState(String(initialTarget || ''));
  const [presentInput, setPresentInput] = useState(String(initialPresent || ''));
  const modalRef = useRef(null);
  const backdropRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTargetInput(String(initialTarget ?? ''));
      setPresentInput(String(initialPresent ?? ''));
    }
  }, [isOpen, initialTarget, initialPresent]);

  useEffect(() => {
    if (!isOpen) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.2, ease: 'power2.out' }
        );
      }
      if (modalRef.current) {
        gsap.fromTo(
          modalRef.current,
          { opacity: 0, scale: 0.94, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: 'power3.out' }
        );
      }
    });

    return () => ctx.revert();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedTarget = Math.max(100, Number(String(targetInput).replace(/[^0-9.]/g, '')) || 0);
    const parsedPresent = Math.max(0, Number(String(presentInput).replace(/[^0-9.]/g, '')) || 0);
    onSave({ targetAmount: parsedTarget, achievedAmount: parsedPresent });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        aria-hidden="true"
      />

      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative z-10 w-full max-w-[420px] bg-white rounded-xl p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-[#191919]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-md text-[#525256] hover:text-[#191919] hover:bg-[#F4F5F7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="target-amount-input"
              className="block text-sm font-semibold text-[#525256] mb-2"
            >
              Target Amounts
            </label>
            <input
              id="target-amount-input"
              type="number"
              min="1"
              step="any"
              required
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              placeholder="$50000"
              className="w-full h-11 px-4 rounded-lg border border-[#DCDFE4] text-sm text-[#191919] placeholder:text-[#9F9F9F] focus:outline-none focus:border-[#299D91] focus:ring-2 focus:ring-[#299D91]/15 tabular-nums"
            />
          </div>

          {showPresentField && (
            <div>
              <label
                htmlFor="present-amount-input"
                className="block text-sm font-semibold text-[#525256] mb-2"
              >
                Present Amounts
              </label>
              <input
                id="present-amount-input"
                type="number"
                min="0"
                step="any"
                required
                value={presentInput}
                onChange={(e) => setPresentInput(e.target.value)}
                placeholder="Write presents amounts here"
                className="w-full h-11 px-4 rounded-lg border border-[#DCDFE4] text-sm text-[#191919] placeholder:text-[#9F9F9F] focus:outline-none focus:border-[#299D91] focus:ring-2 focus:ring-[#299D91]/15 tabular-nums"
              />
            </div>
          )}

          <div className="pt-1 flex justify-center">
            <button
              type="submit"
              className="w-44 h-11 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-sm font-semibold transition-colors cursor-pointer shadow-xs"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
