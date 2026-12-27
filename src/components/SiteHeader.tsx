import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { PageKey } from '../types';

interface SiteHeaderProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
}

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'முகப்பு' },
  { key: 'articles', label: 'கட்டுரைகள்' },
  { key: 'publications', label: 'வெளியீடுகள்' },
  { key: 'media', label: 'நிகழ்வுகள்' },
];

export function SiteHeader({ activePage, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageKey) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] max-w-[1120px] items-center justify-between gap-8 px-5">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-left"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] bg-accent font-serif text-sm font-bold text-accent-ink"
          >
            தே
          </span>
          <span className="font-serif text-xl font-bold tracking-tight text-ink">
            தேடல்
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="முதன்மை வழிசெலுத்தல்"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelect(item.key)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1.5 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-ink'
                    : 'font-normal text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-accent transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`hidden shrink-0 cursor-pointer whitespace-nowrap rounded-[6px] border px-4 py-2 text-sm font-semibold transition-all duration-200 md:inline-flex ${
              activePage === 'contact'
                ? 'border-accent bg-accent-hover text-accent-ink'
                : 'border-accent bg-accent text-accent-ink hover:bg-accent-hover'
            }`}
          >
            தொடர்புகள்
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'பட்டியலை மூடு' : 'பட்டியலைத் திற'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-line bg-surface text-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="மொபைல் வழிசெலுத்தல்"
          className="border-t border-line bg-surface px-5 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {[...NAV_ITEMS, { key: 'contact' as PageKey, label: 'தொடர்புகள்' }].map(
              (item) => {
                const isActive = activePage === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSelect(item.key)}
                    className={`w-full cursor-pointer rounded-[6px] px-3 py-2.5 text-left text-sm transition-colors ${
                      isActive
                        ? 'bg-tint font-semibold text-ink'
                        : 'text-muted hover:bg-paper hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
