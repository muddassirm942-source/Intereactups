import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLenis } from 'lenis/react';
import { Image as ImageIcon } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export type ImageSlotReveal = 'wipe-up' | 'wipe-left' | 'circle' | 'inset';

interface ImageSlotProps {
  id: string;
  label: string;
  aspectRatio?: string;
  reveal?: ImageSlotReveal;
  src?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  alt?: string;
  active?: boolean;
  isOpen?: boolean;
  disableParallax?: boolean;
  className?: string;
}

/**
 * Fixed-aspect-ratio ImageSlot (zero CLS when real images load).
 * Supports clip-path reveals (including left-edge wipe + 1.12->1.0 scale),
 * grayscale-to-color state transitions, Lenis-driven subtle GPU parallax, and hover zoom.
 */
export function ImageSlot({
  id,
  label,
  aspectRatio = '16 / 9',
  reveal = 'wipe-up',
  src,
  srcSet,
  sizes,
  width,
  height,
  loading = 'lazy',
  alt,
  active = true,
  isOpen = true,
  disableParallax = false,
  className = '',
}: ImageSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const boundsRef = useRef({ top: 0, height: 1 });
  const reduced = useReducedMotion();

  // Cache vertical bounds on mount & resize (zero layout reads inside Lenis scroll callback)
  useEffect(() => {
    if (disableParallax) return;
    const el = containerRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      boundsRef.current = {
        top: rect.top + window.scrollY,
        height: Math.max(rect.height, 1),
      };
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [disableParallax, isOpen]);

  // Lenis-driven subtle parallax using cached bounds (transform only)
  useLenis(({ scroll }) => {
    if (reduced || disableParallax || !parallaxRef.current) return;
    const { top, height } = boundsRef.current;
    const vh = window.innerHeight || 900;
    const center = top + height * 0.5;
    const viewCenter = scroll + vh * 0.5;
    const norm = Math.max(-1, Math.min(1, (viewCenter - center) / (vh * 0.85)));
    parallaxRef.current.style.transform = `translate3d(0, ${(norm * 14).toFixed(2)}px, 0) scale(1.06)`;
  });

  // Clip-path mask reveal + inner 1.12 -> 1.0 scale
  useGSAP(
    () => {
      const frame = frameRef.current;
      const scaler = scaleRef.current;
      if (!frame || !scaler) return;

      if (reduced) {
        gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0%)', opacity: isOpen ? 1 : 0 });
        gsap.set(scaler, { scale: 1 });
        return;
      }

      if (reveal === 'wipe-left') {
        if (!isOpen) {
          gsap.set(frame, { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.25 });
          gsap.set(scaler, { scale: 1.12 });
          return;
        }
        frame.style.willChange = 'clip-path, opacity';
        scaler.style.willChange = 'transform';
        gsap.fromTo(
          frame,
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.9,
            ease: 'power2.inOut',
            onComplete: () => {
              frame.style.willChange = 'auto';
            },
          }
        );
        gsap.fromTo(
          scaler,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 0.9,
            ease: 'power2.inOut',
            onComplete: () => {
              scaler.style.willChange = 'auto';
            },
          }
        );
        return;
      }

      const fromClip =
        reveal === 'circle'
          ? 'circle(0% at 50% 50%)'
          : reveal === 'inset'
          ? 'inset(14% 14% 14% 14% round 8px)'
          : 'inset(100% 0% 0% 0%)';
      const toClip =
        reveal === 'circle'
          ? 'circle(75% at 50% 50%)'
          : 'inset(0% 0% 0% 0% round 0px)';

      gsap.fromTo(
        frame,
        { clipPath: fromClip, opacity: 0.4 },
        {
          clipPath: toClip,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [reveal, reduced, isOpen] }
  );

  return (
    <div
      ref={containerRef}
      data-image-slot={id}
      style={{ aspectRatio }}
      className={`group relative w-full overflow-hidden rounded-[4px] border ${
        active ? 'border-[var(--color-border-strong)]' : 'border-[var(--color-border)]'
      } bg-[var(--color-surface-elevated)] ${className}`}
    >
      <div ref={frameRef} className="relative h-full w-full overflow-hidden">
        <div ref={scaleRef} className="h-full w-full">
          <div
            ref={parallaxRef}
            className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          >
            {src ? (
              <img
                src={src}
                srcSet={srcSet}
                sizes={sizes}
                width={width}
                height={height}
                loading={loading}
                decoding="async"
                alt={alt ?? label}
                className={`h-full w-full object-cover transition-[filter] duration-[600ms] ease-out ${
                  active ? 'grayscale-0 saturate-100' : 'grayscale saturate-0'
                }`}
              />
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[var(--color-surface-elevated)] p-4 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="relative z-10 inline-flex items-center gap-2 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5">
                  <ImageIcon className="h-4 w-4 text-[var(--color-tertiary)]" aria-hidden="true" />
                  <span className="font-[Montserrat] text-[11px] font-extrabold uppercase tracking-wider text-[var(--color-primary)]">
                    {id}
                  </span>
                </div>
                <p className="relative z-10 max-w-[28ch] text-[12px] font-medium text-[var(--color-secondary)]">
                  {label}
                </p>
                <span className="relative z-10 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted)]">
                  Aspect {aspectRatio.replace(/\s+/g, '')} • {reveal}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
