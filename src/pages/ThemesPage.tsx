import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Palette, RotateCcw } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { THEMES_MEDIA } from "@/lib/themesMedia";
import {
  countThemesByCategory,
  THEME_CATEGORIES,
  THEME_CRAFT_PILLARS,
  THEME_GALLERY_ITEMS,
  type ThemeCategory,
} from "@/data/themes";
import { SectionHeading } from "@/components/common/SectionHeading";
import { IconByName } from "@/components/common/IconByName";
import { Button } from "@/components/common/Button";
import { ThemeCard } from "@/components/cards/ThemeCard";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

const HERO_PILL_KEYS = ["curatedCount", "customPalettes", "tieredScope"] as const;

function parseInitialCategory(param: string | null): ThemeCategory {
  if (param && (THEME_CATEGORIES as readonly string[]).includes(param)) {
    return param as ThemeCategory;
  }
  return "all";
}

export function ThemesPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<ThemeCategory>(() =>
    parseInitialCategory(searchParams.get("category")),
  );

  const handleCategoryChange = (category: ThemeCategory) => {
    setActiveCategory(category);
    const nextParams = new URLSearchParams(searchParams);
    if (category === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const categoryCounts = useMemo(
    () =>
      Object.fromEntries(
        THEME_CATEGORIES.map((category) => [
          category,
          countThemesByCategory(category, THEME_GALLERY_ITEMS),
        ]),
      ) as Record<ThemeCategory, number>,
    [],
  );

  const visibleThemes = useMemo(
    () =>
      activeCategory === "all"
        ? THEME_GALLERY_ITEMS
        : THEME_GALLERY_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const totalCount = THEME_GALLERY_ITEMS.length;
  const shownCount = visibleThemes.length;

  return (
    <>
      {/* 1. Page Intro */}
      <section
        className="border-b border-deep-charcoal/8 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(43, 7, 22, 0.86), rgba(43, 7, 22, 0.55)), url(${THEMES_MEDIA.maharashtrian})`,
        }}
      >
        <div data-page-intro className="editorial-container">
          <SectionHeading
            as="h1"
            kicker={t("themesPage.hero.kicker")}
            title={t("themesPage.hero.title")}
            subtitle={t("themesPage.hero.subtitle")}
            tone="light"
            onDark
          />

          <ul className="mt-7 flex flex-wrap items-center gap-3">
            {HERO_PILL_KEYS.map((key) => (
              <li
                key={key}
                className="inline-flex items-center gap-2 rounded-full border border-deep-charcoal/12 bg-pure-white px-4 py-2 text-xs font-medium text-deep-charcoal/85 shadow-xs sm:text-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-royal-green"
                  aria-hidden="true"
                />
                <span>{t(`themesPage.hero.pills.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Interactive Theme Gallery & Category Filters */}
      <section
        aria-labelledby="themes-gallery-heading"
        data-scroll-reveal
        className="bg-pure-white py-14 md:py-20"
      >
        <div className="editorial-container">
          <SectionHeading
            id="themes-gallery-heading"
            kicker={t("themesPage.gallery.kicker")}
            title={t("themesPage.gallery.title")}
            subtitle={t("themesPage.gallery.subtitle")}
            tone="charcoal"
          />

          <div
            className="mt-8 flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label={t("themesPage.gallery.filterAriaLabel")}
          >
            {THEME_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count = categoryCounts[category];

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={[
                    "inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                    isSelected
                      ? "bg-royal-maroon text-warm-ivory shadow-xs"
                      : "border border-deep-charcoal/15 bg-warm-ivory/60 text-deep-charcoal hover:border-royal-maroon/40 hover:bg-pure-white hover:text-royal-maroon",
                  ].join(" ")}
                >
                  <span>{t(`themesPage.gallery.filters.${category}`)}</span>
                  <span
                    className={[
                      "inline-flex min-w-[1.5rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums transition-colors",
                      isSelected
                        ? "bg-pure-white/20 text-warm-ivory"
                        : "bg-warm-peach/55 text-royal-maroon",
                    ].join(" ")}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 border-y border-deep-charcoal/8 py-3.5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3" aria-live="polite">
              <p className="text-sm font-medium text-deep-charcoal/85">
                {activeCategory === "all"
                  ? t("themesPage.gallery.resultsAll", {
                      shown: shownCount,
                      total: totalCount,
                    })
                  : t("themesPage.gallery.resultsFiltered", {
                      shown: shownCount,
                      total: totalCount,
                      category: t(`themesPage.gallery.filters.${activeCategory}`),
                    })}
              </p>

              {activeCategory !== "all" ? (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("all")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-royal-maroon/25 bg-warm-ivory px-3 py-1 text-xs font-medium text-royal-maroon transition-colors hover:border-royal-maroon hover:bg-royal-maroon/5"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t("themesPage.gallery.resetFilter")}</span>
                </button>
              ) : null}
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-deep-charcoal/70">
              <Palette className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{t("themesPage.gallery.paletteLegend")}</span>
            </div>
          </div>

          {visibleThemes.length > 0 ? (
            <motion.div
              layout
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleThemes.map((theme) => {
                  const highlights = theme.highlightKeys.map((key) =>
                    t(`themesPage.items.${theme.id}.highlights.${key}`),
                  );

                  return (
                    <motion.div
                      key={theme.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="flex"
                    >
                      <ThemeCard
                        title={t(`themesPage.items.${theme.id}.title`)}
                        category={t(`themesPage.gallery.filters.${theme.category}`)}
                        description={t(`themesPage.items.${theme.id}.description`)}
                        imageSrc={THEMES_MEDIA[theme.id]}
                        imageAlt={t(`themesPage.items.${theme.id}.imageAlt`)}
                        highlights={highlights}
                        highlightsHeading={t("themesPage.gallery.highlightsHeading")}
                        paletteSwatches={theme.paletteSwatches}
                        paletteLabel={t("themesPage.gallery.swatchTooltip")}
                        ctaLabel={t("themesPage.gallery.cardCta")}
                        to={`${ROUTES.contact}?theme=${theme.id}&category=${theme.serviceCategory}`}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-8 rounded-2xl border border-deep-charcoal/10 bg-warm-ivory p-8 text-center">
              <p className="font-heading text-2xl font-semibold text-deep-charcoal">
                {t("themesPage.gallery.emptyTitle")}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-deep-charcoal/75">
                {t("themesPage.gallery.emptySubtitle")}
              </p>
              <div className="mt-5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleCategoryChange("all")}
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  {t("themesPage.gallery.resetFilter")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Custom Theme Adaptation & Craftsmanship */}
      <section
        aria-labelledby="themes-craft-heading"
        data-scroll-reveal
        className="bg-warm-ivory py-14 md:py-20"
      >
        <div className="editorial-container">
          <SectionHeading
            id="themes-craft-heading"
            kicker={t("themesPage.craft.kicker")}
            title={t("themesPage.craft.title")}
            subtitle={t("themesPage.craft.subtitle")}
            tone="green"
          />

          <div data-scroll-stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {THEME_CRAFT_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.id}
                data-stagger-item
                className="flex flex-col rounded-2xl border border-deep-charcoal/10 bg-pure-white p-6 shadow-[var(--shadow-soft)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-warm-peach/45 text-royal-maroon">
                  <IconByName name={pillar.iconName} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-deep-charcoal">
                  {t(`themesPage.craft.items.${pillar.id}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/75">
                  {t(`themesPage.craft.items.${pillar.id}.description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
