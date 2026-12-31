import { useTranslation } from "react-i18next";
import loadingLogo from "@/assets/images/DP_Logo.jpeg";
import { BRAND_CONFIG } from "@/lib/brand";

export function BrandLoader() {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t("common.loading")}
      className="editorial-container flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24"
    >
      <div className="relative grid h-48 w-48 place-items-center sm:h-56 sm:w-56">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-2 border-royal-maroon/12 border-r-terracotta/45 border-t-terracotta motion-reduce:animate-none"
          style={{ animationDuration: "1.35s" }}
        />
        <span className="relative grid h-[calc(100%-1.125rem)] w-[calc(100%-1.125rem)] place-items-center overflow-hidden rounded-full bg-pure-white shadow-[0_22px_54px_-18px_rgba(43,7,22,0.24)] ring-1 ring-terracotta/30">
          <img
            src={loadingLogo}
            alt={BRAND_CONFIG.companyName}
            width={1024}
            height={1024}
            className="h-full w-full object-cover"
          />
        </span>
      </div>

      <p className="font-body text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-royal-maroon/75">
        {t("common.loading")}
      </p>
    </div>
  );
}
