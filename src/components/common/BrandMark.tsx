import { Link } from "react-router-dom";
import brandLogo from "@/assets/images/logo.jpeg";
import { BRAND_CONFIG } from "@/lib/brand";
import { ROUTES } from "@/lib/routes";

export interface BrandMarkProps {
  onNavigate?: () => void;
  tone?: "default" | "light";
  variant?: "navbar" | "footer" | "drawer";
}

export function BrandMark({
  onNavigate,
  tone = "default",
  variant = "navbar",
}: BrandMarkProps) {
  const frameSizeClasses =
    variant === "footer"
      ? "rounded-2xl px-4 py-2.5 shadow-[0_14px_32px_rgba(0,0,0,0.3)]"
      : "rounded-xl px-2.5 py-1 shadow-[0_6px_18px_rgba(20,3,10,0.22)]";

  const frameToneClasses =
    tone === "light"
      ? "border-terracotta/55 group-hover:border-terracotta"
      : "border-royal-maroon/15 group-hover:border-royal-maroon/35";

  const imageSizeClasses =
    variant === "footer"
      ? "h-20 sm:h-24"
      : variant === "drawer"
        ? "h-11"
        : "h-10 sm:h-12";

  return (
    <Link
      to={ROUTES.home}
      onClick={onNavigate}
      aria-label={`${BRAND_CONFIG.companyName} home`}
      className="group inline-flex shrink-0 items-center rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
    >
      <span
        className={[
          "inline-flex items-center justify-center border bg-pure-white transition-all duration-300 group-hover:-translate-y-0.5",
          frameSizeClasses,
          frameToneClasses,
        ].join(" ")}
      >
        <img
          src={brandLogo}
          alt={BRAND_CONFIG.companyName}
          width={1363}
          height={749}
          className={`${imageSizeClasses} w-auto object-contain`}
        />
      </span>
    </Link>
  );
}
