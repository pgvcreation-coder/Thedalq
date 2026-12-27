import type { Article } from '../types';
import { SmartImage } from './SmartImage';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
}

export function ArticleCard({ article, onSelect }: ArticleCardProps) {
  return (
    <article
      onClick={() => onSelect(article)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(article);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${article.title} — முழுமையாக வாசிக்க`}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[6px] border border-line bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_14px_28px_rgba(26,25,23,0.08)]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-tint">
        <SmartImage
          src={article.image}
          alt={article.title}
          fallbackLabel={article.category}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <span className="text-xs font-semibold text-accent">
          {article.category}
        </span>
        <h3 className="m-0 font-serif text-[17px] leading-[1.4] font-bold text-ink">
          {article.title}
        </h3>
        <p className="m-0 text-[13.5px] leading-[1.6] text-muted">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
          <span className="truncate">{article.author}</span>
          <span className="shrink-0 tabular-nums">{article.date}</span>
        </div>
      </div>
    </article>
  );
}
