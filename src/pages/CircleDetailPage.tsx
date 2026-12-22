import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import type { CircleDetail } from '../data/circlesData';

interface CircleDetailPageProps {
  circle: CircleDetail;
  onNavigate: (path: string) => void;
}

/**
 * Dedicated Circle Detail Page (`/circles/:id`).
 * Shows what the circle is, its discipline coverage, schedule placeholder, and "Join this circle".
 */
export function CircleDetailPage({ circle, onNavigate }: CircleDetailPageProps) {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--color-neutral)] px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[820px]">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--color-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </button>

        <article className="mt-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-10 shadow-[var(--shadow-cutout)]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-tertiary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-tertiary)]" aria-hidden="true" />
              {circle.cadence} circle
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-muted)]">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {circle.schedule}
            </span>
          </div>

          <h1 className="mt-4 type-h2 text-[var(--color-primary)]">{circle.title}</h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[var(--color-secondary)]">
            {circle.description}
          </p>

          <div className="mt-7">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]">
              Open to all disciplines
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {circle.disciplines.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-secondary)]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(`/join?circle=${circle.cadence}`)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[var(--color-btn-primary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.97] cursor-pointer"
            >
              Join this circle
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-[var(--color-border-strong)] px-6 py-3 text-[15px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
            >
              Explore other circles
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}
