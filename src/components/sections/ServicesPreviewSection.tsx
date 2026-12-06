import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { SERVICE_PREVIEW_ITEMS } from "@/data/homepage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ActionLink } from "@/components/common/Button";
import { IconByName } from "@/components/common/IconByName";

export function ServicesPreviewSection() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="services-preview-heading"
      data-scroll-reveal
      className="bg-pure-white py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="services-preview-heading"
            kicker={t("home.services.kicker")}
            title={t("home.services.title")}
            subtitle={t("home.services.subtitle")}
            tone="maroon"
          />

          <div className="shrink-0">
            <ActionLink
              to={ROUTES.services}
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              {t("home.services.viewAllCta")}
            </ActionLink>
          </div>
        </div>

        <div data-scroll-stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PREVIEW_ITEMS.map((item) => (
            <article
              key={item.id}
              data-stagger-item
              className="group flex flex-col justify-between rounded-2xl border border-deep-charcoal/10 bg-warm-ivory/65 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-royal-maroon/30 hover:bg-pure-white hover:shadow-[var(--shadow-soft)]"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-royal-maroon/15 bg-pure-white text-royal-maroon transition-colors group-hover:bg-royal-maroon group-hover:text-warm-ivory">
                  <IconByName name={item.iconName} className="h-5 w-5" />
                </span>

                <h3 className="mt-4 font-heading text-2xl font-semibold text-deep-charcoal">
                  {t(`home.services.items.${item.id}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/75">
                  {t(`home.services.items.${item.id}.description`)}
                </p>
              </div>

              <p className="mt-4 border-t border-deep-charcoal/8 pt-3 text-xs font-medium text-royal-green">
                {t(`home.services.items.${item.id}.meta`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
