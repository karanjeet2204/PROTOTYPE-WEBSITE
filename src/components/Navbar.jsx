import { Trees, Snowflake, Leaf, Sun, ShoppingBag } from 'lucide-react';
import { SEASON_THEMES } from '../data/showcaseData';

const SEASON_ICONS = {
  winter: Snowflake,
  fall: Leaf,
  clear: Sun,
};

export default function Navbar({
  season,
  autoDetectedSeason,
  onSeasonChange,
  theme,
  cartCount,
  onOpenCart,
}) {
  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        theme.isNight ? '' : 'backdrop-blur-md'
      } ${theme.navBg}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a href="#top" className="group flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.accentBorder} ${theme.accentBgSoft} transition-colors duration-300`}
          >
            <Trees
              className={`h-5 w-5 ${theme.accentText} transition-transform duration-300 group-hover:scale-105`}
            />
          </div>
          <div>
            <span className={`font-display text-xl font-bold tracking-tight ${theme.headingText}`}>
              Cedar &amp; Hearth
            </span>
            <p className={`text-[11px] font-medium tracking-wide ${theme.mutedText}`}>
              Manali • Shimla • Dharamshala
            </p>
          </div>
        </a>

        {/* Customer Navigation Links */}
        <nav className={`hidden items-center gap-7 text-sm font-medium lg:flex`}>
          <a href="#booking" className={`transition-colors ${theme.navLink}`}>
            Reserve
          </a>
          <a href="#ordering" className={`transition-colors ${theme.navLink}`}>
            Order Menu
          </a>
          <a href="#memberships" className={`transition-colors ${theme.navLink}`}>
            Club Passes
          </a>
          <a href="#reviews" className={`transition-colors ${theme.navLink}`}>
            Reviews &amp; Visit
          </a>
        </nav>

        {/* Right Controls: Season Switcher + Order Bag */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`flex items-center rounded-full border p-1 transition-colors ${theme.pillContainer}`}
            role="group"
            aria-label="Seasonal ambience switcher"
          >
            {Object.values(SEASON_THEMES).map((item) => {
              const Icon = SEASON_ICONS[item.id];
              const isActive = season === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSeasonChange(item.id)}
                  title={
                    item.id === autoDetectedSeason
                      ? `${item.tag} (Current month)`
                      : item.tag
                  }
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive ? item.pillActive : theme.pillInactive
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className={`relative flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-xs transition-all cursor-pointer ${theme.bagBtn}`}
            aria-label="Open order bag"
          >
            <ShoppingBag className={`h-4 w-4 ${theme.accentText}`} />
            <span className="hidden sm:inline">Order Bag</span>
            {cartCount > 0 && (
              <span
                className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold text-white ${theme.accentBg}`}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
