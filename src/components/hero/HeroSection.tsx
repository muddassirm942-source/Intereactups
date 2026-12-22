import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLenis } from 'lenis/react';
import { ArrowRight, Globe, Mic2, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas3D = lazy(() => import('./HeroCanvas3D'));

const HERO_HEADLINE =
  "You don't have to be great to start, but you have to start to be great.";

const DISCIPLINE_CHIPS = [
  'Engineering',
  'Medical',
  'Law',
  'Management',
  'Commerce',
  'Arts & Sciences',
  'Working professionals',
  'Founders',
];

const CIRCLE_TILES = [
  {
    slug: 'weekly-speaking',
    icon: Mic2,
    title: 'Weekly · Public Speaking',
    line: 'Live speaking prompts and peer feedback.',
  },
  {
    slug: 'stage-fear-lab',
    icon: Sparkles,
    title: '100% Free · Stage Fear Lab',
    line: 'Supportive cohorts with zero fees.',
  },
  {
    slug: 'global-meets',
    icon: Globe,
    title: 'Monthly · Global Meets',
    line: 'Connect with speakers across campuses.',
  },
];

interface HeroSectionProps {
  heroRevealActive: boolean;
  onFirst3DFrame: () => void;
  onJoinFree: () => void;
  onOpenCircle: (slug: string) => void;
}

/**
 * Editorial Hackathon Hero:
 * - Two-line sentence-case headline (no underlines, no all-caps)
 * - Solid primary "Join free" -> /join and ghost secondary "Explore circles"
 * - Lazy-loaded 3D shape with static fallback on reduced motion or low-power devices
 * - Single 16px-radius Connect Circle card with feathered video and equal-height circle links
 */
export function HeroSection({
  heroRevealActive,
  onFirst3DFrame,
  onJoinFree,
  onOpenCircle,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const staggerRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const reduced = useReducedMotion();
  const { isDark } = useTheme();
  const [heroInView, setHeroInView] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  // Sync normalized scroll progress (0..1+) into 3D sculpture without re-rendering React
  useLenis(({ scroll }) => {
    const vh = window.innerHeight || 900;
    scrollRef.current = Math.max(0, Math.min(1.5, scroll / vh));
  });

  const isLowPower = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const cores = navigator.hardwareConcurrency ?? 8;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return Boolean(conn?.saveData) || cores < 2 || mem < 2;
  }, []);

  const skip3D = reduced || isLowPower;

  useEffect(() => {
    const id = window.setTimeout(onFirst3DFrame, skip3D ? 80 : 450);
    return () => clearTimeout(id);
  }, [onFirst3DFrame, skip3D]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video || videoFailed) return;
    if (reduced || !heroInView) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Poster remains visible if autoplay is blocked
      });
    }
  }, [heroInView, reduced, videoFailed]);

  // Fade-up on load (~400ms, staggered) + headline letter pop-in wave (45ms stagger, 400ms each)
  useGSAP(
    () => {
      const container = staggerRef.current;
      if (!container) return;
      const items = container.querySelectorAll('[data-hero-stagger]');
      const letters = container.querySelectorAll('.hero-letter');

      if (reduced) {
        gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' });
        gsap.set(letters, { opacity: 1, y: 0, scale: 1, clearProps: 'transform' });
        return;
      }

      if (!heroRevealActive) {
        gsap.set(items, { opacity: 1, y: 10 });
        gsap.set(letters, { opacity: 0.92, y: 10, scale: 0.92 });
        return;
      }

      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power3.out',
      });

      gsap.fromTo(
        letters,
        { opacity: 0.85, y: 12, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.04,
          ease: 'back.out(1.6)',
        }
      );

      // Scroll-linked gentle wave when scrolling down from hero
      gsap.to(letters, {
        y: -4,
        stagger: 0.015,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });
    },
    { scope: sectionRef, dependencies: [heroRevealActive, reduced] }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (skip3D || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  };

  const handleExploreCircles = () => {
    document.getElementById('connect-circle-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className="theme-surface relative flex min-h-[calc(100dvh-72px)] w-full flex-col justify-center overflow-x-clip bg-[var(--color-neutral)] px-5 py-10 md:px-8 lg:py-14 border-b border-[var(--color-border)]"
    >
      {/* Lazy-loaded 3D visual or static geometric fallback on reduced motion / low-power devices */}
      {skip3D ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 78% 45%, rgba(16, 185, 129, 0.14) 0%, transparent 48%)',
          }}
        />
      ) : (
        <Suspense fallback={null}>
          <HeroCanvas3D
            pointer={pointerRef}
            scrollRef={scrollRef}
            reducedMotion={reduced}
            isDark={isDark}
            paused={!heroInView}
            onFirstFrame={onFirst3DFrame}
          />
        </Suspense>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: 'var(--color-hero-scrim)' }}
      />

      <div
        ref={staggerRef}
        className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div data-hero-stagger className="mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--color-tertiary)]" aria-hidden="true" />
              Free global community
            </span>
          </div>

          <h1
            data-hero-stagger
            aria-label={HERO_HEADLINE}
            className="type-display max-w-[26ch] text-[var(--color-primary)]"
          >
            {HERO_HEADLINE.split(' ').map((word, wIdx, arr) => (
              <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch, cIdx) => (
                  <span
                    key={`${wIdx}-${cIdx}`}
                    aria-hidden="true"
                    className="hero-letter inline-block will-change-transform"
                  >
                    {ch}
                  </span>
                ))}
                {wIdx < arr.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
          </h1>

          <p
            data-hero-stagger
            className="mt-4 max-w-[54ch] text-[16px] md:text-[18px] leading-[1.6] text-[var(--color-secondary)]"
          >
            A free global public speaking and leadership community where people build stage
            confidence, real connections, and practical skills together.
          </p>

          <div data-hero-stagger className="mt-4 flex flex-wrap gap-2">
            {DISCIPLINE_CHIPS.map((label) => (
              <span
                key={label}
                className="rounded-full bg-[var(--color-surface)] px-3 py-1 text-[12px] font-medium text-[var(--color-muted)] border border-[var(--color-border)]"
              >
                {label}
              </span>
            ))}
          </div>

          {/* Primary & Secondary CTAs (visible without scrolling at 1440px and 390px) */}
          <div data-hero-stagger className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onJoinFree}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[var(--color-btn-primary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.97] cursor-pointer"
            >
              Join free
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={handleExploreCircles}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-[var(--color-border-strong)] bg-transparent px-6 py-3 text-[15px] font-semibold text-[var(--color-primary)] transition-colors duration-200 hover:bg-[var(--color-surface)] active:scale-[0.97] cursor-pointer"
            >
              Explore circles
            </button>
          </div>

          {/* // TODO: verify stat (replace qualitative line with verified member count if confirmed) */}
          <p
            data-hero-stagger
            className="mt-4 text-[13px] font-medium text-[var(--color-muted)]"
          >
            Students from every discipline · Zero fees.
          </p>
        </div>

        {/* Right Connect Circle Card — single surface, 16px radius, 1px border */}
        <div id="connect-circle-card" data-hero-stagger className="lg:col-span-5">
          <div className="theme-surface rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-cutout-lg)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1">
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--color-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-tertiary)]" aria-hidden="true" />
                Curated wellness circles · 10–12 peers
              </span>
            </div>

            {/* Blended video — no hard box, radial edge feather */}
            {/* // TODO: replace with verified real member video/photo if available */}
            <div
              className={`w-full aspect-video overflow-hidden ${
                isDark ? 'bg-transparent' : 'bg-[var(--color-surface-elevated)]'
              }`}
              style={{
                maskImage: 'radial-gradient(ellipse at center, #000 58%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse at center, #000 58%, transparent 100%)',
              }}
            >
              {videoFailed ? (
                <img
                  src="/hero-poster.webp"
                  alt="InteractUp speaking circle session"
                  className={`block h-full w-full object-cover ${
                    isDark ? 'brightness-[0.85]' : 'mix-blend-multiply'
                  }`}
                />
              ) : (
                <video
                  ref={heroVideoRef}
                  autoPlay={!reduced}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/hero-poster.webp"
                  aria-label="InteractUp speaking circle session"
                  onError={() => setVideoFailed(true)}
                  className={`block h-full w-full object-cover ${
                    isDark ? 'brightness-[0.85]' : 'mix-blend-multiply'
                  }`}
                >
                  <source src="/hero.webm" type="video/webm" />
                  <source
                    src="/hero.mp4"
                    type="video/mp4"
                    onError={() => setVideoFailed(true)}
                  />
                </video>
              )}
            </div>

            <div className="mt-4">
              <h2 className="type-h4 text-[var(--color-primary)]">
                Do you want to make friends?
              </h2>
              <p className="mt-1 text-[14px] leading-[1.55] text-[var(--color-secondary)]">
                Connect with genuine, supportive student builders in curated wellness circles.
              </p>
              <button
                type="button"
                onClick={() => onOpenCircle('connect-circle')}
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[var(--color-border-strong)] px-4 py-2 text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-elevated)] active:scale-[0.97] cursor-pointer"
              >
                Enter Connect Circle
                <ArrowRight className="h-4 w-4 text-[var(--color-tertiary)]" aria-hidden="true" />
              </button>
            </div>

            {/* Three equal-height ways-to-start circle links */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CIRCLE_TILES.map((tile) => {
                const Icon = tile.icon;
                return (
                  <button
                    key={tile.slug}
                    type="button"
                    onClick={() => onOpenCircle(tile.slug)}
                    className="flex h-full min-h-[44px] flex-col rounded-xl bg-[var(--color-surface-elevated)] p-3.5 text-left transition-transform duration-200 hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
                  >
                    <Icon className="h-4 w-4 text-[var(--color-tertiary)]" aria-hidden="true" />
                    <div className="mt-2.5 text-[13px] font-bold leading-snug text-[var(--color-primary)]">
                      {tile.title}
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[var(--color-muted)]">
                      {tile.line}
                    </p>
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
