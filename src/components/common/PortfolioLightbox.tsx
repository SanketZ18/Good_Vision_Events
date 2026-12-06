import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  MapPin,
  Users,
  X,
} from "lucide-react";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { ActionLink } from "@/components/common/Button";

export interface PortfolioLightboxDetail {
  id: string;
  title: string;
  category: string;
  venueSetting: string;
  location: string;
  guestScale: string;
  budgetScope: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  highlights: readonly string[];
  enquiryTo: string;
}

export interface PortfolioLightboxLabels {
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  sampleTag: string;
  sampleNote: string;
  locationLabel: string;
  guestLabel: string;
  venueLabel: string;
  tierLabel: string;
  scopeHeading: string;
  enquiryCta: string;
}

export interface PortfolioLightboxProps {
  item: PortfolioLightboxDetail | null;
  currentIndex: number;
  totalCount: number;
  labels: PortfolioLightboxLabels;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function PortfolioLightbox({
  item,
  currentIndex,
  totalCount,
  labels,
  onClose,
  onPrevious,
  onNext,
}: PortfolioLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = item !== null;

  useScrollLock(isOpen);
  useFocusTrap(dialogRef, isOpen, item?.id);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && totalCount > 1) {
        onPrevious();
      } else if (event.key === "ArrowRight" && totalCount > 1) {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, totalCount, onClose, onPrevious, onNext]);

  return (
    <AnimatePresence>
      {item ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-lightbox-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-deep-charcoal/90"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            key={item.id}
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-deep-charcoal/15 bg-pure-white shadow-2xl"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-3 border-b border-deep-charcoal/10 bg-warm-ivory px-4 py-3 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-royal-green px-3 py-1 text-xs font-medium text-warm-ivory">
                  {item.category}
                </span>
                <span className="rounded-full border border-royal-maroon/25 bg-pure-white px-2.5 py-0.5 text-xs font-medium text-royal-maroon">
                  {labels.sampleTag}
                </span>
                {totalCount > 1 ? (
                  <span className="text-xs font-medium text-deep-charcoal/70 tabular-nums">
                    {currentIndex + 1} / {totalCount}
                  </span>
                ) : null}
              </div>

              <div className="flex items-center gap-1.5">
                {totalCount > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={onPrevious}
                      aria-label={labels.previousLabel}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-deep-charcoal/15 bg-pure-white text-deep-charcoal transition-colors hover:border-royal-maroon hover:text-royal-maroon"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label={labels.nextLabel}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-deep-charcoal/15 bg-pure-white text-deep-charcoal transition-colors hover:border-royal-maroon hover:text-royal-maroon"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                ) : null}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={labels.closeLabel}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-deep-charcoal/15 bg-pure-white text-deep-charcoal transition-colors hover:border-royal-maroon hover:bg-royal-maroon hover:text-warm-ivory"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              <div className="bg-warm-ivory/60 p-4 sm:p-6 lg:col-span-7 lg:flex lg:items-center">
                <div className="w-full overflow-hidden rounded-2xl border border-deep-charcoal/10 bg-pure-white shadow-[var(--shadow-soft)]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
                <div>
                  <h2
                    id="portfolio-lightbox-title"
                    className="font-heading text-2xl font-semibold text-royal-maroon sm:text-3xl"
                  >
                    {item.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-deep-charcoal/80">
                    {item.summary}
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-deep-charcoal/10 bg-warm-ivory/75 p-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="flex items-center gap-1.5 font-semibold text-deep-charcoal/65">
                        <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>{labels.locationLabel}</span>
                      </dt>
                      <dd className="mt-1 font-medium text-deep-charcoal">{item.location}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-semibold text-deep-charcoal/65">
                        <Users className="h-3.5 w-3.5 text-royal-green" aria-hidden="true" />
                        <span>{labels.guestLabel}</span>
                      </dt>
                      <dd className="mt-1 font-medium text-deep-charcoal">{item.guestScale}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-semibold text-deep-charcoal/65">
                        <Building2 className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>{labels.venueLabel}</span>
                      </dt>
                      <dd className="mt-1 font-medium text-deep-charcoal">{item.venueSetting}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-semibold text-deep-charcoal/65">
                        <Layers className="h-3.5 w-3.5 text-royal-green" aria-hidden="true" />
                        <span>{labels.tierLabel}</span>
                      </dt>
                      <dd className="mt-1 font-medium text-deep-charcoal">{item.budgetScope}</dd>
                    </div>
                  </dl>

                  <div className="mt-5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-royal-green">
                      {labels.scopeHeading}
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {item.highlights.map((highlight, idx) => (
                        <li
                          key={`${idx}-${highlight}`}
                          className="flex items-start gap-2 text-sm text-deep-charcoal/85"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-royal-green"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 rounded-xl border border-warm-peach bg-warm-ivory px-3.5 py-2.5 text-xs leading-relaxed text-deep-charcoal/75">
                    {labels.sampleNote}
                  </p>
                </div>

                <div className="mt-6 border-t border-deep-charcoal/10 pt-5">
                  <ActionLink
                    to={item.enquiryTo}
                    onClick={onClose}
                    variant="primary"
                    size="md"
                    fullWidth
                    rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    {labels.enquiryCta}
                  </ActionLink>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
