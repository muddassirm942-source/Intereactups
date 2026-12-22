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
export function TrackMatteTransition({ label }: TrackMatteTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const matteRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      const matte = matteRef.current;
      const text = textRef.current;
      if (!container || !matte || !text) return;

      if (reduced) {
        gsap.set(matte, { xPercent: 0, opacity: 1 });
        gsap.set(text, { x: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        matte,
        { xPercent: -100, opacity: 0.7 },
        {
          xPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 95%',
            end: 'top 42%',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        text,
        { x: -28, opacity: 0.6 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 95%',
            end: 'top 42%',
            scrub: 0.45,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [reduced] }
  );

  // Dark strip stays dark in both Morning and Evening themes
  return (
    <div
      ref={containerRef}
      data-track-matte="true"
      aria-hidden="true"
      className="relative h-12 w-full overflow-hidden border-y border-white/10 bg-[#18181B]"
    >
      <div
        ref={matteRef}
        className="absolute inset-0 flex items-center bg-[#111113] text-[#F4F4F5] will-change-transform"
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
