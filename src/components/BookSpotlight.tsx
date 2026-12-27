import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { type CSSProperties, useEffect, useMemo, useState } from 'react';
import type { Publication } from '../types';
import { SmartImage } from './SmartImage';

interface BookSpotlightProps {
  publication: Publication;
  onViewAll: () => void;
}

interface SparkleConfig {
  id: number;
  dx: string;
  dy: string;
  size: string;
  dur: string;
  delay: string;
}

export function BookSpotlight({ publication, onViewAll }: BookSpotlightProps) {
  const [isOpen, setIsOpen] = useState(false);

  const sparkles = useMemo<SparkleConfig[]>(() => {
    const items: SparkleConfig[] = [];
    for (let i = 0; i < 20; i++) {
      // Deterministic spread so SSR/render stays pure without Math.random in render
      const angleFactor = ((i * 37) % 100) / 100 - 0.5;
      const heightFactor = ((i * 53) % 100) / 100;
      const sizeFactor = ((i * 29) % 100) / 100;
      const durFactor = ((i * 41) % 100) / 100;
      const delayFactor = ((i * 19) % 100) / 100;

      items.push({
        id: i,
        dx: `${Math.round(angleFactor * 220)}px`,
        dy: `${Math.round(65 + heightFactor * 125)}px`,
        size: `${(3.5 + sizeFactor * 5.5).toFixed(1)}px`,
        dur: `${(1.6 + durFactor * 1.4).toFixed(2)}s`,
        delay: `${(delayFactor * 0.9).toFixed(2)}s`,
      });
    }
    return items;
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 550);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <article className="grid grid-cols-1 items-center gap-7 rounded-[6px] border border-line bg-surface p-6 transition-shadow duration-200 hover:shadow-[0_12px_24px_rgba(26,25,23,0.07)] sm:p-7 md:grid-cols-[290px_1fr]">
      <div
        aria-label="விரியும் சஞ்சிகை புத்தகம்"
        className={`book-stage relative grid h-[290px] place-items-center overflow-hidden rounded-[6px] border border-line ${
          isOpen ? 'is-sparkling' : ''
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {sparkles.map((dot) => {
            const style = {
              '--dx': dot.dx,
              '--dy': dot.dy,
              '--size': dot.size,
              '--dur': dot.dur,
              '--delay': dot.delay,
            } as CSSProperties;
            return <span key={dot.id} className="book-sparkle" style={style} />;
          })}
        </div>

        <div
          className={`book-3d ${isOpen ? 'is-open' : ''}`}
          role="button"
          tabIndex={0}
          aria-pressed={isOpen}
          aria-label={`${publication.title} — புத்தகத்தைத் திறக்க அல்லது மூட`}
          onClick={() => setIsOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            }
          }}
        >
          {/* Inner Page */}
          <div className="book-inner-page flex flex-col justify-center gap-2 p-4">
            <span className="text-[11px] font-semibold text-accent">
              {publication.issue}
            </span>
            <h3 className="m-0 font-serif text-[14px] leading-[1.35] font-bold text-ink">
              {publication.title}
            </h3>
            <p className="m-0 text-[11.5px] leading-[1.45] text-muted">
              {publication.pages}
            </p>
            <a
              href={publication.driveDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-1 inline-flex w-fit items-center gap-1 rounded-[4px] bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <ArrowDownToLine className="h-3 w-3" aria-hidden="true" />
              <span>PDF</span>
            </a>
          </div>

          {/* Front Cover with real attached Cover_c6f08d72.jpg */}
          <div className="book-front-cover">
            <SmartImage
              src={publication.cover}
              alt={publication.title}
              loading="eager"
              fallbackLabel={publication.title}
              className="block h-full w-full object-cover"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="absolute right-3 bottom-3 z-10 cursor-pointer rounded-[4px] border border-line bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-ink transition-colors hover:border-line-strong hover:bg-paper"
        >
          {isOpen ? 'மூடு' : 'திற'}
        </button>
      </div>

      <div>
        <span className="text-xs font-semibold text-accent">
          {publication.issue}
        </span>
        <h3 className="mt-2 mb-0 font-serif text-2xl leading-[1.3] font-bold text-ink">
          {publication.title}
        </h3>
        <p className="mt-2.5 mb-0 max-w-[60ch] text-[15px] leading-[1.7] text-muted">
          {publication.summary}
        </p>
        <p className="mt-2 mb-0 text-[13.5px] text-muted">{publication.pages}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={publication.driveDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-[6px] border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_18px_rgba(26,25,23,0.1)]"
          >
            <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
            <span>PDF பதிவிறக்கம்</span>
          </a>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-[6px] border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_8px_18px_rgba(26,25,23,0.07)]"
          >
            <span>அனைத்து வெளியீடுகள்</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
