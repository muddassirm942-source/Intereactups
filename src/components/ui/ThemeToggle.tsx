import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

/**
 * Single site-wide Theme Switch in a fixed top-right cluster:
 * - Offset 16px on mobile (`top-4 right-4`), 24px on desktop (`md:top-6 md:right-6`)
 * - Accessible switch (`role="switch"`, `aria-checked`, `aria-label="Dark theme"`, >= 44px hit target)
 * - Animates only the knob (soft spring translate) and icon (brief swap rotation)
 */
export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="fixed top-4 right-4 md:top-6 md:right-6 z-[60] flex items-center">
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark theme"
        title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        onClick={toggleTheme}
        className="group relative inline-flex min-h-[44px] min-w-[78px] cursor-pointer items-center rounded-full border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-1 shadow-[var(--shadow-cutout)] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-tertiary)]"
      >
        <span className="sr-only">Dark theme</span>

        {/* Track subtle icons */}
        <span
          aria-hidden="true"
          className="pointer-events-none flex w-full items-center justify-between px-2 text-[var(--color-muted)]"
        >
          <Sun className="h-3.5 w-3.5" strokeWidth={2.25} />
          <Moon className="h-3.5 w-3.5" strokeWidth={2.25} />
        </span>

        {/* Spring-animated sliding knob + brief icon rotation on swap */}
        <span
          aria-hidden="true"
          className={`absolute left-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-btn-primary-fg)] shadow-sm transition-transform duration-[420ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform ${
            isDark ? 'translate-x-[34px]' : 'translate-x-0'
          }`}
        >
          <span
            className={`inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              isDark ? 'rotate-[360deg]' : 'rotate-0'
            }`}
          >
            {isDark ? (
              <Moon className="h-4 w-4" strokeWidth={2.25} />
            ) : (
              <Sun className="h-4 w-4" strokeWidth={2.25} />
            )}
          </span>
        </span>
      </button>
    </div>
  );
}
