import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ActionLink } from "@/components/common/Button";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";

export interface BeforeAfterSectionProps {
  beforeSrc: string;
  afterSrc: string;
}

export function BeforeAfterSection({
  beforeSrc,
  afterSrc,
}: BeforeAfterSectionProps) {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="before-after-heading"
      data-scroll-reveal
      className="bg-pure-white py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <div>
          <SectionHeading
            id="before-after-heading"
            kicker={t("home.beforeAfter.kicker")}
            title={t("home.beforeAfter.title")}
            subtitle={t("home.beforeAfter.subtitle")}
            tone="maroon"
          />

          <div className="mt-7 shrink-0">
            <ActionLink
              to={ROUTES.portfolio}
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              {t("home.beforeAfter.viewMoreCta")}
            </ActionLink>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-deep-charcoal/70">
            <p>{t("home.beforeAfter.instruction")}</p>
            <span className="rounded-full bg-warm-ivory px-3 py-1 font-medium text-royal-maroon">
              {t("common.sampleTag")}
            </span>
          </div>
          </div>

        <div className="w-full max-w-3xl justify-self-end">
          <BeforeAfterSlider
            beforeSrc={beforeSrc}
            beforeAlt={t("home.beforeAfter.beforeAlt")}
            afterSrc={afterSrc}
            afterAlt={t("home.beforeAfter.afterAlt")}
            beforeLabel={t("home.beforeAfter.beforeLabel")}
            afterLabel={t("home.beforeAfter.afterLabel")}
            ariaLabel={t("home.beforeAfter.sliderAriaLabel")}
          />
        </div>
        </div>
      </div>
    </section>
  );
}
