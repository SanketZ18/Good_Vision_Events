import { Link } from "react-router-dom";
import { House } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import { ROUTES } from "@/lib/routes";

export interface BrandMarkProps {
  onNavigate?: () => void;
  tone?: "default" | "light";
}

export function BrandMark({ onNavigate, tone = "default" }: BrandMarkProps) {
  const isGoodVision = BRAND_CONFIG.companyName.toLowerCase().includes("good vision");
  const displayName = isGoodVision ? "Good Vision" : BRAND_CONFIG.companyName;
  const descriptor = isGoodVision ? "EVENTS MANAGEMENT" : "EVENTS";

  return (
    <Link
      to={ROUTES.home}
      onClick={onNavigate}
      aria-label={`${displayName} home`}
      className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
    >
      <span className={[
        "inline-flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5",
        tone === "light" ? "text-terracotta" : "text-royal-maroon",
      ].join(" ")}>
        <House className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
      </span>

      <span className="flex flex-col">
        <span className={[
          "font-heading text-[1.45rem] font-medium leading-none tracking-tight sm:text-[1.65rem]",
          tone === "light" ? "text-warm-ivory" : "text-royal-maroon",
        ].join(" ")}>
          {displayName}
          <span className="mt-1 block font-body text-[0.55rem] font-semibold tracking-[0.32em] text-terracotta">
            {descriptor}
          </span>
        </span>
      </span>
    </Link>
  );
}
