import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface VideoSlotProps {
  id: string;
  webmSrc: string;
  mp4Src: string;
  posterSrc: string;
  label: string;
  aspectRatio?: string;
  surfaceClassName?: string;
  className?: string;
}

/**
 * Blended looping video slot:
 * - Renders `<video autoplay muted loop playsinline preload="metadata">` with WebM + MP4 + poster
 * - Feathered radial-gradient mask so no rectangular edge shows
 * - `mix-blend-multiply` in Light mode, `brightness(0.85)` in Dark mode
 * - Pauses automatically when scrolled out of view or under `prefers-reduced-motion`
 */
export function VideoSlot({
  id,
  webmSrc,
  mp4Src,
  posterSrc,
  label,
  aspectRatio = '16 / 9',
  surfaceClassName,
  className = '',
}: VideoSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const { isDark } = useTheme();
  const [inView, setInView] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    if (reduced || !inView) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Ignore autoplay promise rejection; poster remains visible
      });
    }
  }, [inView, reduced, failed]);

  const bgClass =
    surfaceClassName ??
    (isDark ? 'bg-transparent' : 'bg-[var(--color-surface-elevated)]');

  return (
    <div
      ref={containerRef}
      data-video-slot={id}
      style={{
        aspectRatio,
        maskImage: 'radial-gradient(ellipse at center, #000 58%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, #000 58%, transparent 100%)',
      }}
      className={`w-full overflow-hidden border-0 shadow-none rounded-none ${bgClass} ${className}`}
    >
      {failed ? (
        <img
          src={posterSrc}
          alt={label}
          className={`block h-full w-full object-cover border-0 shadow-none rounded-none ${
            isDark ? 'brightness-[0.85]' : 'mix-blend-multiply'
          }`}
        />
      ) : (
        <video
          ref={videoRef}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          aria-label={label}
          onError={() => setFailed(true)}
          className={`block h-full w-full object-cover border-0 shadow-none rounded-none ${
            isDark ? 'brightness-[0.85]' : 'mix-blend-multiply'
          }`}
        >
          <source src={webmSrc} type="video/webm" />
          <source src={mp4Src} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
    </div>
  );
}
