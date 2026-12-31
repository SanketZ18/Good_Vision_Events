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
      ? "h-24 sm:h-28 aspect-[1157/538] rounded-xl shadow-[0_14px_32px_rgba(0,0,0,0.3)]"
      : variant === "drawer"
        ? "h-12 aspect-[1157/538] rounded-sm shadow-[0_6px_18px_rgba(20,3,10,0.22)]"
        : "h-12 sm:h-14 aspect-[1157/538] rounded-sm shadow-[0_6px_18px_rgba(20,3,10,0.22)]";

  const frameToneClasses =
    tone === "light"
      ? "border-terracotta/55 group-hover:border-terracotta"
      : "border-royal-maroon/15 group-hover:border-royal-maroon/35";

  const linkRadiusClass = variant === "footer" ? "rounded-xl" : "rounded-sm";

  return (
    <Link
      to={ROUTES.home}
      onClick={onNavigate}
      aria-label={`${BRAND_CONFIG.companyName} home`}
      className={`group inline-flex shrink-0 items-center ${linkRadiusClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta`}
    >
      <span
        className={[
          "inline-flex items-center justify-center overflow-hidden border bg-pure-white transition-all duration-300 group-hover:-translate-y-0.5",
          frameSizeClasses,
          frameToneClasses,
        ].join(" ")}
      >
        <img
          src={brandLogo}
          alt={BRAND_CONFIG.companyName}
          width={1157}
          height={538}
          className="block h-full w-full object-cover"
        />
      </span>
    </Link>
  );
}
