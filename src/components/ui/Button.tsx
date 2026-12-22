import { type ReactNode, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';

export type ButtonVariant =
  | 'liquid-arrow' // Site-wide Primary
  | 'viewfinder' // Site-wide Secondary
  | 'liquid-glass'
  | 'bouncy'
  | 'fast-forward'
  | 'side-swap'
  | 'arrow-shift'
  | 'pixel-dissolve'
  | 'arrow-reveal'
  | 'dock'
  | 'rollover';

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  ariaLabel?: string;
  icon?: ReactNode;
  fullWidth?: boolean;
}

/**
 * Unified InteractUp Button component implementing all 11 agency motion variants.
 * Site-wide defaults:
 *  - Primary: `liquid-arrow`
 *  - Secondary: `viewfinder`
 * Guarantees >= 44px touch target (min-h-[50px] per DESIGN.md), active press feedback,
 * keyboard focus-visible ring, and disabled states.
 */
export function Button({
  children,
  variant = 'liquid-arrow',
  href,
  target,
  rel,
  onClick,
  disabled = false,
  type = 'button',
  className = '',
  ariaLabel,
  icon,
  fullWidth = false,
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);

  const baseLayout = [
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap',
    'min-h-[50px] px-[26px] py-[13px] rounded-[4px]',
    'font-[Montserrat] font-bold text-[13.6px] leading-[18px] tracking-[0.02em] uppercase',
    'select-none cursor-pointer transition-all',
    'duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
    'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-tertiary)]',
    'disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none',
    fullWidth ? 'w-full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const variantClasses: Record<ButtonVariant, string> = {
    'liquid-arrow':
      'bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-fg)] border-2 border-[var(--color-border-strong)] shadow-[3px_3px_0px_var(--color-tertiary)] hover:text-white active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
    viewfinder:
      'bg-[var(--color-btn-secondary-bg)] text-[var(--color-btn-secondary-fg)] border-2 border-[var(--color-border-strong)] hover:bg-[var(--color-surface-elevated)] active:scale-[0.98]',
    'liquid-glass':
      'bg-[var(--color-surface-glass)] backdrop-blur-sm text-[var(--color-primary)] border-2 border-[var(--color-border-strong)] shadow-[3px_3px_0px_var(--color-border-strong)] hover:text-[var(--color-btn-primary-fg)] active:translate-y-[1px]',
    bouncy:
      'bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-fg)] border-2 border-[var(--color-border-strong)] hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.95] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-[4px_4px_0px_var(--color-accent)]',
    'fast-forward':
      'bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-fg)] border-2 border-[var(--color-border-strong)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-white active:translate-y-[1px]',
    'side-swap':
      'bg-[var(--color-btn-secondary-bg)] text-[var(--color-btn-secondary-fg)] border-2 border-[var(--color-border-strong)] hover:bg-[var(--color-btn-primary-bg)] hover:text-[var(--color-btn-primary-fg)] active:translate-y-[1px]',
    'arrow-shift':
      'bg-[var(--color-btn-secondary-bg)] text-[var(--color-btn-secondary-fg)] border-2 border-[var(--color-border-strong)] hover:shadow-[4px_4px_0px_var(--color-border-strong)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
    'pixel-dissolve':
      'bg-[var(--color-btn-secondary-bg)] text-[var(--color-btn-secondary-fg)] border-2 border-[var(--color-border-strong)] hover:text-[var(--color-btn-primary-fg)] active:scale-[0.98]',
    'arrow-reveal':
      'bg-transparent text-[var(--color-tertiary)] border-2 border-transparent hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)] px-4 active:translate-y-[1px]',
    dock:
      'bg-[var(--color-btn-secondary-bg)] text-[var(--color-btn-secondary-fg)] border-2 border-[var(--color-border-strong)] hover:-translate-y-1 hover:shadow-[0_6px_0_var(--color-border-strong)] active:translate-y-0 active:shadow-none',
    rollover:
      'bg-[var(--color-btn-secondary-bg)] text-[var(--color-btn-secondary-fg)] border-2 border-[var(--color-border-strong)] hover:bg-[var(--color-btn-primary-bg)] hover:text-[var(--color-btn-primary-fg)] active:scale-[0.98]',
  };

  const renderInner = () => {
    switch (variant) {
      case 'liquid-arrow':
        return (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-[#5B21B6] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
            />
            <span className="relative z-10 flex items-center gap-2.5">
              {icon}
              <span>{children}</span>
              <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5" />
                <ArrowRight className="absolute -left-5 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5" />
              </span>
            </span>
          </>
        );

      case 'liquid-glass':
        return (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-[var(--color-btn-primary-bg)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:h-full group-focus-visible:h-full"
            />
            <span className="relative z-10 flex items-center gap-2.5">
              {icon}
              <span>{children}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </>
        );

      case 'viewfinder':
        return (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-1 h-2 w-2 border-t-2 border-l-2 border-[var(--color-tertiary)] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:top-1.5 group-hover:left-1.5 group-focus-visible:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 right-1 h-2 w-2 border-t-2 border-r-2 border-[var(--color-tertiary)] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:top-1.5 group-hover:right-1.5 group-focus-visible:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-1 h-2 w-2 border-b-2 border-l-2 border-[var(--color-tertiary)] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:bottom-1.5 group-hover:left-1.5 group-focus-visible:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 right-1 h-2 w-2 border-b-2 border-r-2 border-[var(--color-tertiary)] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:bottom-1.5 group-hover:right-1.5 group-focus-visible:opacity-100"
            />
            <span className="relative z-10 flex items-center gap-2.5">
              {icon}
              <span>{children}</span>
            </span>
          </>
        );

      case 'fast-forward':
        return (
          <span className="relative z-10 flex items-center gap-2">
            {icon}
            <span>{children}</span>
            <span className="inline-flex items-center -space-x-2">
              <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              <ChevronRight className="h-4 w-4 opacity-60 transition-all duration-200 group-hover:translate-x-1.5 group-hover:opacity-100" />
            </span>
          </span>
        );

      case 'side-swap':
        return (
          <span className="relative z-10 flex items-center gap-2.5">
            <ArrowRight className="h-4 w-4 -ml-5 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:opacity-100" />
            <span>{children}</span>
            <ArrowRight className="h-4 w-4 transition-all duration-300 group-hover:translate-x-4 group-hover:opacity-0 group-hover:w-0" />
          </span>
        );

      case 'arrow-shift':
        return (
          <span className="relative z-10 flex items-center gap-3">
            {icon}
            <span>{children}</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-fg)] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#5B21B6] group-hover:text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </span>
        );

      case 'pixel-dissolve':
        return (
          <>
            <span
              aria-hidden="true"
              className="btn-pixel-grid pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[var(--color-btn-primary-bg)] opacity-0 transition-opacity duration-300 delay-75 group-hover:opacity-95"
            />
            <span className="relative z-10 flex items-center gap-2.5">
              {icon}
              <span>{children}</span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </>
        );

      case 'arrow-reveal':
        return (
          <span className="relative z-10 flex items-center gap-1.5">
            <span>{children}</span>
            <span className="inline-flex max-w-0 overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-w-[24px] group-focus-visible:max-w-[24px]">
              <ArrowRight className="h-4 w-4 shrink-0" />
            </span>
          </span>
        );

      case 'dock':
        return (
          <span className="relative z-10 flex items-center gap-2 transition-transform duration-200 group-hover:scale-105">
            {icon}
            <span>{children}</span>
          </span>
        );

      case 'rollover':
        return (
          <span className="relative z-10 inline-flex h-[18px] items-center gap-2 overflow-hidden">
            {icon}
            <span className="relative block h-[18px] overflow-hidden">
              <span
                className={`block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  hovered ? '-translate-y-1/2' : 'translate-y-0'
                }`}
              >
                <span className="block h-[18px] leading-[18px]">{children}</span>
                <span className="block h-[18px] leading-[18px]" aria-hidden="true">
                  {children}
                </span>
              </span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        );

      case 'bouncy':
      default:
        return (
          <span className="relative z-10 flex items-center gap-2.5">
            {icon}
            <span>{children}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        );
    }
  };

  const classes = `${baseLayout} ${variantClasses[variant]} ${className}`;

  if (href && !disabled) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
        aria-label={ariaLabel}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {renderInner()}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {renderInner()}
    </button>
  );
}
