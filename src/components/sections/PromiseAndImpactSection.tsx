import { Award, Briefcase, Compass, Mic2, Rocket } from 'lucide-react';
import { IMPACT_METRICS, WORK_PROMISE_TRACKS } from '../../data/interactupData';
import { Button } from '../ui/Button';
import { CountUp, MaskRise, ScrambleDecode, WordStagger } from '../motion/TextEffects';

interface PromiseAndImpactSectionProps {
  onApplyCompetition: () => void;
}

export function PromiseAndImpactSection({ onApplyCompetition }: PromiseAndImpactSectionProps) {
  return (
    <section
      id="promise"
      className="theme-surface relative z-10 w-full bg-[var(--color-surface)] px-5 py-20 md:px-10 lg:px-14 border-b-2 border-[var(--color-border-strong)]"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Split Competitions + Work Promise */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Active Competitions Panel */}
          <div className="theme-surface lg:col-span-5 flex flex-col justify-between rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-7 shadow-[var(--shadow-cutout-lg)]">
            <div>
              <div className="flex justify-center lg:justify-start">
                <ScrambleDecode
                  text="ACTIVE COMPETITIONS"
                  className="inline-flex items-center rounded-[4px] border-2 border-[var(--color-error)] bg-[var(--color-surface)] px-3.5 py-1.5 type-badge uppercase text-[var(--color-error)]"
                />
              </div>

              <WordStagger
                text="DON'T JUST WATCH. JUMP IN!"
                className="mt-5 type-h2 uppercase text-[var(--color-primary)]"
              />

              <div className="theme-surface mt-6 rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#0F172A] bg-[#FDE047] px-3 py-1 type-badge text-[11px] uppercase text-[#0F172A]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  ACTIVE COMPETITION
                </span>

                <h3 className="mt-4 type-h4 uppercase text-[var(--color-primary)]">
                  IMPROMPTU DEBATES &amp; STAGE PRESENCE
                </h3>

                <p className="mt-3 text-[15px] leading-[1.6] text-[var(--color-secondary)]">
                  Ditch the stage fright! Register for this quick, fun impromptu speaking
                  challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your
                  certified winner badge. 100% friendly and supportive.
                </p>

                <div className="mt-6 flex justify-center">
                  <Button
                    variant="bouncy"
                    onClick={onApplyCompetition}
                    icon={<Mic2 className="h-4 w-4" aria-hidden="true" />}
                  >
                    APPLY NOW &amp; REGISTER
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-muted)]">
              <span>100% Friendly Format</span>
              <span className="text-[var(--color-primary)]">Certified Winner Badge</span>
            </div>
          </div>

          {/* Our Work Promise */}
          <div className="theme-surface lg:col-span-7 rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-cutout-lg)]">
            <span className="type-badge uppercase text-[var(--color-muted)]">OUR WORK PROMISE</span>
            <h2 className="mt-2 type-h2 uppercase text-[var(--color-primary)]">
              DEVELOPMENT &amp; HAPPINESS
            </h2>
            <p className="mt-2 max-w-[58ch] text-[16px] leading-[1.6] text-[var(--color-secondary)]">
              Dedicated pathways built to accelerate career readiness, real-world execution, and
              authentic growth for every member.
            </p>

            <div className="mt-6 flex flex-col gap-4">
              {WORK_PROMISE_TRACKS.map((track, idx) => {
                const badgeBg =
                  track.accentColor === 'success'
                    ? 'bg-[#10B981] text-[#0F172A]'
                    : track.accentColor === 'tertiary'
                    ? 'bg-[#5B21B6] text-white'
                    : 'bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-fg)]';

                return (
                  <MaskRise key={track.id} delay={idx * 0.08} duration={0.85}>
                    <div className="theme-surface rounded-[4px] border-2 border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 transition-colors duration-200 hover:border-[var(--color-border-strong)]">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1 type-badge text-[11px] uppercase ${badgeBg}`}
                        >
                          {track.id === 'students' && <Compass className="h-3.5 w-3.5" aria-hidden="true" />}
                          {track.id === 'professionals' && (
                            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {track.id === 'startups' && <Rocket className="h-3.5 w-3.5" aria-hidden="true" />}
                          {track.audience}
                        </span>
                      </div>

                      <h3 className="mt-3 font-[Montserrat] text-[16px] font-black uppercase tracking-tight text-[var(--color-primary)]">
                        {track.headline}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--color-secondary)]">
                        {track.description}
                      </p>
                    </div>
                  </MaskRise>
                );
              })}
            </div>
          </div>
        </div>

        {/* 8-Item Impact Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((item) => (
            <div
              key={item.id}
              className="theme-surface rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-cutout)]"
            >
              <div className="font-[Montserrat] text-[26px] font-black leading-tight tracking-tight text-[var(--color-primary)]">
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
