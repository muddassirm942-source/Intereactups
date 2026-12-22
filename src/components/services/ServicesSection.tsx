import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { ImageSlot } from '../ui/ImageSlot';
import { Button } from '../ui/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './ServicesSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export interface ServiceIndexItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  description: string;
  imageId: string;
  desktopSrc: string;
  mobileSrc: string;
}

const SERVICE_ROWS: ServiceIndexItem[] = [
  {
    id: 'mind-nutrients',
    index: '01',
    title: 'Mind Nutrients',
    tag: 'Valuations, AI & Strategy',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    imageId: 'service-01',
    desktopSrc: '/services/service-01.webp',
    mobileSrc: '/services/service-01-mobile.webp',
  },
  {
    id: 'live-projects-ecosystem',
    index: '02',
    title: 'Live Projects',
    tag: 'Audits, Research & Corporate',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    imageId: 'service-02',
    desktopSrc: '/services/service-02.webp',
    mobileSrc: '/services/service-02-mobile.webp',
  },
  {
    id: 'inspiretalk-leadership',
    index: '03',
    title: 'InspireTalk (Leadership)',
    tag: 'Leaders & Founders',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    imageId: 'service-03',
    desktopSrc: '/services/service-03.webp',
    mobileSrc: '/services/service-03-mobile.webp',
  },
  {
    id: 'theatre-group',
    index: '04',
    title: 'Theatre Group',
    tag: 'Stage Acting & Expression',
    description:
      'Expressive voice projection, stage presence, storytelling, and dramatic improvisation built to transform nervous speakers into commanding performers.',
    imageId: 'service-04',
    desktopSrc: '/services/service-04.webp',
    mobileSrc: '/services/service-04-mobile.webp',
  },
  {
    id: 'linkedin-branding',
    index: '05',
    title: 'LinkedIn Personal Branding',
    tag: 'Profile & Audience Growth',
    description:
      'Structured profile positioning and audience-growth playbook to accelerate professional reach, inbound opportunities, and authentic networking.',
    imageId: 'service-05',
    desktopSrc: '/services/service-05.webp',
    mobileSrc: '/services/service-05-mobile.webp',
  },
  {
    id: 'blueprint-syndicate',
    index: '06',
    title: 'Blueprint Syndicate',
    tag: 'Build & Test New Ideas',
    description:
      'Collaborative venture lab where builders co-create business ideas, assemble cross-disciplinary founding teams, and co-lead startup projects.',
    imageId: 'service-06',
    desktopSrc: '/services/service-06.webp',
    mobileSrc: '/services/service-06-mobile.webp',
  },
  {
    id: 'corporate-collaborations',
    index: '07',
    title: 'Corporate Collaborations & Competitions',
    tag: 'PAN-INDIA TRACK',
    description: 'Custom corporate collaborations, case leagues & managed competitions.',
    imageId: 'service-07',
    desktopSrc: '/services/service-07.webp',
    mobileSrc: '/services/service-07-mobile.webp',
  },
];

interface ServicesSectionProps {
  onSelectService: (service: { title: string; description: string }) => void;
}

/**
 * Sticky-Scroll Service Index (Tier A):
 * - Desktop (1440px): 40% sticky left heading (`top: 96px`) + 60% right hairline-divided rows.
 * - One row open at a time; click or hover on desktop, tap accordion on mobile.
 * - Full keyboard accordion support (Tab, Enter, Space, ArrowUp, ArrowDown).
 * - Reduced motion fallback: 200ms fade only.
 */
export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [openId, setOpenId] = useState<string | null>(SERVICE_ROWS[0].id);
  const [displayIndex, setDisplayIndex] = useState<string>(SERVICE_ROWS[0].index);
  const [isDesktop, setIsDesktop] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const sectionRef = useRef<HTMLElement>(null);
  const rowsListRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // 300ms digit tick when the active row index changes
  useEffect(() => {
    const activeRow = SERVICE_ROWS.find((r) => r.id === openId);
    if (!activeRow) return;
    if (reduced) {
      setDisplayIndex(activeRow.index);
      return;
    }
    const targetNum = parseInt(activeRow.index, 10);
    const startNum = parseInt(displayIndex, 10) || 1;
    if (startNum === targetNum) return;

    const startTime = performance.now();
    const duration = 300;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      const val = Math.round(startNum + (targetNum - startNum) * p);
      setDisplayIndex(String(val).padStart(2, '0'));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [openId, reduced]);

  // Tier B: Scroll-linked row entrance on desktop only (scale 0.94 -> 1.0, 80ms stagger, scrubbed)
  useGSAP(
    () => {
      if (reduced || !isDesktop || !rowsListRef.current) return;
      const rows = rowsListRef.current.querySelectorAll('[data-service-row]');
      if (!rows.length) return;

      gsap.fromTo(
        rows,
        { scale: 0.94, opacity: 0.45 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: rowsListRef.current,
            start: 'top 88%',
            end: 'bottom 78%',
            scrub: 0.5,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reduced, isDesktop] }
  );

  const handleImagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !isDesktop || e.pointerType === 'touch') return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(target, {
      rotateY: nx * 4,
      rotateX: -ny * 4,
      duration: 0.45,
      ease: 'power3.out',
      transformPerspective: 900,
    });
  };

  const handleImagePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !isDesktop) return;
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.55,
      ease: 'power3.out',
    });
  };

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = (idx + 1) % SERVICE_ROWS.length;
      setOpenId(SERVICE_ROWS[nextIdx].id);
      triggerRefs.current[nextIdx]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIdx = (idx - 1 + SERVICE_ROWS.length) % SERVICE_ROWS.length;
      setOpenId(SERVICE_ROWS[prevIdx].id);
      triggerRefs.current[prevIdx]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="initiatives"
      className={`${styles.section} pt-20 px-5 md:px-10 lg:px-14`}
    >
      <div className="mx-auto max-w-[1280px] pb-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-14">
          {/* Left Column (~40% width, sticky at 96px on desktop) */}
          <div className={`${styles.stickyColumn} w-full lg:w-[40%]`}>
            <span className="font-[Montserrat] text-[12px] font-extrabold uppercase tracking-[0.12em] text-[var(--color-tertiary)]">
              Services
            </span>
            <h2 className={`${styles.displayHeading} mt-3 uppercase`}>
              Services
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.65] text-[var(--color-secondary)]">
              From conquering stage fear and financial valuation to live industry projects and
              global exchanges—every initiative is built for holistic growth.
            </p>
            <div className="mt-6 hidden lg:flex items-baseline gap-3">
              <span className="font-[Montserrat] text-[42px] font-black leading-none tracking-tight text-[var(--color-tertiary)] tabular-nums">
                {displayIndex}
              </span>
              <span className="font-mono text-[12px] uppercase tracking-widest text-[var(--color-muted)]">
                / 0{SERVICE_ROWS.length} Active Index
              </span>
            </div>
          </div>

          {/* Right Column (~60% width, hairline-divided accordion rows) */}
          <div
            ref={rowsListRef}
            className="w-full lg:w-[60%]"
            role="region"
            aria-label="InteractUp Services"
          >
            {SERVICE_ROWS.map((row, idx) => {
              const isOpen = openId === row.id;
              const panelId = `service-panel-${row.id}`;
              const triggerId = `service-trigger-${row.id}`;

              return (
                <div
                  key={row.id}
                  data-service-row={row.id}
                  className={styles.row}
                  onMouseEnter={() => {
                    if (isDesktop) setOpenId(row.id);
                  }}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(row.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={styles.rowTrigger}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-6">
                      <span className={styles.rowIndex}>{row.index}</span>
                      <span className="truncate font-[Montserrat] text-[17px] md:text-[21px] font-black tracking-tight text-[var(--color-primary)]">
                        {row.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-[Inter] text-[11px] font-semibold text-[var(--color-secondary)]">
                        {row.tag}
                      </span>
                      <span className={styles.openIndicator} data-open={isOpen}>
                        <span>Open</span>
                        <Plus className={`${styles.openGlyph} h-4 w-4`} aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen}
                    className={styles.panelShell}
                  >
                    <div className={styles.panelInner}>
                      <div className={styles.desktopSplit}>
                        {/* Photo Panel: 4:3 desktop, 4:5 mobile, sits above title on mobile */}
                        <div
                          className={styles.imagePane}
                          onPointerMove={handleImagePointerMove}
                          onPointerLeave={handleImagePointerLeave}
                        >
                          <ImageSlot
                            id={row.imageId}
                            label={row.title}
                            src={row.desktopSrc}
                            srcSet={`${row.mobileSrc} 480w, ${row.desktopSrc} 800w`}
                            sizes="(max-width: 767px) 92vw, 340px"
                            width={isDesktop ? 800 : 480}
                            height={600}
                            loading={idx < 2 ? 'eager' : 'lazy'}
                            aspectRatio={isDesktop ? '4 / 3' : '4 / 5'}
                            reveal="wipe-left"
                            active={isOpen}
                            isOpen={isOpen}
                            disableParallax={!isDesktop}
                          />
                        </div>

                        {/* Title Mask Rise + Delayed Description Fade + CTA */}
                        <div className="flex flex-col justify-between">
                          <div>
                            <span className="mb-2 inline-flex sm:hidden items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 font-[Inter] text-[11px] font-semibold text-[var(--color-secondary)]">
                              {row.tag}
                            </span>

                            <div className={styles.titleMask}>
                              <h3
                                className={`${styles.titleRise} font-[Montserrat] text-[20px] md:text-[24px] font-black leading-tight text-[var(--color-primary)]`}
                              >
                                {row.title}
                              </h3>
                            </div>

                            <p
                              className={`${styles.descriptionReveal} mt-3 text-[15px] leading-[1.6] text-[var(--color-secondary)]`}
                            >
                              {row.description}
                            </p>
                          </div>

                          <div className={`${styles.descriptionReveal} mt-5`}>
                            <Button
                              variant="arrow-reveal"
                              onClick={() =>
                                onSelectService({ title: row.title, description: row.description })
                              }
                              icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                              className="px-2 min-h-[44px]"
                            >
                              Explore {row.index}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tier B: Slow horizontal marquee strip at 8% opacity, pauses on hover & reduced motion */}
      <div aria-hidden="true" className={styles.marqueeWrap}>
        <div className={styles.marqueeTrack}>
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="font-[Montserrat] text-[36px] md:text-[48px] font-black uppercase tracking-tight text-[var(--color-primary)]"
            >
              INTERACTUP
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
