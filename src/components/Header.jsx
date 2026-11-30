import { useEffect, useRef, useState } from 'react';
import { Bell, ChevronsRight, Menu, Search, X } from 'lucide-react';

/**
 * Top application bar matching the Finebank header layout:
 * - Left: Mobile menu button + "Hello Tanzir >> May 19, 2023" (on Overview)
 *         or date trail on inner pages
 * - Right: Notification popover bell + live Search input
 */
export default function Header({
  activeView,
  user,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  notifications,
  onMarkAllRead,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Close notification popover when clicking outside
  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#EAECEF] px-4 sm:px-6 lg:px-8 h-[78px] flex items-center justify-between gap-4">
      {/* Left Greeting / Date Context */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-1 rounded-lg text-[#191919] hover:bg-[#F4F5F7] transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 min-w-0">
          {activeView === 'overview' && (
            <h1 className="text-lg sm:text-[22px] font-bold text-[#191919] tracking-tight whitespace-nowrap truncate">
              Hello {user.firstName}
            </h1>
          )}
          <div className="hidden sm:flex items-center gap-1.5 text-[13px] text-[#9F9F9F] whitespace-nowrap">
            <ChevronsRight className="w-4 h-4 text-[#9F9F9F]" />
            <span>{user.dateLabel}</span>
          </div>
        </div>
      </div>

      {/* Right Notification Bell & Live Search Box */}
      <div className="flex items-center gap-3 sm:gap-5 shrink-0">
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Toggle notifications"
            className="relative p-2 rounded-lg text-[#525256] hover:text-[#191919] hover:bg-[#F4F5F7] transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5 fill-[#525256]/85 text-[#525256]" />
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#299D91] ring-2 ring-white"
              />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-[#EAECEF] shadow-xl p-4 z-40">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0F0F2]">
                <h2 className="text-sm font-bold text-[#191919]">Notifications</h2>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-xs font-semibold text-[#299D91] hover:text-[#218379] cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="divide-y divide-[#F4F5F7] max-h-64 overflow-y-auto">
                {notifications.map((item) => (
                  <div key={item.id} className="py-3 flex items-start gap-2.5">
                    <span
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                        item.unread ? 'bg-[#299D91]' : 'bg-[#D1D1D6]'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#191919]">{item.title}</p>
                      <p className="text-xs text-[#666666] mt-0.5 leading-relaxed">
                        {item.message}
                      </p>
                      <p className="text-[11px] text-[#9F9F9F] mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live Search Filter Input */}
        <div className="relative w-44 sm:w-64 md:w-[300px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search here"
            aria-label="Search transactions, bills, or accounts"
            className="w-full h-11 pl-4 pr-10 rounded-xl bg-white border border-[#ECEEF2] shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-sm text-[#191919] placeholder:text-[#9F9F9F] focus:outline-none focus:border-[#299D91] focus:ring-2 focus:ring-[#299D91]/15 transition-all"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#878787] hover:text-[#191919] hover:bg-[#F4F5F7] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <Search
              className="w-4 h-4 text-[#525256] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2}
            />
          )}
        </div>
      </div>
    </header>
  );
}
