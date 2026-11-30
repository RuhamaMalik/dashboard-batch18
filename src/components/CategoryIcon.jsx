import {
  CarFront,
  Clapperboard,
  Gamepad2,
  Home,
  Keyboard,
  LayoutGrid,
  ShoppingBag,
  TrendingUp,
  Utensils,
} from 'lucide-react';

/**
 * Renders domain-authentic icons for transaction items, expense breakdown cards,
 * and subscription bill brand marks.
 */
export function CategoryIcon({ type, className = 'w-5 h-5 text-[#525256]' }) {
  switch (type) {
    case 'gamepad':
      return <Gamepad2 className={className} strokeWidth={1.8} />;
    case 'bag':
    case 'shopping':
      return <ShoppingBag className={className} strokeWidth={1.8} />;
    case 'food':
      return <Utensils className={className} strokeWidth={1.8} />;
    case 'taxi':
    case 'transportation':
      return <CarFront className={className} strokeWidth={1.8} />;
    case 'keyboard':
      return <Keyboard className={className} strokeWidth={1.8} />;
    case 'ticket':
    case 'entertainment':
      return <Clapperboard className={className} strokeWidth={1.8} />;
    case 'housing':
      return <Home className={className} strokeWidth={1.8} />;
    case 'revenue':
      return <TrendingUp className="w-5 h-5 text-[#299D91]" strokeWidth={1.8} />;
    case 'others':
    default:
      return <LayoutGrid className={className} strokeWidth={1.8} />;
  }
}

export function BrandLogo({ brand, size = 'md' }) {
  const iconSize = size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  if (brand === 'Figma') {
    return (
      <svg viewBox="0 0 38 57" className={iconSize} aria-hidden="true">
        <path fill="#1ABCFE" d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" />
        <path fill="#0ACF83" d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" />
        <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" />
        <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" />
        <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" />
      </svg>
    );
  }

  if (brand === 'Adobe') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded bg-[#FA0F00] text-white font-extrabold leading-none ${
          size === 'lg' ? 'w-7 h-7 text-sm' : 'w-5 h-5 text-[11px]'
        }`}
        aria-hidden="true"
      >
        A
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded bg-[#191919] text-white font-bold leading-none ${
        size === 'lg' ? 'w-7 h-7 text-xs' : 'w-5 h-5 text-[10px]'
      }`}
      aria-hidden="true"
    >
      {brand.slice(0, 2).toUpperCase()}
    </span>
  );
}
