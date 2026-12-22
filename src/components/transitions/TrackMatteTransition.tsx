import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface TrackMatteTransitionProps {
  label: string;
  accent?: 'navy' | 'purple';
}

/**
 * Track Matte Transition:
 * Between major sections, an animated geometric CSS clip-path / SVG matte band
 * sweeps with scroll progress like a video-editing luma matte wipe.
 */
export function TrackMatteTransition({ label, accent = 'navy' }: TrackMatteTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const matteRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      const matte = matteRef.current;
      const text = textRef.current;
      if (!container || !matte || !text || reduced) return;

      gsap.fromTo(
        matte,
        { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 92%',
            end: 'top 38%',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        text,
        { x: -32, opacity: 0.35 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 92%',
            end: 'top 40%',
            scrub: 0.6,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [reduced] }
  );

  const bgClass = accent === 'purple' ? 'bg-[#5B21B6]' : 'bg-[#0F172A]';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="theme-surface relative h-14 w-full overflow-hidden border-y-2 border-[var(--color-border-strong)] bg-[var(--color-neutral)]"
    >
      <div
        ref={matteRef}
        className={`absolute inset-0 flex items-center ${bgClass} text-white`}
      >
        <div
          ref={textRef}
          className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 md:px-12"
        >
          <span className="font-[Montserrat] text-[12px] font-extrabold uppercase tracking-[0.14em]">
            {label}
          </span>
          <svg
            width="48"
            height="14"
            viewBox="0 0 48 14"
            fill="none"
            className="opacity-80"
          >
            <path d="M0 7H42M42 7L36 2M42 7L36 12" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}
