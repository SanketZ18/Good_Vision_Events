import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { Menu, ArrowRight } from "lucide-react";
import { NAV_ITEMS, ROUTES } from "@/lib/routes";
import { BrandMark } from "@/components/common/BrandMark";
import { ActionLink } from "@/components/common/Button";
import { MobileMenuDrawer } from "@/components/layout/MobileMenuDrawer";

export function Navbar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isScrolled
            ? "border-b border-warm-ivory/15 bg-deep-charcoal/70 shadow-[var(--shadow-soft)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <div className="editorial-container flex h-[4.75rem] items-center justify-between gap-4">
          <BrandMark tone="light" variant="navbar" />

          <nav
            aria-label={t("common.primaryNavLabel")}
            className="hidden items-center gap-4 xl:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === ROUTES.home}
                className={({ isActive }) =>
                  [
                    "relative px-1.5 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "text-terracotta"
                      : "text-warm-ivory/90 hover:text-terracotta",
                  ].join(" ")
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{t(`nav.${item.key}`)}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="desktop-nav-active"
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-terracotta"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <ActionLink
                to={ROUTES.contact}
                variant="primary"
                size="sm"
                className="!rounded-sm !bg-terracotta !text-deep-charcoal !border-terracotta hover:!bg-warm-peach"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                {t("common.planYourEvent")}
              </ActionLink>
            </div>

            <motion.button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              whileTap={{ scale: 0.94 }}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={t("common.openMenu")}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-warm-ivory/45 bg-transparent text-warm-ivory transition-colors hover:border-terracotta hover:text-terracotta xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </header>

      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
