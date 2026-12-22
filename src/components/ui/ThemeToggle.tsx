import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

/**
 * Compact Theme Switch placed cleanly inside the Top Navigation Bar's right cluster.
 * Accessible (`role="switch"`, `aria-checked`, `aria-label="Dark theme"`, >= 44px hit target).
 */
export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className="relative inline-flex h-[44px] w-[72px] shrink-0 cursor-pointer items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-tertiary)]"
    >
      <span className="sr-only">Dark theme</span>
      <span
        aria-hidden="true"
        className="pointer-events-none flex w-full items-center justify-between px-1.5 text-[var(--color-muted)]"
      >
        <Sun className="h-3.5 w-3.5" strokeWidth={2} />
        <Moon className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-neutral)] transition-transform duration-[380ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform ${
          isDark ? 'translate-x-[32px]' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5" strokeWidth={2.2} />
        ) : (
          <Sun className="h-3.5 w-3.5" strokeWidth={2.2} />
        )}
      </span>
    </button>
  );
}
