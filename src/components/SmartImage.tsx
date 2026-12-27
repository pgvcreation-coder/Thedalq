import { BookOpen } from 'lucide-react';
import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#ece6d9] to-[#dfd7c6] p-4 text-center text-accent/80 ${className}`}
      >
        <BookOpen className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="line-clamp-2 max-w-[22ch] font-serif text-xs font-medium text-accent/80">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
