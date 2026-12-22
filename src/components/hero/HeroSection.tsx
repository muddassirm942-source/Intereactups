import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Heart, MessageCircle, Sparkles, Users } from 'lucide-react';
import { Button } from '../ui/Button';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { WHATSAPP_URL } from '../../data/interactupData';

const HeroCanvas3D = lazy(() => import('./HeroCanvas3D'));

const HERO_TITLE =
  "YOU DON'T HAVE TO BE GREAT TO START, BUT YOU HAVE TO START TO BE GREAT.";
const HIGHLIGHT_WORDS = new Set(['GREAT', 'START']);

interface HeroSectionProps {
  heroRevealActive: boolean;
  onFirst3DFrame: () => void;
  onOpenCircleModal: () => void;
}

/**
 * Primary Hero:
 *  - Mounted underneath from t=0 so IntroTransition's arch window reveals the live DOM + WebGL.
 *  - Hero content timeline (1.20s..2.00s) starts ONLY after `heroRevealActive` becomes true
 *    (when the arch covers >= 90% of the viewport):
 *      1. Title: Word stagger
 *      2. Subtitle: Mask rise
 *      3. CTA: Fades in last
 */
export function HeroSection({
  heroRevealActive,
  onFirst3DFrame,
  onOpenCircleModal,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const { isDark } = useTheme();
  const [heroInView, setHeroInView] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Pause video when scrolled out of view or when prefers-reduced-motion is enabled
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video || videoFailed) return;
    if (reduced || !heroInView) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Ignore autoplay promise rejection; poster remains visible
      });
    }
  }, [heroInView, reduced, videoFailed]);

  useEffect(() => {
    // Fallback in case WebGL is unavailable in headless/software environments
    const id = window.setTimeout(onFirst3DFrame, 450);
    return () => clearTimeout(id);
  }, [onFirst3DFrame]);

  useGSAP(
    () => {
      const titleEl = titleRef.current;
      const subEl = subtitleRef.current;
      const ctaEl = ctaRef.current;
      if (!titleEl || !subEl || !ctaEl) return;

      const words = titleEl.querySelectorAll('.hero-word');

      if (reduced) {
        gsap.set([words, subEl, ctaEl], { opacity: 1, yPercent: 0, y: 0, clearProps: 'transform' });
        return;
      }

      if (!heroRevealActive) {
        gsap.set(words, { yPercent: 115, opacity: 0 });
        gsap.set(subEl, { yPercent: 105, opacity: 0 });
        gsap.set(ctaEl, { opacity: 0, y: 14 });
        return;
      }

      // 1.20s -> 2.00s choreographed inside the arch's final frame
      const tl = gsap.timeline();
      tl.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 0.48,
        stagger: 0.025,
        ease: 'power3.out',
      })
        .to(
          subEl,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.52,
            ease: 'power3.out',
          },
          0.16
        )
        .to(
          ctaEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            ease: 'power2.out',
          },
          0.44
        );
    },
    { scope: sectionRef, dependencies: [heroRevealActive, reduced] }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };

    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotateY: nx * 4,
        rotateX: -ny * 4,
        duration: 0.45,
        ease: 'power2.out',
        transformPerspective: 900,
      });
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    if (cardRef.current && !reduced) {
      gsap.to(cardRef.current, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="theme-surface relative flex min-h-[100dvh] w-full flex-col justify-center overflow-x-clip bg-[var(--color-neutral)] px-5 py-16 md:px-10 lg:px-14 border-b-2 border-[var(--color-border-strong)]"
    >
      {/* Lazy-loaded 3D WebGL Fluid Gradient & Physical Sculpture (pauses offscreen) */}
      <Suspense fallback={null}>
        <HeroCanvas3D
          pointer={pointerRef}
          reducedMotion={reduced}
          isDark={isDark}
          paused={!heroInView}
          onFirstFrame={onFirst3DFrame}
        />
      </Suspense>

      {/* Soft directional readability scrim protecting left editorial headline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: 'var(--color-hero-scrim)' }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Thesis */}
        <div className="lg:col-span-7">
          <div className="theme-surface mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 shadow-[3px_3px_0px_var(--color-border-strong)]">
            <Sparkles className="h-4 w-4 text-[var(--color-tertiary)]" aria-hidden="true" />
            <span className="type-badge uppercase text-[var(--color-primary)]">
              GLOBAL &amp; PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES
            </span>
          </div>

          <h1
            ref={titleRef}
            className="type-display uppercase text-[var(--color-primary)]"
            aria-label={HERO_TITLE}
          >
            {HERO_TITLE.split(' ').map((word, idx) => {
              const clean = word.replace(/[.,]/g, '');
              const highlighted = HIGHLIGHT_WORDS.has(clean);
              return (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block overflow-hidden pb-1.5 align-top mr-[0.26em]"
                >
                  <span
                    className={`hero-word inline-block will-change-transform ${
                      highlighted ? 'ink-underline' : ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </h1>

          <div className="mt-6 max-w-[64ch] overflow-hidden">
            <p
              ref={subtitleRef}
              className="text-[16px] md:text-[18px] leading-[1.6] text-[var(--color-secondary)] will-change-transform"
            >
              A 100% free global public speaking &amp; leadership community built for students across
              every discipline (Engineering, Medical, Law, Management, Commerce, Arts &amp; Sciences),
              working professionals, and founders to conquer stage fear, master impromptu speaking
              and debates, execute live industry projects, and connect worldwide.
            </p>
          </div>

          <div ref={ctaRef} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              variant="liquid-arrow"
              onClick={onOpenCircleModal}
              icon={<Users className="h-4 w-4" aria-hidden="true" />}
            >
              FIND YOUR CIRCLE
            </Button>
            <Button
              variant="viewfinder"
              href={WHATSAPP_URL}
              target="_blank"
              icon={<MessageCircle className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />}
            >
              JOIN OFFICIAL WHATSAPP
            </Button>
          </div>
        </div>

        {/* Right Feature Card — Connect Circle Cutout */}
        <div className="lg:col-span-5">
          <div
            ref={cardRef}
            className="theme-surface relative rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-cutout-lg)] will-change-transform"
          >
            <div className="relative overflow-hidden rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[#0F172A] p-5 text-white">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 type-badge text-[11px] uppercase text-[#F8FAFC]">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  CURATED WELLNESS CIRCLES
                </span>
                <span className="type-badge text-[11px] text-[#CBD5E1] tabular-nums">
                  10–12 PEERS
                </span>
              </div>

              <div
                className={`my-4 w-full aspect-video overflow-hidden border-0 shadow-none rounded-none ${
                  isDark ? 'bg-transparent' : 'bg-[#F6F8FC]'
                }`}
                style={{
                  maskImage: 'radial-gradient(ellipse at center, #000 55%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse at center, #000 55%, transparent 100%)',
                }}
              >
                {videoFailed ? (
                  <img
                    src="/hero-poster.webp"
                    alt="Connect Circle live speaking session"
                    className={`block h-full w-full object-cover border-0 shadow-none rounded-none ${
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
                    aria-label="Connect Circle live speaking session"
                    onError={() => setVideoFailed(true)}
                    className={`block h-full w-full object-cover border-0 shadow-none rounded-none ${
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

              <div className="mb-4 grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Public Speaking', count: 'Weekly' },
                  { label: 'Stage Fear Lab', count: '100% Free' },
                  { label: 'Global Meets', count: 'Monthly' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[4px] border border-[#334155] bg-[#1E293B]/70 p-2.5"
                  >
                    <div className="font-[Montserrat] text-[12px] font-extrabold uppercase text-white">
                      {item.count}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-[1.35] text-[#CBD5E1]">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="theme-surface rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-4 text-center text-[var(--color-primary)]">
                <div className="inline-flex items-center justify-center gap-2 font-[Montserrat] text-[15px] font-black uppercase tracking-tight">
                  <span>DO YOU WANT TO MAKE FRIENDS?</span>
                  <Heart className="h-4 w-4 text-[var(--color-tertiary)]" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-[14px] leading-[20px] text-[var(--color-secondary)]">
                  Connect with genuine, supportive student builders in curated wellness circles.
                </p>
                <div className="mt-3.5 flex justify-center">
                  <Button
                    variant="liquid-glass"
                    onClick={onOpenCircleModal}
                    className="text-[12px] min-h-[44px] py-2 px-5"
                  >
                    Enter Connect Circle
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" />
                <span className="type-badge text-[11px] uppercase text-[var(--color-primary)] tabular-nums">
                  6,000+ COMMUNITY MEMBERS
                </span>
              </div>
              <span className="text-[12px] font-semibold text-[var(--color-muted)]">
                Zero Fees • All Streams
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
