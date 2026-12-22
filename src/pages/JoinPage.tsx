import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { DISCIPLINE_OPTIONS } from '../data/circlesData';
import { WHATSAPP_URL } from '../data/interactupData';

export interface JoinSubmission {
  name: string;
  email: string;
  discipline: string;
  preferredCircle: 'Weekly' | 'Monthly';
  track: string;
  submittedAt: string;
}

interface JoinPageProps {
  mode: 'join' | 'register';
  initialCircle?: 'Weekly' | 'Monthly';
  onNavigate: (path: string) => void;
  onSubmitted?: (entry: JoinSubmission) => void;
}

/**
 * Dedicated Join & Competition Registration page (`/join` and `/register`).
 * Validates inline; stores submission in local React state (Base44 is not connected).
 */
export function JoinPage({
  mode,
  initialCircle = 'Weekly',
  onNavigate,
  onSubmitted,
}: JoinPageProps) {
  const isCompetition = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState<string>(DISCIPLINE_OPTIONS[0]);
  const [preferredCircle, setPreferredCircle] = useState<'Weekly' | 'Monthly'>(initialCircle);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submittedEntry, setSubmittedEntry] = useState<JoinSubmission | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const entry: JoinSubmission = {
      name: name.trim(),
      email: email.trim(),
      discipline,
      preferredCircle,
      track: isCompetition ? 'Impromptu debates & stage presence' : 'Community & Circles',
      submittedAt: new Date().toISOString(),
    };

    setErrors({});
    setSubmittedEntry(entry);
    onSubmitted?.(entry);
  };

  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--color-neutral)] px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[680px]">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--color-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </button>

        <div className="mt-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8 shadow-[var(--shadow-cutout)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-tertiary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-tertiary)]" aria-hidden="true" />
              {isCompetition ? 'Competition registration' : 'Free community membership'}
            </span>
          </div>

          <h1 className="mt-4 type-h2 text-[var(--color-primary)]">
            {isCompetition
              ? 'Register for Impromptu debates & stage presence'
              : 'Join InteractUp free'}
          </h1>
          <p className="mt-2 text-[16px] leading-[1.6] text-[var(--color-secondary)]">
            {isCompetition
              ? 'Quick 2-minute impromptu speaking challenge with a supportive peer audience and zero entry fees.'
              : 'Pick your discipline and preferred circle cadence to get started—100% free.'}
          </p>

          {submittedEntry ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl border border-[var(--color-tertiary)] bg-[var(--color-surface-elevated)] p-6"
            >
              <div className="flex items-center gap-2.5 text-[18px] font-bold text-[var(--color-primary)]">
                <CheckCircle2 className="h-5 w-5 text-[var(--color-tertiary)]" aria-hidden="true" />
                <span>You&apos;re in, {submittedEntry.name}!</span>
              </div>
              <p className="mt-2 text-[15px] leading-[1.6] text-[var(--color-secondary)]">
                Your {submittedEntry.track} request for{' '}
                <strong className="text-[var(--color-primary)]">{submittedEntry.discipline}</strong>{' '}
                ({submittedEntry.preferredCircle} circle) has been saved locally.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                    `Hi InteractUp! I'm ${submittedEntry.name} (${submittedEntry.discipline}, ${submittedEntry.preferredCircle} circle) registering for ${submittedEntry.track}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[var(--color-btn-primary-bg)] px-5 py-2.5 text-[14px] font-semibold text-[var(--color-btn-primary-fg)] hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-[var(--color-border-strong)] px-5 py-2.5 text-[14px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface)] cursor-pointer"
                >
                  Back to home
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
              {isCompetition && (
                <div className="rounded-xl bg-[var(--color-surface-elevated)] px-4 py-3 text-[13px] font-medium text-[var(--color-secondary)]">
                  Selected event:{' '}
                  <strong className="text-[var(--color-primary)]">
                    Impromptu debates &amp; stage presence
                  </strong>
                </div>
              )}

              <div>
                <label
                  htmlFor="join-name"
                  className="block text-[14px] font-semibold text-[var(--color-primary)]"
                >
                  Full name
                </label>
                <input
                  id="join-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'join-name-error' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-neutral)] px-3.5 text-[15px] text-[var(--color-primary)] focus:border-[var(--color-tertiary)] focus:outline-none"
                />
                {errors.name && (
                  <p
                    id="join-name-error"
                    role="alert"
                    className="mt-1.5 text-[13px] font-medium text-[var(--color-error)]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="join-email"
                  className="block text-[14px] font-semibold text-[var(--color-primary)]"
                >
                  Email address
                </label>
                <input
                  id="join-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'join-email-error' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-neutral)] px-3.5 text-[15px] text-[var(--color-primary)] focus:border-[var(--color-tertiary)] focus:outline-none"
                />
                {errors.email && (
                  <p
                    id="join-email-error"
                    role="alert"
                    className="mt-1.5 text-[13px] font-medium text-[var(--color-error)]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="join-discipline"
                  className="block text-[14px] font-semibold text-[var(--color-primary)]"
                >
                  Discipline
                </label>
                <select
                  id="join-discipline"
                  name="discipline"
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-neutral)] px-3.5 text-[15px] text-[var(--color-primary)] focus:border-[var(--color-tertiary)] focus:outline-none"
                >
                  {DISCIPLINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="block text-[14px] font-semibold text-[var(--color-primary)]">
                  Preferred circle
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {(['Weekly', 'Monthly'] as const).map((option) => {
                    const active = preferredCircle === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPreferredCircle(option)}
                        className={`min-h-[46px] rounded-[10px] border px-4 py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--color-tertiary)] bg-[var(--color-surface-elevated)] text-[var(--color-tertiary)]'
                            : 'border-[var(--color-border)] bg-[var(--color-neutral)] text-[var(--color-secondary)] hover:border-[var(--color-border-strong)]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <button
                type="submit"
                className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--color-btn-primary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.98] cursor-pointer"
              >
                {isCompetition ? 'Complete registration' : 'Join free'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
