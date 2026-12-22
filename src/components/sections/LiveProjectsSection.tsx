import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { LIVE_PROJECT_TRACKS, type LiveProjectTrack } from '../../data/interactupData';
import { VideoSlot } from '../ui/VideoSlot';
import { MaskRise } from '../motion/TextEffects';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface LiveProjectsSectionProps {
  onExploreTrack: (track: LiveProjectTrack) => void;
  onMeetCommittees: () => void;
}

/**
 * Live Projects Section ("Hands-on live projects beyond textbooks"):
 * Single-surface cards with sentence-case headings and Match Cut transitions.
 */
export function LiveProjectsSection({
  onExploreTrack,
  onMeetCommittees,
}: LiveProjectsSectionProps) {
  const [activeId, setActiveId] = useState<string>(LIVE_PROJECT_TRACKS[0].id);
  const detailRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const activeTrack =
    LIVE_PROJECT_TRACKS.find((t) => t.id === activeId) ?? LIVE_PROJECT_TRACKS[0];

  const handleSelectTrack = (nextId: string) => {
    if (nextId === activeId) return;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (doc.startViewTransition && !reduced) {
      doc.startViewTransition(() => {
        setActiveId(nextId);
      });
    } else {
      setActiveId(nextId);
      if (detailRef.current && !reduced) {
        gsap.fromTo(
          detailRef.current,
          { opacity: 0.4, scale: 0.98, y: 8 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out' }
        );
      }
    }
  };

  return (
    <section
      id="live-projects"
      className="theme-surface relative z-10 w-full bg-[var(--color-neutral)] px-5 py-20 md:px-8 border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Featured Track Preview */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-secondary)]">
                <Briefcase className="h-3.5 w-3.5 text-[var(--color-tertiary)]" aria-hidden="true" />
                Live projects &amp; real-world execution
              </span>
              {/* // TODO: verify stat (45+ cities) */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--color-tertiary)]" aria-hidden="true" />
                Pan-India reach
              </span>
            </div>

            <h2 className="mt-5 type-h2 text-[var(--color-primary)]">
              Hands-on live projects beyond textbooks
            </h2>

            <MaskRise delay={0.08} duration={0.7}>
              <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.6] text-[var(--color-secondary)]">
                Bridging academics and the real corporate world—our vetted pan-India cohorts of
                multidisciplinary student leaders across all branches execute structured on-ground
                assignments across Indian cities.
              </p>
            </MaskRise>

            {/* Single-Surface Match Cut Card */}
            <div
              ref={detailRef}
              style={{ viewTransitionName: 'live-project-stage' }}
              className="theme-surface mt-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-cutout)]"
            >
              <div className="mb-5">
                <VideoSlot
                  id="project-01"
                  webmSrc="/project-01.webm"
                  mp4Src="/project-01.mp4"
                  posterSrc="/project-01-poster.webp"
                  label={`Field execution snapshot — ${activeTrack.title}`}
                  aspectRatio="16 / 9"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-tertiary)]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeTrack.badgeLabel}
                </span>
                <span className="text-[12px] font-medium text-[var(--color-muted)]">
                  {activeTrack.cohortTag}
                </span>
              </div>

              <h3 className="mt-4 type-h3 text-[var(--color-primary)]">{activeTrack.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--color-secondary)]">
                {activeTrack.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeTrack.cities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-secondary)]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onExploreTrack(activeTrack)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[var(--color-btn-primary-bg)] px-6 py-3 text-[14px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.97] cursor-pointer"
              >
                Explore live project collaborations
              </button>
              <button
                type="button"
                onClick={onMeetCommittees}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-[var(--color-border-strong)] px-6 py-3 text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface)] active:scale-[0.97] cursor-pointer"
              >
                Meet national committees
              </button>
            </div>
          </div>

          {/* Right Track Selector List */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
              <h3 className="text-[14px] font-semibold text-[var(--color-primary)]">
                Past &amp; active live project tracks
              </h3>
              <span className="text-[12px] font-medium text-[var(--color-muted)]">
                Select track
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-3" role="listbox" aria-label="Live project tracks">
              {LIVE_PROJECT_TRACKS.map((track) => {
                const selected = track.id === activeId;
                return (
                  <button
                    key={track.id}
                    role="option"
                    aria-selected={selected}
                    onClick={() => handleSelectTrack(track.id)}
                    className={`theme-surface min-h-[68px] w-full rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                      selected
                        ? 'border-[var(--color-tertiary)] bg-[var(--color-surface)] shadow-[var(--shadow-cutout)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)]/70 hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-[var(--font-display)] text-[15px] font-bold text-[var(--color-primary)]">
                          {track.title}
                        </div>
                        <div className="mt-1 text-[13px] leading-[1.45] text-[var(--color-muted)]">
                          {track.subtitle}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          selected
                            ? 'bg-[var(--color-surface-elevated)] text-[var(--color-tertiary)]'
                            : 'bg-[var(--color-surface-elevated)] text-[var(--color-muted)]'
                        }`}
                      >
                        {track.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
