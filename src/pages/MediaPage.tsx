import { SmartImage } from '../components/SmartImage';
import { EVENTS } from '../data/thedalData';

export function MediaPage() {
  return (
    <main className="py-12">
      <div className="mx-auto max-w-[1120px] px-5">
        <h1 className="m-0 font-serif text-[32px] leading-[1.25] font-bold text-ink">
          Media — நிகழ்வுகள்
        </h1>
        <p className="mt-2 mb-7 text-[15px] text-muted">
          பட்டறைகள், சஞ்சிகை வெளியீட்டு விழாக்கள் மற்றும் கள ஆய்வுகள்
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((ev) => (
            <article
              key={ev.id}
              className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-line bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_14px_28px_rgba(26,25,23,0.08)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-tint">
                <SmartImage
                  src={ev.image}
                  alt={ev.title}
                  fallbackLabel={ev.type}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-4">
                <span className="text-xs font-semibold text-accent">
                  {ev.type}
                </span>
                <h2 className="m-0 font-serif text-[17px] leading-[1.4] font-bold text-ink">
                  {ev.title}
                </h2>
                <p className="m-0 text-[13.5px] leading-[1.6] text-muted">
                  {ev.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
                  <span className="truncate">{ev.location}</span>
                  <span className="shrink-0 tabular-nums">{ev.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
