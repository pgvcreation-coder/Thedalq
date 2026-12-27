import { FOUNDER_INFO } from '../data/thedalData';
import type { PageKey } from '../types';

interface SiteFooterProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
}

export function SiteFooter({ activePage, onNavigate }: SiteFooterProps) {
  return (
    <footer className="mt-16 border-t border-line bg-surface py-8 text-[13px] text-muted">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5">
        <div>
          {activePage === 'contact' ? (
            <span>
              © 2026 தேடல் (Thedal) — Founder: {FOUNDER_INFO.name}
            </span>
          ) : (
            <span>© 2026 தேடல் (Thedal) — அறிவியல் மற்றும் பதிப்பகம்</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {activePage === 'contact' ? (
            <>
              <a
                href={`mailto:${FOUNDER_INFO.email}`}
                className="transition-colors hover:text-ink hover:underline"
              >
                {FOUNDER_INFO.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${FOUNDER_INFO.phone}`}
                className="tabular-nums transition-colors hover:text-ink hover:underline"
              >
                {FOUNDER_INFO.phone}
              </a>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="cursor-pointer transition-colors hover:text-ink"
              >
                முகப்பு
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className="cursor-pointer transition-colors hover:text-ink"
              >
                கட்டுரைகள்
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="cursor-pointer transition-colors hover:text-ink"
              >
                வெளியீடுகள்
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="cursor-pointer transition-colors hover:text-ink"
              >
                நிகழ்வுகள்
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="cursor-pointer transition-colors hover:text-ink"
              >
                தொடர்புகள்
              </button>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
