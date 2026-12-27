import { ArrowRight } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { BookSpotlight } from '../components/BookSpotlight';
import { SmartImage } from '../components/SmartImage';
import { EVENTS, HERO_IMAGE, PUBLICATIONS } from '../data/thedalData';
import type { Article, PageKey } from '../types';

interface HomePageProps {
  articles: Article[];
  onNavigate: (page: PageKey) => void;
  onSelectArticle: (article: Article) => void;
}

export function HomePage({
  articles,
  onNavigate,
  onSelectArticle,
}: HomePageProps) {
  const recentArticles = articles.slice(0, 3);
  const latestPublication = PUBLICATIONS[0];
  const latestEvent = EVENTS[0];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-line py-12 md:py-14">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-stretch gap-9 px-5 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-fade-up flex flex-col justify-center">
            <span className="mb-3 text-xs font-semibold tracking-wide text-accent">
              அறிவியல் மற்றும் பதிப்பகம் · தமிழ்
            </span>
            <h1 className="m-0 max-w-[18ch] font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.28] font-bold text-ink">
              அறிவியலைத் தேடுவோம், அறிவைப் பகிர்வோம்
            </h1>
            <p className="mt-4 mb-7 max-w-[54ch] text-[15.5px] leading-[1.75] text-muted">
              தேடல் அறிவியல் மற்றும் கல்வி நிறுவனம், தமிழ் மாணவர்களுக்கும்
              பொதுமக்களுக்கும் எளிய, துல்லியமான அறிவியல் கட்டுரைகளையும் ஆய்வு
              இதழ்களையும் நூல்களையும் தொடர்ந்து வெளியிட்டு வருகிறது.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-[6px] border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_18px_rgba(26,25,23,0.1)]"
              >
                <span>கட்டுரைகளைப் படிக்க</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="inline-flex cursor-pointer items-center whitespace-nowrap rounded-[6px] border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_8px_18px_rgba(26,25,23,0.07)]"
              >
                வெளியீடுகளைப் பார்க்க
              </button>
            </div>
          </div>

          <div className="animate-float-slow overflow-hidden rounded-[6px] border border-line bg-surface shadow-[0_12px_30px_rgba(26,25,23,0.06)]">
            <SmartImage
              src={HERO_IMAGE}
              alt="நூலகம் மற்றும் அறிவியல் புத்தகங்கள்"
              loading="eager"
              fallbackLabel="தேடல் அறிவியல் நூலகம்"
              className="h-[280px] w-full object-cover lg:h-full lg:min-h-[340px]"
            />
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-12">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2 className="m-0 font-serif text-[26px] leading-[1.3] font-bold text-ink">
                சமீபத்திய கட்டுரைகள்
              </h2>
              <p className="mt-1 mb-0 text-sm text-muted">
                தினசரி அறிவியல், மருத்துவம் மற்றும் சூழலியல் கட்டுரைகள்
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-accent transition-transform duration-200 hover:translate-x-0.5"
            >
              <span>அனைத்துக் கட்டுரைகளும்</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {recentArticles.map((art) => (
              <ArticleCard
                key={art.id}
                article={art}
                onSelect={onSelectArticle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Publication with 3D Interactive Book */}
      {latestPublication && (
        <section className="border-t border-line py-12">
          <div className="mx-auto max-w-[1120px] px-5">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="m-0 font-serif text-[26px] leading-[1.3] font-bold text-ink">
                  சமீபத்திய வெளியீடு
                </h2>
                <p className="mt-1 mb-0 text-sm text-muted">
                  புதிதாக வந்த சஞ்சிகை (Google Drive PDF பதிவிறக்கம்)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-accent transition-transform duration-200 hover:translate-x-0.5"
              >
                <span>அனைத்து வெளியீடுகளும்</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <BookSpotlight
              publication={latestPublication}
              onViewAll={() => onNavigate('publications')}
            />
          </div>
        </section>
      )}

      {/* Latest Event */}
      {latestEvent && (
        <section className="border-t border-line py-12">
          <div className="mx-auto max-w-[1120px] px-5">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="m-0 font-serif text-[26px] leading-[1.3] font-bold text-ink">
                  சமீபத்திய நிகழ்வு
                </h2>
                <p className="mt-1 mb-0 text-sm text-muted">
                  அண்மையில் நடைபெற்ற / வரவிருக்கும் Media நிகழ்வு
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-accent transition-transform duration-200 hover:translate-x-0.5"
              >
                <span>அனைத்து நிகழ்வுகளும்</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <article className="grid grid-cols-1 items-center gap-6 rounded-[6px] border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(26,25,23,0.07)] sm:grid-cols-[200px_1fr] sm:p-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-line bg-tint sm:h-[180px] sm:aspect-auto">
                <SmartImage
                  src={latestEvent.image}
                  alt={latestEvent.title}
                  fallbackLabel={latestEvent.type}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <span className="text-xs font-semibold text-accent">
                  {latestEvent.type}
                </span>
                <h3 className="mt-2 mb-0 font-serif text-xl leading-[1.35] font-bold text-ink">
                  {latestEvent.title}
                </h3>
                <p className="mt-2 mb-0 max-w-[62ch] text-[14.5px] leading-[1.7] text-muted">
                  {latestEvent.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span>{latestEvent.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{latestEvent.date}</span>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('media')}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-[6px] border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_6px_14px_rgba(26,25,23,0.07)]"
                  >
                    <span>அனைத்து நிகழ்வுகள்</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}
    </main>
  );
}
