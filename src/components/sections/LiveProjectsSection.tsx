import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { LIVE_PROJECT_TRACKS, type LiveProjectTrack } from '../../data/interactupData';
import { Button } from '../ui/Button';
import { VideoSlot } from '../ui/VideoSlot';
import { MaskRise, WordStagger } from '../motion/TextEffects';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface LiveProjectsSectionProps {
  onExploreTrack: (track: LiveProjectTrack) => void;
  onMeetCommittees: () => void;
}

/**
 * Live Projects Section ("Hands-On Live Projects Beyond Textbooks"):
 * Implements Match Cut transition using the View Transitions API with a GSAP
 * scale-and-fade morph fallback when switching project tracks.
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
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
    }
  };

  return (
    <section
      id="live-projects"
      className="theme-surface relative z-10 w-full bg-[var(--color-surface)] px-5 py-20 md:px-10 lg:px-14 border-b-2 border-[var(--color-border-strong)]"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Featured Track Preview (Match Cut target) */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] px-3 py-1.5 type-badge text-[11px] uppercase text-[var(--color-primary)]">
                <Briefcase className="h-3.5 w-3.5 text-[var(--color-tertiary)]" aria-hidden="true" />
                LIVE PROJECTS &amp; REAL-WORLD EXECUTION
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-success)] bg-[var(--color-surface-elevated)] px-3 py-1 type-badge text-[11px] uppercase text-[var(--color-primary)]">
                <MapPin className="h-3 w-3 text-[var(--color-success)]" aria-hidden="true" />
                Pan-India Reach (45+ Cities)
              </span>
            </div>

            <WordStagger
              text="HANDS-ON LIVE PROJECTS BEYOND TEXTBOOKS"
              className="mt-5 type-h2 uppercase text-[var(--color-primary)]"
            />

            <MaskRise delay={0.1} duration={0.85}>
              <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--color-secondary)]">
                Bridging academics and the real corporate world—our vetted pan-India cohorts of
                multidisciplinary student leaders across all branches execute structured on-ground
                assignments across Indian cities.
              </p>
            </MaskRise>

            {/* Match Cut Shared Element Card */}
            <div
              ref={detailRef}
              style={{ viewTransitionName: 'live-project-stage' }}
              className="theme-surface mt-8 rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-6 shadow-[var(--shadow-cutout-lg)]"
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
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-success)] bg-[var(--color-surface)] px-3 py-1 type-badge text-[11px] text-[var(--color-primary)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-success)]" aria-hidden="true" />
                  {activeTrack.badgeLabel}
                </span>
                <span className="text-[12px] font-semibold text-[var(--color-muted)]">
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
                    className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-[12px] font-semibold text-[var(--color-primary)]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                variant="fast-forward"
                onClick={() => onExploreTrack(activeTrack)}
              >
                EXPLORE LIVE PROJECT COLLABORATIONS
              </Button>
              <Button variant="arrow-shift" onClick={onMeetCommittees}>
                MEET NATIONAL COMMITTEES
              </Button>
            </div>
          </div>

          {/* Right Track Selector List */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border-b-2 border-[var(--color-border-strong)] pb-3">
              <h3 className="font-[Montserrat] text-[14px] font-extrabold uppercase tracking-[0.02em] text-[var(--color-primary)]">
                Past &amp; Active Live Project Tracks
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
                    className={`theme-surface min-h-[68px] w-full rounded-[4px] border-2 p-4 text-left transition-all duration-200 cursor-pointer ${
                      selected
                        ? 'border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-[var(--shadow-cutout-accent)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface-elevated)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-[Montserrat] text-[15px] font-black text-[var(--color-primary)]">
                          {track.title}
                        </div>
                        <div className="mt-1 text-[13px] leading-[1.4] text-[var(--color-muted)]">
                          {track.subtitle}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                          track.status === 'Past Live Project'
                            ? 'bg-[var(--color-surface)] text-[var(--color-primary)] border border-[var(--color-success)]'
                            : 'bg-[#5B21B6]/15 text-[var(--color-tertiary)] border border-[var(--color-tertiary)]'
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
