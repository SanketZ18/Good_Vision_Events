import { useTranslation } from "react-i18next";
import { ADVANTAGE_ITEMS } from "@/data/homepage";
import { IconByName } from "@/components/common/IconByName";

export function AdvantagesSection() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="advantages-heading"
      data-scroll-reveal
      className="bg-warm-ivory py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="rounded-2xl bg-royal-green p-7 text-warm-ivory shadow-[var(--shadow-card)] md:p-9 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-peach">
              {t("home.advantages.kicker")}
            </p>
            <h2
              id="advantages-heading"
              className="mt-3 font-heading text-[var(--text-h2)] font-semibold leading-[var(--leading-heading)] text-warm-ivory"
            >
              {t("home.advantages.title")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-warm-ivory/85 md:text-base">
              {t("home.advantages.subtitle")}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-warm-ivory/15 pt-6">
              <div>
                <p className="font-heading text-3xl font-semibold text-warm-peach">
                  {t("home.advantages.statOneValue")}
                </p>
                <p className="mt-1 text-xs text-warm-ivory/80">
                  {t("home.advantages.statOneLabel")}
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl font-semibold text-warm-peach">
                  {t("home.advantages.statTwoValue")}
                </p>
                <p className="mt-1 text-xs text-warm-ivory/80">
                  {t("home.advantages.statTwoLabel")}
                </p>
              </div>
            </div>
          </div>

          <div data-scroll-stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {ADVANTAGE_ITEMS.map((item) => (
              <div
                key={item.id}
                data-stagger-item
                className="rounded-2xl border border-deep-charcoal/10 bg-pure-white p-6 shadow-[var(--shadow-soft)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-warm-peach/45 text-royal-maroon">
                  <IconByName name={item.iconName} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-deep-charcoal">
                  {t(`home.advantages.items.${item.id}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/75">
                  {t(`home.advantages.items.${item.id}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
