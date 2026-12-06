import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { BRAND_CONFIG } from "@/lib/brand";
import { HERO_HIGHLIGHT_KEYS } from "@/data/homepage";
import { ActionLink } from "@/components/common/Button";
import { AnimatedText } from "@/components/common/AnimatedText";

export interface HeroSectionProps {
  heroImageSrc: string;
}

const HERO_TEXT_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.085, delayChildren: 0.05 } },
};

const HERO_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroSection({ heroImageSrc }: HeroSectionProps) {
  const { t } = useTranslation();

  return (
    <section
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden border-b border-deep-charcoal/8 bg-cover bg-center py-20 md:py-28"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(43, 7, 22, 0.88), rgba(43, 7, 22, 0.58)), url(${heroImageSrc})`,
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-deep-charcoal/10" />

      <div className="editorial-container relative flex w-full justify-center text-center">
        <motion.div
          variants={HERO_TEXT_VARIANTS}
          initial="hidden"
          animate="visible"
          className="flex max-w-5xl flex-col items-center"
        >
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="inline-flex items-center gap-2 rounded-full border border-warm-peach/60 bg-deep-charcoal px-3.5 py-1.5 text-xs font-medium text-warm-peach shadow-xs"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t("home.hero.eyebrow", { region: BRAND_CONFIG.primaryRegion })}
            </span>
          </motion.div>

          <motion.h1
            variants={HERO_ITEM_VARIANTS}
            aria-label={t("home.hero.title")}
            className="mt-6 max-w-4xl font-heading text-[var(--text-hero)] font-semibold leading-[0.98] text-warm-ivory"
          >
            <AnimatedText text={t("home.hero.title")} direction="left" />
          </motion.h1>

          <motion.p
            variants={HERO_ITEM_VARIANTS}
            className="mt-6 max-w-2xl text-base leading-relaxed text-warm-ivory/85 md:text-lg"
          >
            {t("home.hero.subtitle")}
          </motion.p>

          <motion.div variants={HERO_ITEM_VARIANTS} className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <ActionLink
              to={ROUTES.contact}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              {t("home.hero.primaryCta")}
            </ActionLink>

            <ActionLink to={ROUTES.services} variant="outline" size="lg" className="!border-warm-ivory/60 !text-warm-ivory hover:!bg-warm-ivory/10">
              {t("home.hero.secondaryCta")}
            </ActionLink>
          </motion.div>

          <motion.ul
            variants={HERO_ITEM_VARIANTS}
            className="mt-14 grid w-full grid-cols-1 gap-3 border-t border-warm-ivory/25 pt-7 sm:grid-cols-3"
          >
            {HERO_HIGHLIGHT_KEYS.map((key) => (
              <li
                key={key}
                className="flex items-start justify-center gap-2 text-xs font-medium uppercase leading-snug tracking-[0.08em] text-warm-ivory/75 sm:text-sm"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-warm-peach"
                  aria-hidden="true"
                />
                <span>{t(`home.hero.highlights.${key}`)}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
