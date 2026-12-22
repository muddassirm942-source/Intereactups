import { useState } from 'react';
import { Building2, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { CAMPUS_BENEFITS, FAQ_ITEMS } from '../../data/interactupData';
import { Button } from '../ui/Button';
import { VideoSlot } from '../ui/VideoSlot';
import { MaskRise, WordStagger } from '../motion/TextEffects';

interface PartnershipsAndFaqSectionProps {
  onOpenChapterModal: (topic: string) => void;
}

export function PartnershipsAndFaqSection({
  onOpenChapterModal,
}: PartnershipsAndFaqSectionProps) {
  const [benefitIndex, setBenefitIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const maxStep = CAMPUS_BENEFITS.length - 1;
  const goPrev = () => setBenefitIndex((i) => (i <= 0 ? maxStep : i - 1));
  const goNext = () => setBenefitIndex((i) => (i >= maxStep ? 0 : i + 1));

  return (
    <>
      {/* College & University Partnerships */}
      <section
        id="partnerships"
        className="theme-surface relative z-10 w-full bg-[var(--color-surface)] px-5 py-20 md:px-10 lg:px-14 border-y-2 border-[var(--color-border-strong)]"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <span className="inline-flex items-center gap-2 type-badge uppercase text-[var(--color-error)]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                College &amp; University Partnerships
              </span>
              <WordStagger
                text="LAUNCH AN OFFICIAL INTERACTUP COLLEGE CHAPTER ON YOUR CAMPUS"
                className="mt-3 type-h2 uppercase text-[var(--color-primary)]"
              />
              <MaskRise delay={0.1} duration={0.85}>
                <p className="mt-4 text-[16px] leading-[1.6] text-[var(--color-secondary)]">
                  Partner with our National Committees to bring verified campus visibility,
                  student-support R&amp;D, live industry projects, curated internships, and
                  international delegation pathways directly to students across every academic
                  stream on your campus.
                </p>
              </MaskRise>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                variant="side-swap"
                onClick={() => onOpenChapterModal('Open a College Collab')}
              >
                OPEN A COLLEGE COLLAB
              </Button>
              <Button
                variant="pixel-dissolve"
                onClick={() => onOpenChapterModal('Brand & Audit Partnerships')}
              >
                BRAND &amp; AUDIT PARTNERSHIPS
              </Button>
            </div>
          </div>

          <div className="mt-10">
            <VideoSlot
              id="campus-01"
              webmSrc="/campus-01.webm"
              mp4Src="/campus-01.mp4"
              posterSrc="/campus-01-poster.webp"
              label="Pan-India campus chapter activation & student leadership summit"
              aspectRatio="21 / 9"
              surfaceClassName="bg-[var(--color-surface)]"
            />
          </div>

          {/* 7-Benefit Interactive Carousel */}
          <div className="theme-surface mt-10 rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-6 shadow-[var(--shadow-cutout-lg)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="type-h4 text-[var(--color-primary)]">Benefits That You Cannot Ignore</h3>
                <p className="mt-1 text-[14px] text-[var(--color-muted)]">
                  What partner colleges unlock for students across every discipline, plus ongoing
                  opportunities disclosed directly to official chapters.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous campus benefit"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-btn-primary-bg)] hover:text-[var(--color-btn-primary-fg)] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="min-w-[48px] text-center font-[Montserrat] text-[13px] font-extrabold tabular-nums text-[var(--color-primary)]">
                  {benefitIndex + 1} / {CAMPUS_BENEFITS.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next campus benefit"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-btn-primary-bg)] hover:text-[var(--color-btn-primary-fg)] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[0, 1, 2].map((offset) => {
                const idx = (benefitIndex + offset) % CAMPUS_BENEFITS.length;
                const b = CAMPUS_BENEFITS[idx];
                const isLead = offset === 0 || b.featured;
                return (
                  <article
                    key={b.id}
                    className={`theme-surface flex flex-col justify-between rounded-[4px] border-2 p-5 transition-all duration-300 ${
                      b.featured
                        ? 'border-[var(--color-border-strong)] bg-[#0F172A] text-white'
                        : isLead
                        ? 'border-[var(--color-tertiary)] bg-[var(--color-surface)] shadow-[var(--shadow-cutout-accent)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-[Montserrat] text-[11px] font-bold uppercase tracking-[0.06em] ${
                          b.featured ? 'text-[#FDE047]' : 'text-[var(--color-tertiary)]'
                        }`}
                      >
                        {b.tag}
                      </span>
                      <h4
                        className={`mt-2 font-[Montserrat] text-[17px] font-black leading-snug ${
                          b.featured ? 'text-white' : 'text-[var(--color-primary)]'
                        }`}
                      >
                        {b.title}
                      </h4>
                      <p
                        className={`mt-2.5 text-[14px] leading-[1.55] ${
                          b.featured ? 'text-[#CBD5E1]' : 'text-[var(--color-secondary)]'
                        }`}
                      >
                        {b.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Benefit slides">
                {CAMPUS_BENEFITS.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-label={`Show benefit ${idx + 1}: ${b.title}`}
                    aria-selected={idx === benefitIndex}
                    onClick={() => setBenefitIndex(idx)}
                    className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === benefitIndex
                        ? 'w-7 bg-[var(--color-primary)]'
                        : 'w-3 bg-[var(--color-border)] hover:bg-[var(--color-muted)]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenChapterModal('Request Partner Chapter Details')}
                className="min-h-[44px] font-[Montserrat] text-[13px] font-extrabold underline underline-offset-4 text-[var(--color-primary)] hover:text-[var(--color-tertiary)] cursor-pointer"
              >
                Request Partner Chapter Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Public Speaking Guide & FAQ */}
      <section id="faq" className="theme-surface relative z-10 w-full bg-[var(--color-neutral)] px-5 py-20 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center">
            <span className="type-badge uppercase text-[var(--color-muted)]">
              PUBLIC SPEAKING GUIDE &amp; FAQ
            </span>
            <WordStagger
              text="LEARN & PRACTICE PUBLIC SPEAKING GLOBALLY"
              className="mt-3 type-h2 uppercase text-[var(--color-primary)]"
            />
            <p className="mx-auto mt-3 max-w-[58ch] text-[16px] leading-[1.6] text-[var(--color-secondary)]">
              Everything you need to start conquering stage fear, building fluency, and speaking
              confidently on any global stage.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`theme-surface rounded-[4px] border-2 bg-[var(--color-surface)] transition-colors duration-200 ${
                    isOpen ? 'border-[var(--color-accent)] shadow-[var(--shadow-cutout)]' : 'border-[var(--color-border)]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-[Montserrat] text-[15px] font-black leading-snug text-[var(--color-primary)]">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-primary)]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[var(--color-border)] px-5 py-4 text-[14px] leading-[1.6] text-[var(--color-secondary)]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
