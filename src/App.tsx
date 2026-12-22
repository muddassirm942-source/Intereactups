import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { SmoothScrollProvider } from './components/motion/SmoothScrollProvider';
import { IntroTransition, SESSION_STORAGE_KEY } from './components/intro/IntroTransition';
import { NavigationRail } from './components/layout/NavigationRail';
import { HeroSection } from './components/hero/HeroSection';
import { TrackMatteTransition } from './components/transitions/TrackMatteTransition';
import { PromiseAndImpactSection } from './components/sections/PromiseAndImpactSection';
import { LiveProjectsSection } from './components/sections/LiveProjectsSection';
import { PartnershipsAndFaqSection } from './components/sections/PartnershipsAndFaqSection';
import { ApplicationPortalSection } from './components/sections/ApplicationPortalSection';
import { ApplicationModal } from './components/modals/ApplicationModal';
import { JoinPage } from './pages/JoinPage';
import { CircleDetailPage } from './pages/CircleDetailPage';
import { getCircleBySlug } from './data/circlesData';

const ServicesSection = lazy(() =>
  import('./components/services/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);

function getCurrentLocationPath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname + window.location.search;
}

function InteractUpAppShell() {
  const lenis = useLenis();
  const [route, setRoute] = useState<string>(getCurrentLocationPath);
  const [heroReady, setHeroReady] = useState(false);
  const [heroRevealActive, setHeroRevealActive] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [modalState, setModalState] = useState<{
    open: boolean;
    title: string;
    subtitle: string;
  }>({ open: false, title: '', subtitle: '' });

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => setRoute(getCurrentLocationPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback(
    (nextPath: string) => {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', nextPath);
        window.scrollTo(0, 0);
      }
      lenis?.scrollTo(0, { immediate: true });
      setRoute(nextPath);
    },
    [lenis]
  );

  // Lock Lenis scroll during intro transition and when modals are open
  useEffect(() => {
    if (!lenis) return;
    if (!introDone || modalState.open) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, introDone, modalState.open]);

  // Passive IntersectionObserver for active section state on landing page
  useEffect(() => {
    const [pathname] = route.split('?');
    if (pathname !== '/' && pathname !== '' && pathname !== '/index.html') return;

    const ids = ['hero', 'promise', 'live-projects', 'initiatives', 'partnerships', 'faq', 'portal'];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [route]);

  const scrollToSection = useCallback(
    (id: string) => {
      const [pathname] = route.split('?');
      if (pathname !== '/' && pathname !== '' && pathname !== '/index.html') {
        navigateTo('/');
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
        return;
      }

      const el = document.getElementById(id);
      if (!el) return;
      const offset = window.innerWidth < 768 ? -72 : -76;
      if (lenis) {
        lenis.scrollTo(el, { offset, duration: 0.9 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenis, navigateTo, route]
  );

  const openModal = useCallback((title: string, subtitle: string) => {
    setModalState({ open: true, title, subtitle });
  }, []);

  const handleFirst3DFrame = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleHeroRevealStart = useCallback(() => {
    setHeroRevealActive(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    navigateTo('/');
    setHeroRevealActive(false);
    setIntroDone(false);
    setReplayTrigger((n) => n + 1);
  }, [navigateTo]);

  const [pathname, search = ''] = route.split('?');
  const isHome = pathname === '/' || pathname === '' || pathname === '/index.html';
  const isJoin = pathname === '/join';
  const isRegister = pathname === '/register';
  const circleMatch = pathname.startsWith('/circles/') ? pathname.replace('/circles/', '') : '';
  const matchedCircle = circleMatch ? getCircleBySlug(circleMatch) : undefined;
  const searchParams = new URLSearchParams(search);
  const initialCircle = searchParams.get('circle') === 'Monthly' ? 'Monthly' : 'Weekly';

  if (!isHome && !isJoin && !isRegister && !matchedCircle) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[var(--color-neutral)] px-6 text-center text-[var(--color-on-surface)]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-tertiary)]">
          404
        </span>
        <h1 className="mt-5 type-display text-[var(--color-primary)]">Page not found</h1>
        <p className="mt-3 max-w-[42ch] text-[16px] leading-[1.6] text-[var(--color-muted)]">
          The page you are looking for does not exist or has moved. Head back to the InteractUp
          homepage.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('/')}
          className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[var(--color-btn-primary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.97] cursor-pointer"
        >
          Back to home
        </button>
      </div>
    );
  }

  return (
    <div className="theme-surface relative min-h-[100dvh] w-full bg-[var(--color-neutral)] text-[var(--color-on-surface)]">
      {/* Subtle neutral light bloom + architectural grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: 'var(--color-bloom)' }}
      />
      <div
        aria-hidden="true"
        className="bg-grain-overlay pointer-events-none fixed inset-0 z-[1]"
      />

      {isJoin || isRegister ? (
        <>
          <NavigationRail
            activeSection="portal"
            onNavigate={scrollToSection}
            onJoinFree={() => navigateTo('/join')}
            onReplayIntro={handleReplayIntro}
          />
          <JoinPage
            mode={isRegister ? 'register' : 'join'}
            initialCircle={initialCircle}
            onNavigate={navigateTo}
          />
        </>
      ) : matchedCircle ? (
        <>
          <NavigationRail
            activeSection="hero"
            onNavigate={scrollToSection}
            onJoinFree={() => navigateTo('/join')}
            onReplayIntro={handleReplayIntro}
          />
          <CircleDetailPage circle={matchedCircle} onNavigate={navigateTo} />
        </>
      ) : (
        <IntroTransition
          heroReady={heroReady}
          replayTrigger={replayTrigger}
          onHeroRevealStart={handleHeroRevealStart}
          onComplete={handleIntroComplete}
        >
          <NavigationRail
            activeSection={activeSection}
            onNavigate={scrollToSection}
            onJoinFree={() => navigateTo('/join')}
            onReplayIntro={handleReplayIntro}
          />

          <main>
            <HeroSection
              heroRevealActive={heroRevealActive}
              onFirst3DFrame={handleFirst3DFrame}
              onJoinFree={() => navigateTo('/join')}
              onOpenCircle={(slug) => navigateTo(`/circles/${slug}`)}
            />

            <TrackMatteTransition
              label="Development & Happiness · Active competitions & work promise"
              accent="navy"
            />

            <PromiseAndImpactSection
              onApplyCompetition={() => navigateTo('/register')}
            />

            <LiveProjectsSection
              onExploreTrack={(track) =>
                openModal(
                  `Live Project: ${track.title}`,
                  `${track.description} Active across ${track.cities.join(', ')}.`
                )
              }
              onMeetCommittees={() =>
                openModal(
                  'National Committees & Campus Leads',
                  'Connect with InteractUp National Committees overseeing live audits, campus activations, and student R&D.'
                )
              }
            />

            <TrackMatteTransition
              label="13+ specialized ecosystems · Everything under one roof"
              accent="purple"
            />

            <Suspense fallback={<div id="initiatives" className="min-h-[600px]" />}>
              <ServicesSection
                onSelectService={(service) =>
                  openModal(service.title, service.description)
                }
              />
            </Suspense>

            <PartnershipsAndFaqSection
              onOpenChapterModal={(topic) =>
                openModal(
                  topic,
                  'Partner with our National Committees to bring competitions, student R&D, live projects, and global delegations to your campus.'
                )
              }
            />

            <ApplicationPortalSection
              onOpenPortal={(item) => openModal(item.title, item.description)}
              onJumpToSection={scrollToSection}
            />
          </main>
        </IntroTransition>
      )}

      <ApplicationModal
        open={modalState.open}
        title={modalState.title}
        subtitle={modalState.subtitle}
        onClose={() => setModalState((s) => ({ ...s, open: false }))}
      />
    </div>
  );
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <InteractUpAppShell />
    </SmoothScrollProvider>
  );
}
