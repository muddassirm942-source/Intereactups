import { type ElementType, type ReactNode, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface BaseTextProps {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  triggerOnScroll?: boolean;
}

/**
 * 1. WordStagger: Headings reveal word by word (45ms stagger, ease-out).
 */
export function WordStagger({
  text,
  className = '',
  as: Tag = 'h2',
  delay = 0,
  triggerOnScroll = true,
}: BaseTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const words = text.split(' ');

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || reduced) return;
      const wordNodes = el.querySelectorAll('.ws-word');
      gsap.fromTo(
        wordNodes,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.048,
          delay,
          ease: 'power3.out',
          scrollTrigger: triggerOnScroll
            ? {
                trigger: el,
                start: 'top 86%',
                once: true,
              }
            : undefined,
        }
      );
    },
    { scope: containerRef, dependencies: [reduced, text] }
  );

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top mr-[0.28em]">
          <span className="ws-word inline-block will-change-transform">{word}</span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * 2. ScrambleDecode: Characters cycle through glyphs then resolve once per view.
 * Built in the spirit of React Bits DecryptedText, tuned for InteractUp labels/stats.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+#';

export function ScrambleDecode({
  text,
  className = '',
  as: Tag = 'span',
  delay = 0,
}: BaseTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [output, setOutput] = useState(text);
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (reduced) {
      setOutput(text);
      return;
    }
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let timerId: number | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasPlayed.current) return;
        hasPlayed.current = true;
        observer.disconnect();

        timerId = window.setTimeout(() => {
          const duration = 680;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const revealed = Math.floor(progress * text.length);
            let next = '';
            for (let i = 0; i < text.length; i++) {
              const ch = text[i];
              if (ch === ' ' || ch === '•' || ch === '+') {
                next += ch;
              } else if (i < revealed) {
                next += ch;
              } else {
                next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              }
            }
            setOutput(next);
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setOutput(text);
            }
          };
          rafId = requestAnimationFrame(tick);
        }, delay * 1000);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      if (timerId) clearTimeout(timerId);
    };
  }, [text, delay, reduced]);

  return (
    <Tag ref={ref} className={`tabular-nums ${className}`}>
      {output}
    </Tag>
  );
}

/**
 * 3. MaskRise: Lines rise cleanly from an overflow-hidden mask (0.85s - 1.05s).
 */
interface MaskRiseProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

export function MaskRise({
  children,
  className = '',
  delay = 0,
  duration = 0.9,
  immediate = false,
}: MaskRiseProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const inner = innerRef.current;
      const wrap = wrapRef.current;
      if (!inner || !wrap || reduced) return;

      gsap.fromTo(
        inner,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: immediate
            ? undefined
            : {
                trigger: wrap,
                start: 'top 88%',
                once: true,
              },
        }
      );
    },
    { scope: wrapRef, dependencies: [reduced, immediate] }
  );

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}

/**
 * 4. CharSplitReveal: Hero title character split reveal (word-safe wrapping).
 */
interface CharSplitRevealProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  startDelay?: number;
  active?: boolean;
}

export function CharSplitReveal({
  text,
  highlightWords = [],
  className = '',
  startDelay = 0,
  active = true,
}: CharSplitRevealProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const words = text.split(' ');

  useGSAP(
    () => {
      if (!active || reduced || !containerRef.current) return;
      const chars = containerRef.current.querySelectorAll('.cs-char');
      gsap.fromTo(
        chars,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          delay: startDelay,
          stagger: 0.014,
          ease: 'power4.out',
        }
      );
    },
    { scope: containerRef, dependencies: [active, reduced] }
  );

  return (
    <h1 ref={containerRef} className={className} aria-label={text}>
      {words.map((word, wIdx) => {
        const clean = word.replace(/[.,]/g, '');
        const isHighlighted = highlightWords.includes(clean);
        return (
          <span
            key={`${word}-${wIdx}`}
            className={`inline-block whitespace-nowrap mr-[0.26em] ${
              isHighlighted ? 'ink-underline' : ''
            }`}
          >
            {word.split('').map((ch, cIdx) => (
              <span key={`${ch}-${cIdx}`} className="inline-block overflow-hidden align-bottom">
                <span
                  className={`cs-char inline-block will-change-transform ${
                    reduced ? '' : 'opacity-0'
                  }`}
                >
                  {ch}
                </span>
              </span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}

/**
 * 5. BlurToSharp: Body copy blur-to-sharp reveal (React Bits BlurText inspired).
 */
interface BlurToSharpProps {
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function BlurToSharp({
  text,
  className = '',
  delay = 0,
  immediate = false,
}: BlurToSharpProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      gsap.fromTo(
        el,
        { opacity: 0, filter: 'blur(8px)', y: 12 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 0.75,
          delay,
          ease: 'power2.out',
          scrollTrigger: immediate
            ? undefined
            : {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
        }
      );
    },
    { scope: ref, dependencies: [reduced, immediate] }
  );

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  );
}

/**
 * 6. CountUp: Tabular numeral count-up for real InteractUp figures.
 */
interface CountUpProps {
  to: number;
  suffix?: string;
  className?: string;
}

export function CountUp({ to, suffix = '', className = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [val, setVal] = useState(reduced ? to : 0);
  const started = useRef(false);

  useEffect(() => {
    if (reduced) {
      setVal(to);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        obs.disconnect();

        const obj = { current: 0 };
        gsap.to(obj, {
          current: to,
          duration: 1.1,
          ease: 'power3.out',
          onUpdate: () => setVal(Math.round(obj.current)),
        });
      },
      { threshold: 0.3 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [to, reduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
