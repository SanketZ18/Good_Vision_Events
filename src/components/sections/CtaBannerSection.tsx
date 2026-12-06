import { useTranslation } from "react-i18next";
import { ArrowRight, CalendarHeart } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { BRAND_CONFIG } from "@/lib/brand";
import { ActionLink } from "@/components/common/Button";

export function CtaBannerSection() {
  const { t } = useTranslation();

  return (
    <section data-scroll-reveal aria-labelledby="home-cta-heading" className="bg-pure-white py-14 md:py-20">
      <div className="editorial-container">
        <div className="relative overflow-hidden rounded-3xl bg-royal-maroon px-6 py-10 text-warm-ivory shadow-[var(--shadow-card)] md:px-12 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-warm-peach/25"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-warm-peach">
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t("home.cta.kicker", { region: BRAND_CONFIG.primaryRegion })}
                </span>
              </p>

              <h2
                id="home-cta-heading"
                className="mt-3 font-heading text-[var(--text-h2)] font-semibold leading-[var(--leading-heading)] text-warm-ivory"
              >
                {t("home.cta.title")}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-warm-ivory/85 md:text-base">
                {t("home.cta.subtitle")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <ActionLink
                to={ROUTES.contact}
                variant="ghost"
                size="lg"
                className="!border-warm-ivory !bg-warm-ivory !text-royal-maroon hover:!bg-warm-peach"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {t("home.cta.primaryCta")}
              </ActionLink>

              <ActionLink
                to={ROUTES.services}
                variant="ghost"
                size="lg"
                className="!border-warm-ivory/35 !text-warm-ivory hover:!bg-pure-white/10"
              >
                {t("home.cta.secondaryCta")}
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
