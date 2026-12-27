import { ArrowDownToLine } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { PUBLICATIONS } from '../data/thedalData';

export function PublicationsPage() {
  return (
    <main className="py-12">
      <div className="mx-auto max-w-[1120px] px-5">
        <h1 className="m-0 font-serif text-[32px] leading-[1.25] font-bold text-ink">
          வெளியீடுகள்
        </h1>
        <p className="mt-2 mb-7 text-[15px] text-muted">
          தேடல் வெளியிட்ட சஞ்சிகைகள் மற்றும் சிறப்பு மலர்கள் (Google Drive
          பதிவிறக்கம்)
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.id}
              className="grid grid-cols-1 items-start gap-5 rounded-[6px] border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_12px_24px_rgba(26,25,23,0.07)] sm:grid-cols-[124px_1fr]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-line bg-tint sm:w-[124px]">
                <SmartImage
                  src={pub.cover}
                  alt={pub.title}
                  fallbackLabel={pub.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex h-full flex-col">
                <span className="text-xs font-semibold text-accent">
                  {pub.issue}
                </span>
                <h2 className="mt-1.5 mb-0 font-serif text-[19px] leading-[1.35] font-bold text-ink">
                  {pub.title}
                </h2>
                <p className="mt-2 mb-0 text-[14px] leading-[1.65] text-muted">
                  {pub.summary}
                </p>
                <p className="mt-2 mb-0 text-xs text-muted">{pub.pages}</p>

                <div className="mt-auto pt-4">
                  <a
                    href={pub.driveDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-[6px] border border-accent bg-accent px-4 py-2 text-[13.5px] font-semibold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_16px_rgba(26,25,23,0.1)]"
                  >
                    <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                    <span>PDF பதிவிறக்கம் (Drive)</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 border-t border-line pt-5 text-xs text-muted">
          Drive கோப்புகளை &ldquo;Anyone with the link can view&rdquo; என
          அமைக்கவும்.
        </p>
      </div>
    </main>
  );
}
