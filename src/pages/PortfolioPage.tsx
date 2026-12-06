import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Expand, Info, RotateCcw } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import {
  PORTFOLIO_MEDIA,
  PORTFOLIO_TRANSFORMATION_MEDIA,
} from "@/lib/portfolioMedia";
import {
  countPortfolioByCategory,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  TRANSFORMATION_STEPS,
  type PortfolioCategory,
  type PortfolioProjectId,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { IconByName } from "@/components/common/IconByName";
import { Button } from "@/components/common/Button";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import {
  PortfolioLightbox,
  type PortfolioLightboxDetail,
} from "@/components/common/PortfolioLightbox";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

const HERO_PILL_KEYS = ["sampleCount", "maharashtraScale", "beforeAfterReady"] as const;

function parseInitialCategory(param: string | null): PortfolioCategory {
  if (param && (PORTFOLIO_CATEGORIES as readonly string[]).includes(param)) {
    return param as PortfolioCategory;
  }
  return "all";
}

export function PortfolioPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(() =>
    parseInitialCategory(searchParams.get("category")),
  );
  const [selectedProjectId, setSelectedProjectId] =
    useState<PortfolioProjectId | null>(null);

  const handleCategoryChange = (category: PortfolioCategory) => {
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
        PORTFOLIO_CATEGORIES.map((category) => [
          category,
          countPortfolioByCategory(category, PORTFOLIO_PROJECTS),
        ]),
      ) as Record<PortfolioCategory, number>,
    [],
  );

  const visibleProjects = useMemo(
    () =>
      activeCategory === "all"
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return visibleProjects.findIndex((project) => project.id === selectedProjectId);
  }, [selectedProjectId, visibleProjects]);

  const activeLightboxItem: PortfolioLightboxDetail | null = useMemo(() => {
    if (selectedIndex < 0) return null;
    const project = visibleProjects[selectedIndex];
    if (!project) return null;

    const query = new URLSearchParams({ category: project.serviceCategory });
    if (project.relatedTheme) {
      query.set("theme", project.relatedTheme);
    }

    return {
      id: project.id,
      title: t(`portfolioPage.items.${project.id}.title`),
      category: t(`portfolioPage.gallery.filters.${project.category}`),
      venueSetting: t(`portfolioPage.items.${project.id}.venueSetting`),
      location: t(`portfolioPage.items.${project.id}.location`),
      guestScale: t(`portfolioPage.items.${project.id}.guestScale`),
      budgetScope: t(`portfolioPage.items.${project.id}.budgetScope`),
      summary: t(`portfolioPage.items.${project.id}.summary`),
      imageSrc: PORTFOLIO_MEDIA[project.id],
      imageAlt: t(`portfolioPage.items.${project.id}.imageAlt`),
      highlights: project.highlightKeys.map((key) =>
        t(`portfolioPage.items.${project.id}.highlights.${key}`),
      ),
      enquiryTo: `${ROUTES.contact}?${query.toString()}`,
    };
  }, [selectedIndex, visibleProjects, t]);

  const handleCloseLightbox = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handlePrevLightbox = useCallback(() => {
    if (visibleProjects.length <= 1 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + visibleProjects.length) % visibleProjects.length;
    setSelectedProjectId(visibleProjects[prevIdx].id);
  }, [selectedIndex, visibleProjects]);

  const handleNextLightbox = useCallback(() => {
    if (visibleProjects.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % visibleProjects.length;
    setSelectedProjectId(visibleProjects[nextIdx].id);
  }, [selectedIndex, visibleProjects]);

  const totalCount = PORTFOLIO_PROJECTS.length;
  const shownCount = visibleProjects.length;

  return (
    <>
      {/* 1. Page Intro */}
      <section
        className="border-b border-deep-charcoal/8 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(43, 7, 22, 0.86), rgba(43, 7, 22, 0.55)), url(${PORTFOLIO_MEDIA.stoneReception})`,
        }}
      >
        <div data-page-intro className="editorial-container">
          <SectionHeading
            as="h1"
            kicker={t("portfolioPage.hero.kicker")}
            title={t("portfolioPage.hero.title")}
            subtitle={t("portfolioPage.hero.subtitle")}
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
                <span>{t(`portfolioPage.hero.pills.${key}`)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 inline-flex max-w-3xl items-start gap-2.5 rounded-2xl border border-warm-peach bg-pure-white/90 px-4 py-3 text-xs leading-relaxed text-deep-charcoal/80">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
              aria-hidden="true"
            />
            <span>{t("portfolioPage.hero.sampleNotice")}</span>
          </div>
        </div>
      </section>

      {/* 2. Interactive Portfolio Grid & Lightbox */}
      <section
        aria-labelledby="portfolio-gallery-heading"
        data-scroll-reveal
        className="bg-pure-white py-14 md:py-20"
      >
        <div className="editorial-container">
          <SectionHeading
            id="portfolio-gallery-heading"
            kicker={t("portfolioPage.gallery.kicker")}
            title={t("portfolioPage.gallery.title")}
            subtitle={t("portfolioPage.gallery.subtitle")}
            tone="green"
          />

          <div
            className="mt-8 flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label={t("portfolioPage.gallery.filterAriaLabel")}
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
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
                  <span>{t(`portfolioPage.gallery.filters.${category}`)}</span>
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
                  ? t("portfolioPage.gallery.resultsAll", {
                      shown: shownCount,
                      total: totalCount,
                    })
                  : t("portfolioPage.gallery.resultsFiltered", {
                      shown: shownCount,
                      total: totalCount,
                      category: t(`portfolioPage.gallery.filters.${activeCategory}`),
                    })}
              </p>

              {activeCategory !== "all" ? (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("all")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-royal-maroon/25 bg-warm-ivory px-3 py-1 text-xs font-medium text-royal-maroon transition-colors hover:border-royal-maroon hover:bg-royal-maroon/5"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t("portfolioPage.gallery.resetFilter")}</span>
                </button>
              ) : null}
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-deep-charcoal/70">
              <Expand className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{t("portfolioPage.gallery.lightboxHint")}</span>
            </div>
          </div>

          {visibleProjects.length > 0 ? (
            <motion.div
              layout
              className={[
                "mt-8 grid grid-cols-1 gap-6 md:grid-cols-2",
                visibleProjects.length > 2 ? "lg:grid-cols-3" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => {
                  const isFeatured =
                    activeCategory === "all" && Boolean(project.featuredOnAll);
                  const highlights = project.highlightKeys.map((key) =>
                    t(`portfolioPage.items.${project.id}.highlights.${key}`),
                  );

                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className={[
                        "flex",
                        isFeatured ? "md:col-span-2 lg:col-span-2" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <PortfolioCard
                        featured={isFeatured}
                        title={t(`portfolioPage.items.${project.id}.title`)}
                        category={t(`portfolioPage.gallery.filters.${project.category}`)}
                        venueSetting={t(`portfolioPage.items.${project.id}.venueSetting`)}
                        location={t(`portfolioPage.items.${project.id}.location`)}
                        guestScale={t(`portfolioPage.items.${project.id}.guestScale`)}
                        summary={t(`portfolioPage.items.${project.id}.summary`)}
                        imageSrc={PORTFOLIO_MEDIA[project.id]}
                        imageAlt={t(`portfolioPage.items.${project.id}.imageAlt`)}
                        sampleTag={t("common.sampleTag")}
                        highlights={isFeatured ? highlights : undefined}
                        inspectLabel={t("portfolioPage.gallery.inspectCta")}
                        onInspect={() => setSelectedProjectId(project.id)}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-8 rounded-2xl border border-deep-charcoal/10 bg-warm-ivory p-8 text-center">
              <p className="font-heading text-2xl font-semibold text-deep-charcoal">
                {t("portfolioPage.gallery.emptyTitle")}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-deep-charcoal/75">
                {t("portfolioPage.gallery.emptySubtitle")}
              </p>
              <div className="mt-5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleCategoryChange("all")}
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  {t("portfolioPage.gallery.resetFilter")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Before-and-After Venue Transformation */}
      <section
        aria-labelledby="portfolio-transform-heading"
        data-scroll-reveal
        className="bg-warm-ivory py-14 md:py-20"
      >
        <div className="editorial-container">
          <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
            <div>
              <SectionHeading
                id="portfolio-transform-heading"
                kicker={t("portfolioPage.transformation.kicker")}
                title={t("portfolioPage.transformation.title")}
                subtitle={t("portfolioPage.transformation.subtitle")}
                tone="maroon"
              />
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-deep-charcoal/70">
                <p>{t("home.beforeAfter.instruction")}</p>
                <span className="rounded-full bg-pure-white px-3 py-1 font-medium text-royal-maroon shadow-xs">
                  {t("portfolioPage.transformation.sampleTag")}
                </span>
              </div>
            </div>

          <div className="w-full max-w-3xl justify-self-end">
            <BeforeAfterSlider
              beforeSrc={PORTFOLIO_TRANSFORMATION_MEDIA.before}
              beforeAlt={t("home.beforeAfter.beforeAlt")}
              afterSrc={PORTFOLIO_TRANSFORMATION_MEDIA.after}
              afterAlt={t("home.beforeAfter.afterAlt")}
              beforeLabel={t("home.beforeAfter.beforeLabel")}
              afterLabel={t("home.beforeAfter.afterLabel")}
              ariaLabel={t("home.beforeAfter.sliderAriaLabel")}
            />
          </div>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TRANSFORMATION_STEPS.map((step, index) => (
              <motion.li
                key={step.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col rounded-2xl border border-deep-charcoal/10 bg-pure-white p-6 shadow-[var(--shadow-soft)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-warm-peach/45 text-royal-maroon">
                    <IconByName name={step.iconName} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-royal-green px-3 py-1 text-xs font-semibold tracking-wider text-warm-ivory">
                    {step.stepNumber}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-semibold text-deep-charcoal">
                  {t(`portfolioPage.transformation.steps.${step.id}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/75">
                  {t(`portfolioPage.transformation.steps.${step.id}.description`)}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBannerSection />

      <PortfolioLightbox
        item={activeLightboxItem}
        currentIndex={selectedIndex}
        totalCount={visibleProjects.length}
        labels={{
          closeLabel: t("portfolioPage.lightbox.closeLabel"),
          previousLabel: t("portfolioPage.lightbox.previousLabel"),
          nextLabel: t("portfolioPage.lightbox.nextLabel"),
          sampleTag: t("common.sampleTag"),
          sampleNote: t("portfolioPage.lightbox.sampleNote"),
          locationLabel: t("portfolioPage.lightbox.locationLabel"),
          guestLabel: t("portfolioPage.lightbox.guestLabel"),
          venueLabel: t("portfolioPage.lightbox.venueLabel"),
          tierLabel: t("portfolioPage.lightbox.tierLabel"),
          scopeHeading: t("portfolioPage.lightbox.scopeHeading"),
          enquiryCta: t("portfolioPage.lightbox.enquiryCta"),
        }}
        onClose={handleCloseLightbox}
        onPrevious={handlePrevLightbox}
        onNext={handleNextLightbox}
      />
    </>
  );
}
