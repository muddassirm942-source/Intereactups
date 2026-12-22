import { useState } from 'react';
import { Menu, Mic2, X } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'initiatives', label: 'Programs' },
  { id: 'hero', label: 'Circles' },
  { id: 'promise', label: 'Events' },
  { id: 'partnerships', label: 'Community' },
];

interface NavigationRailProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onJoinFree?: () => void;
  onReplayIntro: () => void;
}

/**
 * Clean editorial top navigation bar:
 * - Left: InteractUp logo
 * - Center: labeled links (Programs, Circles, Events, Community)
 * - Right: ThemeToggle + solid primary "Join free" button
 * - Mobile: hamburger menu opening the same labeled links + "Join free"
 */
export function NavigationRail({
  activeSection,
  onNavigate,
  onJoinFree,
}: NavigationRailProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const handleJoin = () => {
    setMobileOpen(false);
    if (onJoinFree) {
      onJoinFree();
    } else {
      onNavigate('portal');
    }
  };

  return (
    <header className="theme-surface sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-neutral)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8">
        {/* Left: Logo */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--color-primary)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-tertiary)] rounded-[6px]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <Mic2 className="h-4 w-4 text-[var(--color-tertiary)]" aria-hidden="true" />
          </span>
          <span className="font-[var(--font-display)] text-[18px] font-bold tracking-tight">
            InteractUp
          </span>
        </button>

        {/* Center: Desktop Labeled Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`min-h-[44px] rounded-[8px] px-4 py-2 text-[14px] font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[var(--color-tertiary)] bg-[var(--color-surface)]'
                    : 'text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Theme Switch + Primary Join free CTA */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            type="button"
            onClick={handleJoin}
            className="hidden md:inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center justify-center rounded-[10px] bg-[var(--color-btn-primary-bg)] px-5 py-2.5 text-[14px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.97] cursor-pointer"
          >
            Join free
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Navigation Menu */}
      {mobileOpen && (
        <div
          data-lenis-prevent
          className="md:hidden fixed inset-x-0 top-[72px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--color-neutral)] px-6 py-8"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[52px] w-full items-center rounded-xl px-4 py-3 text-left font-[var(--font-display)] text-[22px] font-bold cursor-pointer ${
                    isActive
                      ? 'bg-[var(--color-surface)] text-[var(--color-tertiary)]'
                      : 'text-[var(--color-primary)] hover:bg-[var(--color-surface)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleJoin}
            className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-[10px] bg-[var(--color-btn-primary-bg)] px-6 py-3 text-[16px] font-semibold text-[var(--color-btn-primary-fg)] active:scale-[0.98] cursor-pointer"
          >
            Join free
          </button>
        </div>
      )}
    </header>
  );
}
