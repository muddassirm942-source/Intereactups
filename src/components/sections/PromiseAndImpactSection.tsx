import { ArrowRight, Award, Briefcase, Compass, Mic2, Rocket } from 'lucide-react';
import { IMPACT_METRICS, WORK_PROMISE_TRACKS } from '../../data/interactupData';
import { CountUp, MaskRise } from '../motion/TextEffects';

interface PromiseAndImpactSectionProps {
  onApplyCompetition: () => void;
}

export function PromiseAndImpactSection({ onApplyCompetition }: PromiseAndImpactSectionProps) {
  return (
    <section
      id="promise"
      className="theme-surface relative z-10 w-full bg-[var(--color-neutral)] px-5 py-20 md:px-8 border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Split Competitions + Development & Happiness */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Competition Block — single surface, single 1px border */}
          <div className="theme-surface lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-cutout)] transition-transform duration-300 hover:-translate-y-1">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-tertiary)]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Active competition
              </span>

              <h2 className="mt-4 type-h2 text-[var(--color-primary)]">
                Don&apos;t just watch. Jump in!
              </h2>

              <h3 className="mt-5 type-h4 text-[var(--color-primary)]">
                Impromptu debates &amp; stage presence
              </h3>

              <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--color-secondary)]">
                Ditch the stage fright! Register for this quick, fun impromptu speaking challenge.
                Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner
                badge. 100% friendly and supportive.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onApplyCompetition}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[var(--color-btn-primary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.97] cursor-pointer"
                >
                  <Mic2 className="h-4 w-4" aria-hidden="true" />
                  Apply now &amp; register
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-[13px] font-medium text-[var(--color-muted)]">
              <span>100% friendly format</span>
              <span className="text-[var(--color-secondary)]">Certified winner badge</span>
            </div>
          </div>

          {/* Leadership & Work Promise — single surface, flat inner rows */}
          <div className="theme-surface lg:col-span-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-cutout)]">
            <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-tertiary)]">
              Our work promise
            </span>
            <h2 className="mt-2 type-h2 text-[var(--color-primary)]">
              Development &amp; Happiness
            </h2>
            <p className="mt-2 max-w-[58ch] text-[16px] leading-[1.6] text-[var(--color-secondary)]">
              Leadership, careers &amp; real execution built to accelerate readiness and authentic
              growth for every member.
            </p>

            <div className="mt-6 flex flex-col gap-4">
              {WORK_PROMISE_TRACKS.map((track, idx) => (
                <MaskRise key={track.id} delay={idx * 0.06} duration={0.65}>
                  <div className="rounded-xl bg-[var(--color-surface-elevated)] p-5">
                    <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--color-tertiary)]">
                      {track.id === 'students' && <Compass className="h-3.5 w-3.5" aria-hidden="true" />}
                      {track.id === 'professionals' && (
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {track.id === 'startups' && <Rocket className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{track.audience}</span>
                    </div>

                    <h3 className="mt-2 type-h4 text-[var(--color-primary)]">
                      {track.id === 'students'
                        ? 'Leadership, careers & real execution'
                        : track.headline.charAt(0) + track.headline.slice(1).toLowerCase()}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--color-secondary)]">
                      {track.description}
                    </p>
                  </div>
                </MaskRise>
              ))}
            </div>
          </div>
        </div>

        {/* Impact Grid — single surface per tile */}
        {/* // TODO: verify stat values (6,000+ / 45+) with InteractUp team */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((item) => (
            <div
              key={item.id}
              className="theme-surface rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="font-[var(--font-display)] text-[24px] font-bold leading-tight tracking-tight text-[var(--color-primary)]">
                {typeof item.value === 'number' ? (
                  <CountUp to={item.value} suffix={item.suffix} />
                ) : (
                  <span>{item.staticLabel}</span>
                )}
              </div>
              <div className="mt-1.5 text-[14px] leading-[1.45] text-[var(--color-muted)]">
                {item.subtitle}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
