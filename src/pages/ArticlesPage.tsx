import { Loader2 } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { ARTICLE_CATEGORIES } from '../data/thedalData';
import type { Article } from '../types';

interface ArticlesPageProps {
  articles: Article[];
  activeCategory: string;
  isSyncing: boolean;
  onCategoryChange: (cat: string) => void;
  onSelectArticle: (article: Article) => void;
}

export function ArticlesPage({
  articles,
  activeCategory,
  isSyncing,
  onCategoryChange,
  onSelectArticle,
}: ArticlesPageProps) {
  const filteredArticles =
    activeCategory === 'ALL'
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  return (
    <main className="py-12">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 font-serif text-[32px] leading-[1.25] font-bold text-ink">
              கட்டுரைகள்
            </h1>
            <p className="mt-2 mb-0 text-[15px] text-muted">
              தினசரி வெளியிடப்படும் அறிவியல், மருத்துவம், தொல்லியல் மற்றும்
              சூழலியல் கட்டுரைகள்
            </p>
          </div>

          {isSyncing && (
            <span className="inline-flex items-center gap-2 text-xs text-muted">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              <span>புதிய கட்டுரைகள் புதுப்பிக்கப்படுகின்றன</span>
            </span>
          )}
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="கட்டுரைப் பிரிவுகள்"
          className="mt-6 mb-7 flex flex-wrap gap-2"
        >
          {ARTICLE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.key)}
                className={`cursor-pointer whitespace-nowrap rounded-[6px] border px-3.5 py-2 text-[13px] font-semibold transition-all duration-150 ${
                  isActive
                    ? 'border-accent bg-accent text-accent-ink'
                    : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="rounded-[6px] border border-line bg-surface px-6 py-12 text-center">
            <p className="m-0 text-[15px] text-muted">
              இந்தப் பிரிவில் தற்போது கட்டுரைகள் இல்லை.
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('ALL')}
              className="mt-4 cursor-pointer rounded-[6px] border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-line-strong"
            >
              அனைத்துக் கட்டுரைகளையும் பார்க்க
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((art) => (
              <ArticleCard
                key={art.id}
                article={art}
                onSelect={onSelectArticle}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
