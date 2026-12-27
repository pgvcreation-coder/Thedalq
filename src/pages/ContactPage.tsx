import { Check, Copy, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { FOUNDER_INFO } from '../data/thedalData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const subject = encodeURIComponent(`தேடல் தொடர்பு — ${trimmedName}`);
    const body = encodeURIComponent(
      `பெயர்: ${trimmedName}\nமின்னஞ்சல்: ${trimmedEmail}\n\nசெய்தி:\n${trimmedMessage}`
    );
    const mailtoUrl = `mailto:${FOUNDER_INFO.email}?subject=${subject}&body=${body}`;
    setSubmittedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOUNDER_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <main className="py-12">
      <div className="mx-auto max-w-[1120px] px-5">
        <h1 className="m-0 font-serif text-[32px] leading-[1.25] font-bold text-ink">
          தொடர்புகள் (Contact Us)
        </h1>
        <p className="mt-2 mb-7 text-[15px] text-muted">
          கட்டுரைகள், வெளியீடுகள் மற்றும் நிகழ்வுகள் தொடர்பாக எங்களைத் தொடர்பு
          கொள்ளவும்
        </p>

        {/* Founder Card */}
        <section className="grid grid-cols-1 items-center gap-6 rounded-[6px] border border-line bg-surface p-6 sm:grid-cols-[156px_1fr] sm:p-7">
          <div className="aspect-square w-full overflow-hidden rounded-[6px] border border-line bg-tint sm:h-[156px] sm:w-[156px]">
            <SmartImage
              src={FOUNDER_INFO.photo}
              alt={`${FOUNDER_INFO.name} — Founder, Thedal`}
              loading="eager"
              fallbackLabel={FOUNDER_INFO.name}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div>
            <span className="text-xs font-semibold text-accent">
              {FOUNDER_INFO.role}
            </span>
            <h2 className="mt-1.5 mb-1 font-serif text-2xl font-bold text-ink">
              {FOUNDER_INFO.name}
            </h2>
            <p className="m-0 mb-4 text-sm text-muted">{FOUNDER_INFO.bio}</p>

            <dl className="m-0 grid gap-2 text-sm text-ink">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <dt className="font-semibold">Email:</dt>
                <dd className="m-0 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${FOUNDER_INFO.email}`}
                    className="text-accent underline underline-offset-2"
                  >
                    {FOUNDER_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="மின்னஞ்சலை நகலெடு"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-line bg-paper px-2 py-0.5 text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>நகலெடுக்கப்பட்டது</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>நகலெடு</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <dt className="font-semibold">Phone:</dt>
                <dd className="m-0">
                  <a
                    href={`tel:${FOUNDER_INFO.phone}`}
                    className="tabular-nums text-accent underline underline-offset-2"
                  >
                    {FOUNDER_INFO.phone}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <dt className="font-semibold">Location:</dt>
                <dd className="m-0 text-ink/90">{FOUNDER_INFO.location}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Contact Form */}
        <section className="mt-6 rounded-[6px] border border-line bg-surface p-6 sm:p-7">
          <h2 className="m-0 mb-5 font-serif text-xl font-bold text-ink">
            செய்தி அனுப்ப (Send a Message)
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-[13.5px] font-semibold text-ink">
                <span>உங்கள் பெயர்</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="பெயர்"
                  className="w-full rounded-[6px] border border-line bg-paper px-3 py-2.5 text-sm font-normal text-ink placeholder:text-muted/70"
                />
              </label>

              <label className="grid gap-1.5 text-[13.5px] font-semibold text-ink">
                <span>மின்னஞ்சல் (Email)</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-[6px] border border-line bg-paper px-3 py-2.5 text-sm font-normal text-ink placeholder:text-muted/70"
                />
              </label>
            </div>

            <label className="grid gap-1.5 text-[13.5px] font-semibold text-ink">
              <span>செய்தி</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="உங்கள் கேள்வி அல்லது கட்டுரை விவரம்..."
                className="w-full rounded-[6px] border border-line bg-paper px-3 py-2.5 text-sm font-normal text-ink placeholder:text-muted/70"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-[6px] border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_18px_rgba(26,25,23,0.1)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email வழியாக அனுப்பு</span>
              </button>

              {submittedMailto && (
                <p className="m-0 text-xs text-muted">
                  மின்னஞ்சல் செயலி திறக்கப்படாவிட்டால்,{' '}
                  <a
                    href={submittedMailto}
                    className="font-semibold text-accent underline underline-offset-2"
                  >
                    இங்கே அழுத்தி அனுப்பவும்
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
