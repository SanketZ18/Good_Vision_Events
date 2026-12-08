import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowRight, MapPin } from "lucide-react";
import { NAV_ITEMS, ROUTES } from "@/lib/routes";
import { BRAND_CONFIG } from "@/lib/brand";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { BrandMark } from "@/components/common/BrandMark";
import { ActionLink } from "@/components/common/Button";

export interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenuDrawer({ isOpen, onClose }: MobileMenuDrawerProps) {
  const { t } = useTranslation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useScrollLock(isOpen);
  useFocusTrap(drawerRef, isOpen);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t("common.mobileNavLabel")}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-deep-charcoal/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            ref={drawerRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-deep-charcoal/12 bg-warm-ivory p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-deep-charcoal/10 bg-warm-ivory pb-5">
              <BrandMark onNavigate={onClose} variant="drawer" />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t("common.closeMenu")}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-deep-charcoal/15 bg-transparent text-deep-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6">
              <nav aria-label={t("common.mobileNavLabel")}>
                <ul className="space-y-1.5">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === ROUTES.home}
                        onClick={onClose}
                        className={({ isActive }) =>
                          [
                            "flex items-center justify-between px-0 py-2.5 font-heading text-2xl transition-colors",
                            isActive
                              ? "text-terracotta"
                              : "text-royal-maroon hover:text-terracotta",
                          ].join(" ")
                        }
                      >
                        <span>{t(`nav.${item.key}`)}</span>
                        <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 border-t border-deep-charcoal/10 pt-5">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-royal-green">
                  <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  {t("footer.servingAcross", { region: BRAND_CONFIG.primaryRegion })}
                </p>
                <p className="mt-1.5 text-sm text-deep-charcoal/80">
                  {BRAND_CONFIG.serviceCities.join(" • ")}
                </p>
              </div>
            </div>

            <div className="border-t border-deep-charcoal/10 pt-5">
              <ActionLink
                to={ROUTES.contact}
                onClick={onClose}
                variant="primary"
                size="lg"
                fullWidth
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {t("common.planYourEvent")}
              </ActionLink>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
