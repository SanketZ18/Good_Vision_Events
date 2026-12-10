import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useScrollMotion } from "@/hooks/useScrollMotion";
import { SeoManager } from "@/components/common/SeoManager";
import { FloatingSocialLinks } from "@/components/layout/FloatingSocialLinks";

export interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const motionScopeRef = useScrollMotion(pathname);

  return (
    <div className="flex min-h-screen flex-col bg-warm-ivory text-deep-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-royal-maroon focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-warm-ivory"
      >
        {t("common.skipToContent")}
      </a>

      <Navbar />
      <SeoManager />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            ref={motionScopeRef}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingSocialLinks />
    </div>
  );
}
