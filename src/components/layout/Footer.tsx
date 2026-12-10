import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin, Mail, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, ROUTES } from "@/lib/routes";
import { BRAND_CONFIG, getWhatsAppUrl } from "@/lib/brand";
import { BrandMark } from "@/components/common/BrandMark";
import { ActionLink } from "@/components/common/Button";
import { InstagramIcon } from "@/components/common/InstagramIcon";
import footerBackground from "@/assets/images/55.jpg";

export function Footer() {
  const { t } = useTranslation();

  const specialtyLinks = [
    { key: "weddings", to: ROUTES.services },
    { key: "ceremonies", to: ROUTES.services },
    { key: "themes", to: ROUTES.themes },
    { key: "corporate", to: ROUTES.services },
  ] as const;

  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer
      className="relative overflow-hidden border-t-2 border-warm-peach/30 bg-royal-green bg-cover bg-center text-warm-ivory"
      style={{ backgroundImage: `url(${footerBackground})` }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
      <div className="editorial-container relative z-10 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <BrandMark tone="light" variant="footer" />
            <p className="max-w-sm text-sm leading-relaxed text-warm-ivory/80">
              {t("footer.tagline")}
            </p>
            <div className="space-y-1 pt-2 text-xs text-warm-ivory/70">
              <p>
                {t("footer.servingAcross", { region: BRAND_CONFIG.primaryRegion })}{" "}
                <span className="font-medium text-warm-peach">
                  {BRAND_CONFIG.serviceCities.join(" \u2022 ")}
                </span>
              </p>
              <p>
                {t("footer.rights", {
                  year: new Date().getFullYear(),
                  company: BRAND_CONFIG.companyName,
                })}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-heading text-xl font-semibold text-warm-peach">
              {t("footer.navigationHeading")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center text-warm-ivory/80 transition-colors hover:text-warm-peach"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-xl font-semibold text-warm-peach">
              {t("footer.specialtiesHeading")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {specialtyLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center text-warm-ivory/80 transition-colors hover:text-warm-peach"
                  >
                    {t(`footer.specialtyLinks.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-heading text-xl font-semibold text-warm-peach">
              {t("footer.connectHeading")}
            </h2>

            <ul className="space-y-2.5 text-sm text-warm-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-warm-peach" aria-hidden="true" />
                <span>
                  {BRAND_CONFIG.companyAddress || t("footer.contactNotConfigured")}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-warm-peach" aria-hidden="true" />
                <span>{BRAND_CONFIG.companyPhone || t("footer.contactNotConfigured")}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-warm-peach" aria-hidden="true" />
                <span className="break-all">
                  {BRAND_CONFIG.companyEmail || t("footer.contactNotConfigured")}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-warm-peach" aria-hidden="true" />
                {BRAND_CONFIG.instagramUrl ? (
                  <a
                    href={BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all transition-colors hover:text-warm-peach"
                  >
                    {t("footer.instagramLabel")}
                  </a>
                ) : (
                  <span>{t("footer.contactNotConfigured")}</span>
                )}
              </li>
            </ul>

            <div className="pt-1">
              {whatsappUrl ? (
                <ActionLink
                  external
                  to={whatsappUrl}
                  variant="primary"
                  size="sm"
                  leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  rightIcon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  className="!bg-warm-peach !text-royal-green !border-warm-peach hover:!bg-warm-ivory"
                >
                  {t("footer.whatsappCta")}
                </ActionLink>
              ) : (
                <ActionLink
                  to={ROUTES.contact}
                  variant="outline"
                  size="sm"
                  leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  className="!border-warm-ivory/50 !text-warm-ivory hover:!bg-warm-ivory/10"
                >
                  {t("footer.whatsappUnconfigured")}
                </ActionLink>
              )}
            </div>
          </div>
        </div>

        <div className="hidden">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              {t("footer.servingAcross", { region: BRAND_CONFIG.primaryRegion })}{" "}
              <span className="font-medium text-warm-peach">
                {BRAND_CONFIG.serviceCities.join(" • ")}
              </span>
            </p>
            <p>
              {t("footer.rights", {
                year: new Date().getFullYear(),
                company: BRAND_CONFIG.companyName,
              })}
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
