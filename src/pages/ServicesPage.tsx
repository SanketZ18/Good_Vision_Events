import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { ROUTES } from "@/lib/routes";
import { SERVICES_MEDIA } from "@/lib/servicesMedia";
import {
  COMPLETE_SOLUTIONS,
  FAQ_ITEMS,
  PACKAGE_TIERS,
  PLANNING_STEPS,
  SERVICE_CATEGORIES,
  SERVICE_SEGMENTS,
  type ServiceSegment,
} from "@/data/services";
import { SectionHeading } from "@/components/common/SectionHeading";
import { IconByName } from "@/components/common/IconByName";
import { Accordion, type AccordionEntry } from "@/components/common/Accordion";
import { ServiceCategoryCard } from "@/components/cards/ServiceCategoryCard";
import { PackageCard } from "@/components/cards/PackageCard";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export function ServicesPage() {
  const { t } = useTranslation();
  const [activeSegment, setActiveSegment] = useState<ServiceSegment>("all");

  const visibleCategories =
    activeSegment === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.segment === activeSegment);

  const faqEntries: AccordionEntry[] = FAQ_ITEMS.map((item) => ({
    id: item.id,
    question: t(`servicesPage.faqs.items.${item.id}.question`),
    answer: t(`servicesPage.faqs.items.${item.id}.answer`),
  }));

  return (
    <>
      {/* 1. Page Intro */}
      <section
        className="border-b border-deep-charcoal/8 bg-cover bg-center py-12 md:py-20"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(43, 7, 22, 0.86), rgba(43, 7, 22, 0.55)), url(${SERVICES_MEDIA.corporate})`,
        }}
      >
        <div data-page-intro className="editorial-container">
          <SectionHeading
            as="h1"
            kicker={t("servicesPage.hero.kicker")}
            title={t("servicesPage.hero.title")}
            subtitle={t("servicesPage.hero.subtitle")}
            tone="light"
            onDark
          />

          <div
            className="mt-8 flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label={t("servicesPage.categories.filterAriaLabel")}
          >
            {SERVICE_SEGMENTS.map((segment) => {
              const isSelected = activeSegment === segment;
              return (
                <button
                  key={segment}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveSegment(segment)}
                  className={[
                    "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isSelected
                      ? "bg-royal-maroon text-warm-ivory shadow-xs"
                      : "border border-deep-charcoal/15 bg-pure-white text-deep-charcoal hover:border-royal-maroon/40 hover:text-royal-maroon",
                  ].join(" ")}
                >
                  {t(`servicesPage.categories.filters.${segment}`)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Eight Indian Event Categories (A–H) */}
      <section
        aria-labelledby="event-categories-heading"
        data-scroll-reveal
        className="bg-pure-white py-14 md:py-20"
      >
        <div className="editorial-container">
          <SectionHeading
            id="event-categories-heading"
            kicker={t("servicesPage.categories.kicker")}
            title={t("servicesPage.categories.title")}
            subtitle={t("servicesPage.categories.subtitle")}
            tone="charcoal"
          />

          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((category) => {
                const subItems = category.itemKeys.map((key) =>
                  t(`servicesPage.categories.items.${category.id}.list.${key}`),
                );
                return (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex"
                  >
                    <ServiceCategoryCard
                      code={category.code}
                      iconName={category.iconName}
                      title={t(`servicesPage.categories.items.${category.id}.title`)}
                      summary={t(
                        `servicesPage.categories.items.${category.id}.summary`,
                      )}
                      items={subItems}
                      imageSrc={SERVICES_MEDIA[category.imageKey]}
                      imageAlt={t(
                        `servicesPage.categories.items.${category.id}.imageAlt`,
                      )}
                      enquiryLabel={t("servicesPage.categories.cardCta")}
                      enquiryTo={`${ROUTES.contact}?category=${category.id}`}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. Complete Event Solutions */}
      <section
        aria-labelledby="complete-solutions-heading"
        data-scroll-reveal
        className="bg-warm-ivory py-14 md:py-20"
      >
        <div className="editorial-container">
          <SectionHeading
            id="complete-solutions-heading"
            kicker={t("servicesPage.solutions.kicker")}
            title={t("servicesPage.solutions.title")}
            subtitle={t("servicesPage.solutions.subtitle")}
            tone="green"
          />

          <div data-scroll-stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COMPLETE_SOLUTIONS.map((solution) => (
              <div
                key={solution.id}
                data-stagger-item
                className="flex flex-col rounded-2xl border border-deep-charcoal/10 bg-pure-white p-5 shadow-[var(--shadow-soft)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-warm-peach/45 text-royal-maroon">
                  <IconByName name={solution.iconName} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-deep-charcoal">
                  {t(`servicesPage.solutions.items.${solution.id}.title`)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-deep-charcoal/75">
                  {t(`servicesPage.solutions.items.${solution.id}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Essential, Premium & Royal Customizable Packages */}
      <section
        aria-labelledby="packages-heading"
        data-scroll-reveal
        className="bg-pure-white py-14 md:py-20"
      >
        <div className="editorial-container">
          <SectionHeading
            id="packages-heading"
            kicker={t("servicesPage.packages.kicker")}
            title={t("servicesPage.packages.title")}
            subtitle={t("servicesPage.packages.subtitle")}
            tone="maroon"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGE_TIERS.map((tier) => {
              const features = tier.featureKeys.map((key) =>
                t(`servicesPage.packages.items.${tier.id}.features.${key}`),
              );
              return (
                <PackageCard
                  key={tier.id}
                  name={t(`servicesPage.packages.items.${tier.id}.name`)}
                  audience={t(`servicesPage.packages.items.${tier.id}.audience`)}
                  description={t(
                    `servicesPage.packages.items.${tier.id}.description`,
                  )}
                  features={features}
                  badge={
                    tier.featured
                      ? t("servicesPage.packages.popularBadge")
                      : undefined
                  }
                  featured={tier.featured}
                  sampleScopeNote={t("servicesPage.packages.sampleScopeNote")}
                  ctaLabel={t("servicesPage.packages.cardCta")}
                  ctaTo={`${ROUTES.contact}?budget=${tier.id}`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Five-Step Planning Process */}
      <section
        aria-labelledby="planning-process-heading"
        data-scroll-reveal
        className="bg-warm-ivory py-14 md:py-20"
      >
        <div className="editorial-container">
          <SectionHeading
            id="planning-process-heading"
            kicker={t("servicesPage.process.kicker")}
            title={t("servicesPage.process.title")}
            subtitle={t("servicesPage.process.subtitle")}
            tone="green"
          />

          <ol data-scroll-stagger className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-5">
            {PLANNING_STEPS.map((step) => (
              <li
                key={step.id}
                data-stagger-item
                className="relative flex flex-col justify-between rounded-2xl border border-deep-charcoal/10 bg-pure-white p-5 shadow-[var(--shadow-soft)]"
              >
                <div>
                  <span className="inline-flex rounded-full bg-royal-green px-3 py-1 text-xs font-semibold tracking-wider text-warm-ivory">
                    {step.stepNumber}
                  </span>
                  <h3 className="mt-4 font-heading text-2xl font-semibold text-deep-charcoal">
                    {t(`servicesPage.process.items.${step.id}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/75">
                    {t(`servicesPage.process.items.${step.id}.description`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section data-scroll-reveal aria-labelledby="faqs-heading" className="bg-pure-white py-14 md:py-20">
        <div className="editorial-container max-w-4xl">
          <SectionHeading
            id="faqs-heading"
            kicker={t("servicesPage.faqs.kicker")}
            title={t("servicesPage.faqs.title")}
            subtitle={t("servicesPage.faqs.subtitle")}
            align="center"
            tone="maroon"
          />

          <div className="mt-10">
            <Accordion items={faqEntries} defaultOpenId="custom" />
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
