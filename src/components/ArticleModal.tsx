import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { Article } from '../types';
import { SmartImage } from './SmartImage';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1917]/60 p-4 backdrop-blur-[2px] sm:p-6"
    >
      <div className="animate-modal-in max-h-[88vh] w-full max-w-[740px] overflow-y-auto rounded-[6px] border border-line bg-surface p-6 shadow-2xl sm:p-8">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-accent">
            <span>{article.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[4px] border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-tint"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>மூடு</span>
          </button>
        </div>

        <h2
          id="article-modal-title"
          className="m-0 font-serif text-2xl leading-[1.35] font-bold text-ink sm:text-[26px]"
        >
          {article.title}
        </h2>

        <p className="mt-2 mb-5 flex flex-wrap items-center gap-2 text-[13px] text-muted">
          <span>{article.author}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.date}</span>
        </p>

        <div className="mb-6 aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-tint">
          <SmartImage
            src={article.image}
            alt={article.title}
            loading="eager"
            fallbackLabel={article.category}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="m-0 max-w-[68ch] whitespace-pre-line text-[15.5px] leading-[1.85] text-ink/95">
          {article.body}
        </p>
      </div>
    </div>
  );
}
