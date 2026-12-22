import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { SmoothScrollProvider } from './components/motion/SmoothScrollProvider';
import { IntroTransition, SESSION_STORAGE_KEY } from './components/intro/IntroTransition';
import { NavigationRail } from './components/layout/NavigationRail';
import { HeroSection } from './components/hero/HeroSection';
import { TrackMatteTransition } from './components/transitions/TrackMatteTransition';
import { PromiseAndImpactSection } from './components/sections/PromiseAndImpactSection';
import { LiveProjectsSection } from './components/sections/LiveProjectsSection';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { PartnershipsAndFaqSection } from './components/sections/PartnershipsAndFaqSection';
import { ApplicationPortalSection } from './components/sections/ApplicationPortalSection';
import { ApplicationModal } from './components/modals/ApplicationModal';

const ServicesSection = lazy(() =>
  import('./components/services/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);

function InteractUpAppShell() {
  const lenis = useLenis();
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

  // Lock Lenis scroll during intro transition and when modals are open
  useEffect(() => {
    if (!lenis) return;
    if (!introDone || modalState.open) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, introDone, modalState.open]);

  // Passive IntersectionObserver for sidebar active state (zero scroll-callback layout reads)
  useEffect(() => {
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
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const offset = window.innerWidth < 768 ? -64 : 0;
      if (lenis) {
        lenis.scrollTo(el, { offset, duration: 1.0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenis]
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
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
    setHeroRevealActive(false);
    setIntroDone(false);
    setReplayTrigger((n) => n + 1);
  }, [lenis]);

  return (
    <div className="theme-surface relative min-h-[100dvh] w-full bg-[var(--color-neutral)] text-[var(--color-on-surface)]">
      {/* Global atmospheric light bloom + subtle architectural grain (1-3% opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: 'var(--color-bloom)' }}
      />
      <div
        aria-hidden="true"
        className="bg-grain-overlay pointer-events-none fixed inset-0 z-[1]"
      />

      {/* Single site-wide Theme Switch in fixed top-right cluster */}
      <ThemeToggle />

      <IntroTransition
        heroReady={heroReady}
        replayTrigger={replayTrigger}
        onHeroRevealStart={handleHeroRevealStart}
        onComplete={handleIntroComplete}
      >
        <NavigationRail
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onReplayIntro={handleReplayIntro}
        />

        {/* Main Content Canvas offset by desktop fixed left rail */}
        <main className="md:pl-[76px]">
          <HeroSection
            heroRevealActive={heroRevealActive}
            onFirst3DFrame={handleFirst3DFrame}
            onOpenCircleModal={() =>
              openModal(
                'Connect Circle Registration',
                'Join curated emotional wellness circles of 10–12 peers where strangers become real friends—100% free.'
              )
            }
          />

          <TrackMatteTransition
            label="DEVELOPMENT & HAPPINESS • ACTIVE COMPETITIONS & WORK PROMISE"
            accent="navy"
          />

          <PromiseAndImpactSection
            onApplyCompetition={() =>
              openModal(
                'Impromptu Debates & Stage Presence',
                'Register for our quick, friendly 2-minute impromptu speaking challenge and claim your certified winner badge.'
              )
            }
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
            label="13+ SPECIALIZED ECOSYSTEMS • EVERYTHING UNDER ONE ROOF"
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
