import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const LOGO_VIDEO_URL = '/interactup-logo.mp4';

/**
 * Calibrated directly on the final frame (frame 119, 1024x576) of `/interactup-logo.mp4`:
 * Middle dot of the three-dot speech bubble sits at (cx=506.62px, cy=194.38px) -> (49.47%, 33.75%),
 * diameter 34x34px -> (3.32% width, 5.90% height).
 */
const MIDDLE_DOT_CALIBRATION = {
  leftPct: 49.47,
  topPct: 33.75,
  widthPct: 3.32,
  heightPct: 5.9,
} as const;

export const SESSION_STORAGE_KEY = 'interactup_intro_played_v5';

function shouldPlayOnMount(): boolean {
  if (typeof window === 'undefined') return true;
  const navEntry = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;
  // Skip only when returning via browser Back/Forward within the same session
  if (navEntry?.type === 'back_forward' && sessionStorage.getItem(SESSION_STORAGE_KEY) === '1') {
    return false;
  }
  return true;
}

interface IntroTransitionProps {
  /** Mounted homepage content revealed underneath / inside the arch window */
  children: ReactNode;
  /** Signals that fonts + hero 3D first frame are ready */
  heroReady: boolean;
  /** Increment to replay the full intro video + arch transition on demand */
  replayTrigger: number;
  /** Fires when the arch covers >= 90% of viewport (t ~ 1.20s) so hero content reveals */
  onHeroRevealStart: () => void;
  /** Fires when the intro is fully completed or skipped (unlocks Lenis & normal flow) */
  onComplete: () => void;
}

/**
 * IntroTransition:
 * Plays the real uploaded InteractUp logo MP4 (`/interactup-logo.mp4`) using a
 * hardware-accelerated HTML5 <video>, then runs the calibrated 2.00s arch-window
 * transition from the middle dot of the speech bubble into the live mounted homepage.
 *
 * Timeline (2.00s after video ends on its final InteractUP frame):
 *   0.00s - 0.30s : Final logo frame holds; middle dot pulses once (scale 1 -> 1.15 -> 1 + glow).
 *   0.30s - 1.30s : Arch clip-path grows from the middle-dot anchor to full viewport
 *                   (ease: power3.inOut), keeping top rounded until reaching edges;
 *                   logo video fades out over first 40% (0.30s - 0.70s);
 *                   homepage inside arch scales smoothly 1.15 -> 1.0.
 *   1.20s - 2.00s : Once arch covers >= 90% viewport, `onHeroRevealStart()` triggers
 *                   hero WordStagger + MaskRise + CTA fade-in inside the arch's final frame.
 *   2.00s         : Removes will-change, releases fixed clip layer into normal scroll flow.
 */
export function IntroTransition({
  children,
  heroReady,
  replayTrigger,
  onHeroRevealStart,
  onComplete,
}: IntroTransitionProps) {
  const reduced = useReducedMotion();

  const [phase, setPhase] = useState<'active' | 'done'>(() =>
    shouldPlayOnMount() ? 'active' : 'done'
  );
  const [archVisible, setArchVisible] = useState<boolean>(() => phase === 'done');
  const [videoEnded, setVideoEnded] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const logoStageRef = useRef<HTMLDivElement>(null);
  const dotAnchorRef = useRef<HTMLSpanElement>(null);
  const dotPulseRef = useRef<HTMLSpanElement>(null);
  const archClipLayerRef = useRef<HTMLDivElement>(null);
  const archScaleContentRef = useRef<HTMLDivElement>(null);
  const archRimRef = useRef<HTMLDivElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const heroTriggeredRef = useRef(false);
  const anchorGeometryRef = useRef({
    cx: 0,
    cy: 0,
    initW: 24,
    initH: 28,
    vw: 1440,
    vh: 900,
  });

  // Measure the middle dot's rendered viewport coordinates via getBoundingClientRect()
  const measureDotAnchor = useCallback(() => {
    const el = dotAnchorRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!el) {
      anchorGeometryRef.current = {
        cx: vw * 0.4947,
        cy: vh * 0.45,
        initW: 22,
        initH: 26,
        vw,
        vh,
      };
      return;
    }
    const rect = el.getBoundingClientRect();
    anchorGeometryRef.current = {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      initW: Math.max(rect.width, 20),
      initH: Math.max(rect.height * 1.15, 24),
      vw,
      vh,
    };
  }, []);

  // Compute CSS inset(... round TL TR 0px 0px) arch clip-path & synced border rim
  const applyArchGeometry = useCallback((p: number) => {
    const { cx, cy, initW, initH, vw, vh } = anchorGeometryRef.current;
    const initTop = Math.max(0, cy - initH / 2);
    const initRight = Math.max(0, vw - (cx + initW / 2));
    const initBottom = Math.max(0, vh - (cy + initH / 2));
    const initLeft = Math.max(0, cx - initW / 2);

    const top = initTop * (1 - p);
    const right = initRight * (1 - p);
    const bottom = initBottom * (1 - p);
    const left = initLeft * (1 - p);

    const archW = Math.max(1, vw - left - right);
    const archH = Math.max(1, vh - top - bottom);
    const radiusBlend = p < 0.78 ? 1 : Math.max(0, 1 - (p - 0.78) / 0.22);
    const topRadius = (archW / 2) * radiusBlend;

    const clipValue = `inset(${top.toFixed(2)}px ${right.toFixed(2)}px ${bottom.toFixed(
      2
    )}px ${left.toFixed(2)}px round ${topRadius.toFixed(2)}px ${topRadius.toFixed(
      2
    )}px 0px 0px)`;

    if (archClipLayerRef.current) {
      archClipLayerRef.current.style.clipPath = clipValue;
    }

    if (archRimRef.current) {
      const rimOpacity = p <= 0.02 ? 0 : p < 0.84 ? 1 : Math.max(0, 1 - (p - 0.84) / 0.16);
      archRimRef.current.style.opacity = rimOpacity.toFixed(3);
      archRimRef.current.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(
        2
      )}px, 0)`;
      archRimRef.current.style.width = `${archW.toFixed(2)}px`;
      archRimRef.current.style.height = `${archH.toFixed(2)}px`;
      archRimRef.current.style.borderRadius = `${topRadius.toFixed(2)}px ${topRadius.toFixed(
        2
      )}px 0px 0px`;
    }
  }, []);

  const finalizeTransition = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;

    if (archClipLayerRef.current) {
      archClipLayerRef.current.style.willChange = 'auto';
      archClipLayerRef.current.style.clipPath = '';
      archClipLayerRef.current.style.visibility = 'visible';
      archClipLayerRef.current.style.opacity = '1';
    }
    if (archScaleContentRef.current) {
      archScaleContentRef.current.style.willChange = 'auto';
      archScaleContentRef.current.style.transform = '';
    }
    if (archRimRef.current) {
      archRimRef.current.style.opacity = '0';
    }

    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }

    setArchVisible(true);
    setPhase('done');
    if (!heroTriggeredRef.current) {
      heroTriggeredRef.current = true;
      onHeroRevealStart();
    }
    onComplete();
  }, [onComplete, onHeroRevealStart]);

  // Tap, click, or any key press skips straight to the hero
  const handleSkip = useCallback(() => {
    if (phase === 'done') return;
    finalizeTransition();
  }, [finalizeTransition, phase]);

  useEffect(() => {
    if (phase === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') return;
      finalizeTransition();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finalizeTransition, phase]);

  // Explicit Replay Intro handler
  useEffect(() => {
    if (replayTrigger === 0) return;
    heroTriggeredRef.current = false;
    setArchVisible(false);
    setVideoEnded(false);
    setPhase('active');
    requestAnimationFrame(() => {
      const v = videoRef.current;
      if (v) {
        v.currentTime = 0;
        v.playbackRate = 1.25;
        v.play().catch(() => setVideoEnded(true));
      }
    });
  }, [replayTrigger]);

  // Immediate reveal if skipped via back/forward
  useEffect(() => {
    if (phase === 'done') {
      if (!heroTriggeredRef.current) {
        heroTriggeredRef.current = true;
        onHeroRevealStart();
      }
      onComplete();
    }
  }, [phase, onComplete, onHeroRevealStart]);

  // Preload fonts gate
  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active) setFontsReady(true);
    });
    const fallback = window.setTimeout(() => {
      if (active) setFontsReady(true);
    }, 800);
    return () => {
      active = false;
      clearTimeout(fallback);
    };
  }, []);

  // Recalibrate middle-dot anchor on resize & orientation change
  useEffect(() => {
    if (phase === 'done') return;
    const onResize = () => measureDotAnchor();
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [measureDotAnchor, phase]);

  // Step 1: Start real HTML5 <video> playback at crisp speed
  useEffect(() => {
    if (phase === 'done') return;
    const v = videoRef.current;
    if (!v) {
      setVideoEnded(true);
      return;
    }

    if (reduced) {
      // Reduced motion: seek to final InteractUP frame immediately
      const seekFinal = () => {
        if (v.duration && Number.isFinite(v.duration)) {
          v.currentTime = Math.max(0, v.duration - 0.05);
        }
        v.pause();
        setVideoEnded(true);
      };
      if (v.readyState >= 1) {
        seekFinal();
      } else {
        v.addEventListener('loadedmetadata', seekFinal, { once: true });
      }
      return;
    }

    v.muted = true;
    v.playbackRate = 1.25;
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback only if browser blocks muted autoplay
        setVideoEnded(true);
      });
    }

    // Hard safety net (6.5s) in case video metadata never finishes
    const safety = window.setTimeout(() => {
      setVideoEnded(true);
    }, 6500);

    return () => {
      clearTimeout(safety);
    };
  }, [phase, reduced, replayTrigger]);

  // Step 2: Unified 2.00s GSAP timeline once logo video ends + fonts + hero 3D first frame ready
  useEffect(() => {
    if (phase === 'done' || !videoEnded || !fontsReady || !heroReady) return;

    const clipLayer = archClipLayerRef.current;
    const scaleLayer = archScaleContentRef.current;
    const logoStage = logoStageRef.current;
    const dotPulse = dotPulseRef.current;

    if (!clipLayer || !scaleLayer || !logoStage) {
      finalizeTransition();
      return;
    }

    // Reduced-motion path: hold final logo 0.5s, cross-fade to hero in 300ms (no arch, no zoom)
    if (reduced) {
      clipLayer.style.visibility = 'visible';
      clipLayer.style.opacity = '0';
      clipLayer.style.clipPath = 'none';
      scaleLayer.style.transform = 'none';

      const rTl = gsap.timeline({ onComplete: finalizeTransition });
      rTl
        .to({}, { duration: 0.5 })
        .to(
          clipLayer,
          {
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out',
            onStart: () => {
              setArchVisible(true);
              if (!heroTriggeredRef.current) {
                heroTriggeredRef.current = true;
                onHeroRevealStart();
              }
            },
          },
          0.5
        )
        .to(logoStage, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0.5);

      timelineRef.current = rTl;
      return () => {
        rTl.kill();
      };
    }

    // Standard calibrated arch transition timeline (0.00s -> 2.00s)
    measureDotAnchor();
    clipLayer.style.willChange = 'clip-path';
    scaleLayer.style.willChange = 'transform';

    gsap.set(clipLayer, { visibility: 'hidden' });
    applyArchGeometry(0);
    gsap.set(scaleLayer, { scale: 1.15, transformOrigin: '50% 42%' });
    gsap.set(logoStage, { opacity: 1 });
    if (dotPulse) {
      gsap.set(dotPulse, { scale: 1, opacity: 0, boxShadow: '0 0 0px rgba(91, 33, 182, 0)' });
    }

    const proxy = { progress: 0 };
    const tl = gsap.timeline({ onComplete: finalizeTransition });

    // 0.00s - 0.30s: Final video frame holds; middle dot pulses once (1 -> 1.15 -> 1 + glow)
    if (dotPulse) {
      tl.to(
        dotPulse,
        {
          opacity: 1,
          scale: 1.15,
          boxShadow: '0 0 22px rgba(91, 33, 182, 0.72)',
          duration: 0.15,
          ease: 'power2.out',
        },
        0
      ).to(
        dotPulse,
        {
          scale: 1,
          boxShadow: '0 0 8px rgba(91, 33, 182, 0.35)',
          duration: 0.15,
          ease: 'power2.inOut',
        },
        0.15
      );
    } else {
      tl.to({}, { duration: 0.3 }, 0);
    }

    // 0.30s - 1.30s: Arch window grows in all directions from middle dot
    tl.to(
      proxy,
      {
        progress: 1,
        duration: 1.0,
        ease: 'power3.inOut',
        onStart: () => {
          measureDotAnchor();
          clipLayer.style.visibility = 'visible';
          setArchVisible(true);
        },
        onUpdate: () => {
          applyArchGeometry(proxy.progress);
          const areaCoverage = proxy.progress * proxy.progress;
          if (!heroTriggeredRef.current && areaCoverage >= 0.9) {
            heroTriggeredRef.current = true;
            onHeroRevealStart();
          }
        },
      },
      0.3
    );

    // 0.30s - 0.70s (first 40% of arch growth): Logo video fades out before arch hits edges
    tl.to(
      logoStage,
      {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
      },
      0.3
    );

    // 0.30s - 1.30s: Homepage inside arch settles from 1.15 -> 1.0
    tl.to(
      scaleLayer,
      {
        scale: 1.0,
        duration: 1.0,
        ease: 'power3.inOut',
      },
      0.3
    );

    // Guarantee hero reveal by 1.20s inside arch's final frame, holding timeline to 2.00s
    tl.call(
      () => {
        if (!heroTriggeredRef.current) {
          heroTriggeredRef.current = true;
          onHeroRevealStart();
        }
      },
      undefined,
      1.2
    );

    tl.to({}, { duration: 0.7 }, 1.3);

    timelineRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [
    phase,
    videoEnded,
    fontsReady,
    heroReady,
    reduced,
    measureDotAnchor,
    applyArchGeometry,
    finalizeTransition,
    onHeroRevealStart,
  ]);

  const isAnimating = phase === 'active';

  return (
    <>
      {/* Logo Video Stage — pure #FFFFFF matches the MP4 background seamlessly */}
      {isAnimating && (
        <div
          ref={logoStageRef}
          data-intro-stage="true"
          onClick={handleSkip}
          role="status"
          aria-label="InteractUp intro video — tap anywhere to skip"
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#FFFFFF] select-none cursor-pointer"
        >
          <div className="relative w-[min(92vw,760px)] aspect-[16/9]">
            <video
              ref={videoRef}
              src={LOGO_VIDEO_URL}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={() => setVideoEnded(true)}
              onError={() => setVideoEnded(true)}
              className="h-full w-full object-contain block"
            />

            {/* Invisible calibrated anchor on the middle dot of the three-dot speech bubble */}
            <span
              ref={dotAnchorRef}
              data-dot-anchor="true"
              aria-hidden="true"
              style={{
                left: `${MIDDLE_DOT_CALIBRATION.leftPct}%`,
                top: `${MIDDLE_DOT_CALIBRATION.topPct}%`,
                width: `${MIDDLE_DOT_CALIBRATION.widthPct}%`,
                height: `${MIDDLE_DOT_CALIBRATION.heightPct}%`,
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            >
              {/* Middle-dot pulse ring/disc active during 0.00s - 0.30s */}
              <span
                ref={dotPulseRef}
                className="block h-full w-full rounded-full bg-[#0F172A] opacity-0"
              />
            </span>
          </div>
        </div>
      )}

      {/* Mounted Homepage Layer: clipped as an arch window during intro, then released to normal flow */}
      <div
        ref={archClipLayerRef}
        data-arch-layer={isAnimating ? 'active' : 'done'}
        onClick={isAnimating ? handleSkip : undefined}
        style={
          isAnimating
            ? {
                visibility: archVisible ? 'visible' : 'hidden',
              }
            : undefined
        }
        className={
          isAnimating
            ? 'fixed inset-0 z-50 overflow-hidden bg-[var(--color-neutral)]'
            : 'relative w-full'
        }
      >
        <div ref={archScaleContentRef} className="w-full">
          {children}
        </div>
      </div>

      {/* Synced crisp architectural arch rim outlining the growing window */}
      {isAnimating && (
        <div
          ref={archRimRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[55] border-2 border-[#0F172A] opacity-0 shadow-[0_0_32px_rgba(91,33,182,0.30),0_0_64px_rgba(29,78,216,0.18)]"
        />
      )}
    </>
  );
}
