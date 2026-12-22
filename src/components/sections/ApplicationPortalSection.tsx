import { MessageCircle } from 'lucide-react';
import { PORTAL_ITEMS, type PortalItem, WHATSAPP_URL } from '../../data/interactupData';
import { Button } from '../ui/Button';
import { MaskRise, WordStagger } from '../motion/TextEffects';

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
        className="theme-surface relative z-10 w-full bg-[var(--color-neutral)] px-5 py-20 md:px-10 lg:px-14 border-t-2 border-[var(--color-border-strong)]"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <WordStagger
              text="CENTRALIZED APPLICATION PORTAL"
              className="type-h2 uppercase text-[var(--color-primary)]"
            />
            <p className="mx-auto mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--color-secondary)]">
              Access open registration forms and contact community admins directly. All student
              matches are completely free.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PORTAL_ITEMS.map((item, idx) => (
              <MaskRise key={item.id} delay={idx * 0.05} duration={0.8}>
                <article className="theme-surface flex h-full flex-col justify-between rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-cutout)]">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--color-border-strong)] pb-3">
                      <h3 className="font-[Montserrat] text-[14px] font-black uppercase tracking-tight text-[var(--color-primary)]">
                        {item.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-tertiary)]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-4 text-[14px] leading-[1.55] text-[var(--color-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {item.actionType === 'whatsapp' ? (
                      <Button
                        variant="rollover"
                        href={WHATSAPP_URL}
                        target="_blank"
                        fullWidth
                      >
                        APPLY / OPEN FORM
                      </Button>
                    ) : (
                      <Button
                        variant="rollover"
                        onClick={() => onOpenPortal(item)}
                        fullWidth
                      >
                        APPLY / OPEN FORM
                      </Button>
                    )}
                  </div>
                </article>
              </MaskRise>
            ))}
          </div>
        </div>
      </section>

      {/* Authentic InteractUp Footer */}
      <footer className="theme-surface relative z-10 w-full bg-[var(--color-surface)] px-5 py-14 md:px-10 lg:px-14 border-t-2 border-[var(--color-border-strong)]">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="font-[Montserrat] text-[22px] font-black uppercase tracking-tight text-[var(--color-primary)]">
                INTERACTUP
              </div>
              <p className="mt-3 max-w-[40ch] text-[14px] leading-[1.6] text-[var(--color-secondary)]">
                A global community of student builders and creative minds, upskilling, networking,
                and growing beyond limits.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="font-[Montserrat] text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-muted)]">
                QUICK NAVIGATION
              </div>
              <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
                {[
                  { label: 'ABOUT', id: 'hero' },
                  { label: 'INITIATIVES', id: 'initiatives' },
                  { label: 'STREAK LADDER', id: 'promise' },
                  { label: 'FIND YOUR CIRCLE', id: 'portal' },
                  { label: 'CORE COMMITTEE', id: 'live-projects' },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => onJumpToSection(link.id)}
                    className="w-fit min-h-[36px] font-[Montserrat] text-[13px] font-extrabold uppercase tracking-[0.02em] text-[var(--color-primary)] hover:text-[var(--color-tertiary)] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="md:col-span-3">
              <div className="font-[Montserrat] text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-muted)]">
                JOIN ECOSYSTEM
              </div>
              <p className="mt-3 text-[14px] leading-[1.5] text-[var(--color-secondary)]">
                Have specific partnership queries? Reach our team:
              </p>
              <div className="mt-4">
                <Button
                  variant="liquid-arrow"
                  href={WHATSAPP_URL}
                  target="_blank"
                  icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                >
                  CHAT ON WHATSAPP
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[var(--color-border)] pt-6 text-[13px] text-[var(--color-muted)]">
            © 2026 InteractUp Community. All rights reserved. Created for students and builders.
          </div>
        </div>
      </footer>
    </>
  );
}
