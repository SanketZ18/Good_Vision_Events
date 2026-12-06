import { motion } from "motion/react";
import {
  BarChart3,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ABOUT_VALUES } from "@/data/about";
import aboutImage from "@/assets/images/theme-maharashtrian.jpg";
import storyImage from "@/assets/images/theme-sangeet.jpg";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedText } from "@/components/common/AnimatedText";
import { IconByName } from "@/components/common/IconByName";
import { ActionLink } from "@/components/common/Button";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { ROUTES } from "@/lib/routes";

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <>
      <section
        className="border-b border-deep-charcoal/8 bg-cover bg-center py-12 md:py-20"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(43, 7, 22, 0.86), rgba(43, 7, 22, 0.56)), url(${aboutImage})`,
        }}
      >
        <div data-page-intro className="editorial-container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="editorial-kicker !text-warm-peach">{t("aboutPage.hero.kicker")}</p>
            <h1
              aria-label={t("aboutPage.hero.title")}
              className="mt-3 max-w-3xl font-heading text-[var(--text-h1)] font-semibold leading-[var(--leading-display)] text-warm-ivory"
            >
              <AnimatedText text={t("aboutPage.hero.title")} direction="left" />
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-warm-ivory/90 md:text-lg">
              {t("aboutPage.hero.subtitle")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink to={ROUTES.contact} variant="primary" size="md">
                {t("aboutPage.hero.cta")}
              </ActionLink>
              <span className="inline-flex items-center rounded-full border border-deep-charcoal/12 bg-pure-white px-4 py-2 text-xs font-medium text-deep-charcoal/70">
                {t("aboutPage.hero.sampleNote")}
              </span>
            </div>
          </div>

          <motion.figure
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[1.5rem] border border-royal-maroon/15 bg-pure-white p-2 shadow-[var(--shadow-card)]"
          >
            <img
              src={aboutImage}
              alt={t("aboutPage.hero.imageAlt")}
              className="aspect-[4/3] w-full rounded-[1.1rem] object-cover"
            />
            <figcaption className="absolute inset-x-5 bottom-5 rounded-xl bg-deep-charcoal px-4 py-3 text-xs leading-relaxed text-warm-ivory">
              {t("aboutPage.hero.imageCaption")}
            </figcaption>
          </motion.figure>
        </div>
      </section>

      <section data-scroll-reveal className="bg-pure-white py-14 md:py-20">
        <div className="editorial-container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <img
              src={storyImage}
              alt={t("aboutPage.story.imageAlt")}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-soft)]"
            />
            <span className="absolute -bottom-4 -right-2 rounded-xl border border-warm-peach bg-warm-ivory px-4 py-3 text-xs font-medium text-royal-maroon shadow-xs sm:right-5">
              {t("aboutPage.story.imageTag")}
            </span>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              kicker={t("aboutPage.story.kicker")}
              title={t("aboutPage.story.title")}
              subtitle={t("aboutPage.story.subtitle")}
              tone="maroon"
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-deep-charcoal/78 md:text-base">
              <p>{t("aboutPage.story.paragraphOne")}</p>
              <p>{t("aboutPage.story.paragraphTwo")}</p>
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-warm-peach bg-warm-ivory/75 p-4 text-xs leading-relaxed text-deep-charcoal/75">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal-green" aria-hidden="true" />
              <span>{t("aboutPage.story.verificationNote")}</span>
            </div>
          </div>
        </div>
      </section>

      <section data-scroll-reveal className="bg-warm-ivory py-14 md:py-20">
        <div className="editorial-container">
          <SectionHeading
            kicker={t("aboutPage.direction.kicker")}
            title={t("aboutPage.direction.title")}
            subtitle={t("aboutPage.direction.subtitle")}
            tone="green"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {(["mission", "vision"] as const).map((item, index) => (
              <motion.article
                key={item}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-2xl border border-deep-charcoal/10 bg-pure-white p-6 shadow-[var(--shadow-soft)] md:p-8"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-warm-peach/45 text-royal-maroon">
                  {item === "mission" ? (
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <h2 className="mt-5 font-heading text-3xl font-semibold text-royal-maroon">
                  {t(`aboutPage.direction.${item}.title`)}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-deep-charcoal/75 md:text-base">
                  {t(`aboutPage.direction.${item}.description`)}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section data-scroll-reveal className="bg-pure-white py-14 md:py-20">
        <div className="editorial-container">
          <SectionHeading
            kicker={t("aboutPage.values.kicker")}
            title={t("aboutPage.values.title")}
            subtitle={t("aboutPage.values.subtitle")}
            tone="maroon"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map((value, index) => (
              <motion.article
                key={value.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="rounded-2xl border border-deep-charcoal/10 bg-warm-ivory/65 p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pure-white text-royal-green shadow-xs">
                  <IconByName name={value.iconName} className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-heading text-2xl font-semibold text-deep-charcoal">
                  {t(`aboutPage.values.items.${value.id}.title`)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/72">
                  {t(`aboutPage.values.items.${value.id}.description`)}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section data-scroll-reveal className="bg-royal-green py-14 text-warm-ivory md:py-20">
        <div className="editorial-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="editorial-kicker !text-warm-peach">{t("aboutPage.verification.kicker")}</p>
            <h2 className="mt-3 font-heading text-[var(--text-h2)] font-semibold leading-tight text-warm-ivory">
              {t("aboutPage.verification.title")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-warm-ivory/78 md:text-base">
              {t("aboutPage.verification.subtitle")}
            </p>
          </div>
          <div className="rounded-2xl border border-warm-ivory/20 bg-warm-ivory/10 p-6 md:p-7">
            <div className="flex items-start gap-3">
              <BarChart3 className="mt-0.5 h-5 w-5 shrink-0 text-warm-peach" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-2xl font-semibold text-warm-ivory">
                  {t("aboutPage.verification.cardTitle")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-ivory/75">
                  {t("aboutPage.verification.cardDescription")}
                </p>
                <div className="mt-5 flex items-center gap-2 border-t border-warm-ivory/15 pt-4 text-xs font-medium text-warm-peach">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t("aboutPage.verification.status")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
