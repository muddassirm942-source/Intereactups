import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { Button, type ButtonVariant } from '../ui/Button';
import { WHATSAPP_URL } from '../../data/interactupData';

interface ApplicationModalProps {
  open: boolean;
  title: string;
  subtitle: string;
  onClose: () => void;
}

/**
 * Accessible Application Modal with `data-lenis-prevent`, Escape dismissal,
 * visible labels, and inline validation.
 */
export function ApplicationModal({ open, title, subtitle, onClose }: ApplicationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('Student (All Disciplines)');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="theme-surface max-h-[90dvh] w-full max-w-[540px] overflow-y-auto rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-cutout-lg)]"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[var(--color-border-strong)] pb-4">
          <div>
            <span className="type-badge uppercase text-[var(--color-tertiary)]">INTERACTUP PORTAL</span>
            <h2 id="modal-title" className="mt-1 type-h4 uppercase text-[var(--color-primary)]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] hover:bg-[var(--color-btn-primary-bg)] hover:text-[var(--color-btn-primary-fg)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-[14px] leading-[1.55] text-[var(--color-secondary)]">{subtitle}</p>

        {submitted ? (
          <div className="mt-6 rounded-[4px] border-2 border-[var(--color-success)] bg-[var(--color-surface-elevated)] p-5">
            <div className="flex items-center gap-2 font-[Montserrat] text-[15px] font-black text-[var(--color-primary)]">
              <CheckCircle2 className="h-5 w-5 text-[var(--color-success)]" />
              <span>Application Prepared for {name}</span>
            </div>
            <p className="mt-2 text-[14px] text-[var(--color-secondary)]">
              Continue directly with our community coordinators on WhatsApp to join your batch or
              circle immediately—100% free.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                variant="liquid-arrow"
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `Hi InteractUp! I'm ${name} (${track}) applying for: ${title}`
                )}`}
                target="_blank"
                icon={<MessageCircle className="h-4 w-4" />}
              >
                Open Official WhatsApp
              </Button>
              <Button variant="viewfinder" onClick={onClose}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4" noValidate>
            <div>
              <label
                htmlFor="app-name"
                className="block font-[Montserrat] text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--color-primary)]"
              >
                Full Name
              </label>
              <input
                id="app-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="mt-1.5 min-h-[46px] w-full rounded-[4px] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[15px] text-[var(--color-primary)] focus:border-[var(--color-border-strong)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="app-email"
                className="block font-[Montserrat] text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--color-primary)]"
              >
                Email Address
              </label>
              <input
                id="app-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 min-h-[46px] w-full rounded-[4px] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[15px] text-[var(--color-primary)] focus:border-[var(--color-border-strong)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="app-track"
                className="block font-[Montserrat] text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--color-primary)]"
              >
                Your Pathway
              </label>
              <select
                id="app-track"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-[4px] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[15px] text-[var(--color-primary)] focus:border-[var(--color-border-strong)] focus:outline-none"
              >
                <option>Student (All Disciplines)</option>
                <option>Working Professional</option>
                <option>Startup / Builder</option>
                <option>College / University Partner</option>
              </select>
            </div>

            {error && (
              <p role="alert" className="text-[13px] font-semibold text-[var(--color-error)]">
                {error}
              </p>
            )}

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <Button variant="liquid-arrow" type="submit">
                Continue to Portal
              </Button>
              <Button
                variant="viewfinder"
                href={WHATSAPP_URL}
                target="_blank"
                icon={<MessageCircle className="h-4 w-4 text-[var(--color-success)]" />}
              >
                Direct WhatsApp
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface MotionLabModalProps {
  open: boolean;
  onClose: () => void;
}

const ALL_BUTTON_VARIANTS: { variant: ButtonVariant; role: string }[] = [
  { variant: 'liquid-arrow', role: 'Site-wide Primary' },
  { variant: 'viewfinder', role: 'Site-wide Secondary' },
  { variant: 'liquid-glass', role: 'Hero & Preview Surface' },
  { variant: 'bouncy', role: 'Competitions CTA' },
  { variant: 'fast-forward', role: 'Live Projects CTA' },
  { variant: 'side-swap', role: 'College Collab CTA' },
  { variant: 'arrow-shift', role: 'Committee CTA' },
  { variant: 'pixel-dissolve', role: 'Brand & Audit CTA' },
  { variant: 'arrow-reveal', role: 'Services Card CTA' },
  { variant: 'dock', role: 'Navigation & Dock' },
  { variant: 'rollover', role: 'Application Portal CTA' },
];

export function MotionLabModal({ open, onClose }: MotionLabModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="motion-lab-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="theme-surface max-h-[90dvh] w-full max-w-[820px] overflow-y-auto rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-cutout-lg)]"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[var(--color-border-strong)] pb-4">
          <div>
            <span className="type-badge uppercase text-[var(--color-tertiary)]">DESIGN SYSTEM SPEC</span>
            <h2 id="motion-lab-title" className="mt-1 type-h4 uppercase text-[var(--color-primary)]">
              11 Button Variants &amp; Motion Tokens
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close motion spec"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] hover:bg-[var(--color-btn-primary-bg)] hover:text-[var(--color-btn-primary-fg)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ALL_BUTTON_VARIANTS.map(({ variant, role }) => (
            <div
              key={variant}
              className="flex flex-col justify-between gap-3 rounded-[4px] border-2 border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4"
            >
              <div className="flex items-center justify-between text-[12px]">
                <code className="font-mono font-bold text-[var(--color-primary)]">{variant}</code>
                <span className="text-[var(--color-muted)]">{role}</span>
              </div>
              <div>
                <Button variant={variant}>{variant.replace('-', ' ')}</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
