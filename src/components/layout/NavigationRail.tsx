import { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Compass,
  HelpCircle,
  Home,
  Layers,
  Menu,
  Mic2,
  RotateCcw,
  X,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home & Hero', icon: Home },
  { id: 'promise', label: 'Competitions & Promise', icon: Award },
  { id: 'live-projects', label: 'Live Projects', icon: Briefcase },
  { id: 'initiatives', label: '13+ Ecosystems', icon: Layers },
  { id: 'partnerships', label: 'College Chapters', icon: Building2 },
  { id: 'faq', label: 'Public Speaking FAQ', icon: HelpCircle },
  { id: 'portal', label: 'Application Portal', icon: Compass },
];

interface NavigationRailProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onReplayIntro: () => void;
}

/**
 * Architectural left rail matching InteractUp's split-shell identity (`sidebar-item`
 * & `sidebar-item-active` tokens from DESIGN.md) with a clean mobile topbar + drawer.
 */
export function NavigationRail({
  activeSection,
  onNavigate,
  onReplayIntro,
}: NavigationRailProps) {
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Desktop Left Rail */}
      <aside
        aria-label="Primary navigation"
        className={`theme-surface hidden md:flex fixed top-0 left-0 z-40 h-[100dvh] flex-col justify-between border-r-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] transition-[width,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          expanded ? 'w-[248px]' : 'w-[76px]'
        }`}
      >
        <div className="flex flex-col items-stretch gap-2 p-3">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'Collapse navigation sidebar' : 'Expand navigation sidebar'}
            aria-expanded={expanded}
            className="flex min-h-[48px] items-center justify-center gap-3 rounded-[4px] border-2 border-transparent px-3 py-2 text-[var(--color-primary)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
          >
            {expanded ? <X className="h-5 w-5 shrink-0" /> : <Menu className="h-5 w-5 shrink-0" />}
            {expanded && (
              <span className="font-[Montserrat] text-[14px] font-black uppercase tracking-tight">
                INTERACTUP
              </span>
            )}
          </button>

          <nav className="mt-2 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  title={item.label}
                  aria-label={item.label}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[46px] items-center gap-3 rounded-[4px] px-3.5 py-2.5 font-[Montserrat] text-[13px] font-extrabold transition-[background-color,color,border-color,box-shadow] duration-300 ease-out cursor-pointer ${
                    isActive
                      ? 'bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-fg)] shadow-[2px_2px_0px_var(--color-tertiary)]'
                      : 'bg-[var(--color-surface)] text-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)] border border-transparent hover:border-[var(--color-border)]'
                  } ${expanded ? 'justify-start' : 'justify-center'}`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {expanded && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--color-border)] p-3">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay 32-frame logo intro"
            aria-label="Replay 32-frame logo intro"
            className={`flex min-h-[44px] items-center gap-3 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 text-[var(--color-primary)] hover:border-[var(--color-border-strong)] cursor-pointer ${
              expanded ? 'justify-start' : 'justify-center'
            }`}
          >
            <RotateCcw className="h-4 w-4 shrink-0 text-[var(--color-tertiary)]" aria-hidden="true" />
            {expanded && (
              <span className="font-[Montserrat] text-[12px] font-bold uppercase">
                Replay Intro
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Top Header — leaves 112px right padding so fixed top-right ThemeToggle never overlaps */}
      <header className="theme-surface md:hidden sticky top-0 z-40 flex h-[76px] w-full items-center justify-between border-b-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-4 pr-[112px]">
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="flex min-h-[44px] items-center gap-2 font-[Montserrat] text-[15px] font-black uppercase tracking-tight text-[var(--color-primary)] cursor-pointer"
        >
          <Mic2 className="h-5 w-5 shrink-0 text-[var(--color-tertiary)]" aria-hidden="true" />
          <span>INTERACTUP</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Slide-Down Menu */}
      {mobileOpen && (
        <div
          data-lenis-prevent
          className="theme-surface md:hidden fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto border-b-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-5"
        >
          <nav className="flex flex-col gap-2.5" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[48px] items-center gap-3 rounded-[4px] border-2 px-4 py-3 font-[Montserrat] text-[14px] font-extrabold uppercase cursor-pointer ${
                    isActive
                      ? 'border-[var(--color-border-strong)] bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-fg)]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-primary)]'
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] border-2 border-[var(--color-tertiary)] bg-[var(--color-surface)] px-4 py-3 font-[Montserrat] text-[13px] font-bold uppercase text-[var(--color-tertiary)] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Replay 32-Frame Logo Intro</span>
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
