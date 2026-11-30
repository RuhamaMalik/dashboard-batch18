import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowLeftRight,
  Banknote,
  LayoutGrid,
  LogOut,
  MoreVertical,
  Receipt,
  Settings,
  Target,
  Wallet,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'balances', label: 'Balances', icon: Wallet },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'bills', label: 'Bills', icon: Receipt },
  { id: 'expenses', label: 'Expenses', icon: Banknote },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'settings', label: 'Settings', icon: Settings },
];

/**
 * Left dark navigation rail matching Finebank's #191919 sidebar.
 * Renders persistently on desktop (lg+) and as a GSAP-animated slide-over drawer
 * on mobile and tablet viewports.
 */
export default function Sidebar({
  activeView,
  onNavigate,
  user,
  isMobileOpen,
  onCloseMobile,
  onLogout,
}) {
  const drawerRef = useRef(null);
  const backdropRef = useRef(null);

  // Smooth GSAP drawer slide-in/fade when mobile navigation opens
  useEffect(() => {
    if (!isMobileOpen) return;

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
      if (drawerRef.current) {
        gsap.fromTo(
          drawerRef.current,
          { x: -280 },
          { x: 0, duration: 0.28, ease: 'power3.out' }
        );
      }
    });

    return () => ctx.revert();
  }, [isMobileOpen]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  const handleSelect = (viewId) => {
    onNavigate(viewId);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#191919] text-white px-6 py-8 select-none">
      {/* Brand Logo */}
      <div className="flex items-center justify-between mb-9 px-1">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="inline-flex items-center gap-2.5 text-[22px] tracking-tight text-white cursor-pointer whitespace-nowrap text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299D91] rounded group"
        >
          <span className="w-8 h-8 rounded-lg bg-[#299D91] flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#2eb0a2] transition-colors">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4.5 h-4.5 text-white"
              aria-hidden="true"
            >
              <path
                d="M12 3L3 7.5L12 12L21 7.5L12 3Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 12L12 16.5L21 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 16.5L12 21L21 16.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            <span className="font-extrabold">batch</span>
            <span className="font-normal text-[#BABABA]">18</span>
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-md text-[#BABABA] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Navigation */}
      <nav aria-label="Main navigation" className="flex-1 space-y-2 overflow-y-auto pr-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeView === item.id ||
            (activeView === 'account-details' && item.id === 'balances');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-[4px] text-[15px] transition-all duration-150 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#299D91] text-white font-semibold shadow-sm'
                  : 'text-[#BABABA] hover:text-white hover:bg-white/[0.06] font-medium'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={1.85} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Logout & Profile Section */}
      <div className="pt-6 mt-4">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onLogout();
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-[4px] bg-[#282828] hover:bg-[#333333] text-[#D1D1D1] hover:text-white text-[15px] font-medium transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" strokeWidth={1.85} />
          <span>Logout</span>
        </button>

        <div className="my-6 border-t border-white/10" />

        <div
          role="button"
          tabIndex={0}
          onClick={() => handleSelect('settings')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleSelect('settings');
          }}
          className="flex items-center justify-between gap-3 group cursor-pointer rounded-md p-1 -m-1 hover:bg-white/[0.04] transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-[#299D91]/20 shrink-0 ring-1 ring-white/15">
              <img
                src={user.avatarUrl}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-xs text-[#878787] group-hover:text-[#BABABA] transition-colors truncate">
                View profile
              </p>
            </div>
          </div>
          <MoreVertical className="w-4 h-4 text-[#878787] group-hover:text-white shrink-0" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            ref={backdropRef}
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
            aria-hidden="true"
          />
          <aside ref={drawerRef} className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
