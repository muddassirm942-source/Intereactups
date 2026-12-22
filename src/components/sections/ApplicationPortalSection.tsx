import { ArrowRight, MessageCircle } from 'lucide-react';
import { PORTAL_ITEMS, type PortalItem, WHATSAPP_URL } from '../../data/interactupData';
import { MaskRise } from '../motion/TextEffects';

interface ApplicationPortalSectionProps {
  onOpenPortal: (item: PortalItem) => void;
  onJumpToSection: (id: string) => void;
}

export function ApplicationPortalSection({
  onOpenPortal,
  onJumpToSection,
}: ApplicationPortalSectionProps) {
  return (
    <>
      {/* Centralized Application Portal */}
      <section
        id="portal"
        className="theme-surface relative z-10 w-full bg-[var(--color-neutral)] px-5 py-20 md:px-8 border-t border-[var(--color-border)]"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center">
            <h2 className="type-h2 text-[var(--color-primary)]">
              Centralized application portal
            </h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[16px] leading-[1.6] text-[var(--color-secondary)]">
              Access open registration forms and contact community admins directly. All student
              matches are completely free.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PORTAL_ITEMS.map((item, idx) => (
              <MaskRise key={item.id} delay={idx * 0.05} duration={0.65}>
                <article className="theme-surface flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-cutout)] transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
                      <h3 className="font-[var(--font-display)] text-[16px] font-bold text-[var(--color-primary)]">
                        {item.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[var(--color-surface-elevated)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-tertiary)]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-4 text-[14px] leading-[1.55] text-[var(--color-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {item.actionType === 'whatsapp' ? (
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] border border-[var(--color-border-strong)] px-4 py-2.5 text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-elevated)]"
                      >
                        Apply / open form
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenPortal(item)}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] border border-[var(--color-border-strong)] px-4 py-2.5 text-[14px] font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-elevated)] active:scale-[0.98] cursor-pointer"
                      >
                        Apply / open form
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              </MaskRise>
            ))}
          </div>
        </div>
      </section>

      {/* Authentic InteractUp Footer */}
      <footer className="theme-surface relative z-10 w-full bg-[var(--color-surface)] px-5 py-14 md:px-8 border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="font-[var(--font-display)] text-[20px] font-bold tracking-tight text-[var(--color-primary)]">
                InteractUp
              </div>
              <p className="mt-3 max-w-[40ch] text-[14px] leading-[1.6] text-[var(--color-secondary)]">
                A global community of student builders and creative minds, upskilling, networking,
                and growing beyond limits.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]">
                Quick navigation
              </div>
              <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2">
                {[
                  { label: 'Programs', id: 'initiatives' },
                  { label: 'Circles', id: 'hero' },
                  { label: 'Events', id: 'promise' },
                  { label: 'Community', id: 'partnerships' },
                  { label: 'FAQ', id: 'faq' },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => onJumpToSection(link.id)}
                    className="w-fit min-h-[44px] text-[14px] font-medium text-[var(--color-primary)] hover:text-[var(--color-tertiary)] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="md:col-span-3">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]">
                Join ecosystem
              </div>
              <p className="mt-3 text-[14px] leading-[1.5] text-[var(--color-secondary)]">
                Have specific partnership queries? Reach our team:
              </p>
              <div className="mt-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[var(--color-btn-primary-bg)] px-5 py-2.5 text-[14px] font-semibold text-[var(--color-btn-primary-fg)] transition-transform duration-150 hover:opacity-95 active:scale-[0.97]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-[13px] text-[var(--color-muted)] sm:flex-row sm:items-center">
            <span>© 2026 InteractUp Community. All rights reserved.</span>
            {/* // TODO: verify official contact email */}
            <a
              href="mailto:hello@interactup.in"
              className="font-medium text-[var(--color-secondary)] hover:text-[var(--color-tertiary)] transition-colors"
            >
              hello@interactup.in
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
