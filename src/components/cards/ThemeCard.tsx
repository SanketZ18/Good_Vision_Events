import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ROUTES } from "@/lib/routes";

export interface ThemeCardProps {
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  to?: string;
  highlights?: readonly string[];
  highlightsHeading?: string;
  paletteSwatches?: readonly string[];
  paletteLabel?: string;
}

export function ThemeCard({
  title,
  category,
  description,
  imageSrc,
  imageAlt,
  ctaLabel,
  to = ROUTES.themes,
  highlights,
  highlightsHeading,
  paletteSwatches,
  paletteLabel,
}: ThemeCardProps) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-deep-charcoal/10 bg-pure-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-royal-maroon/30 hover:shadow-[var(--shadow-card)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-warm-peach/30">
        <img
          src={imageSrc}
          alt={imageAlt}
          data-image-reveal
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-pure-white px-3 py-1 text-xs font-medium text-royal-maroon shadow-xs">
          {category}
        </span>

        {paletteSwatches && paletteSwatches.length > 0 ? (
          <div
            className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-pure-white px-2 py-1 shadow-xs"
            title={paletteLabel}
            aria-hidden="true"
          >
            {paletteSwatches.map((hex, index) => (
              <span
                key={`${hex}-${index}`}
                className="h-3 w-3 rounded-full border border-deep-charcoal/20"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
        <div>
          <h3 className="font-heading text-2xl font-semibold text-deep-charcoal transition-colors group-hover:text-royal-maroon">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/75">
            {description}
          </p>

          {highlights && highlights.length > 0 ? (
            <div className="mt-4 border-t border-deep-charcoal/8 pt-3.5">
              {highlightsHeading ? (
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-royal-green">
                  {highlightsHeading}
                </p>
              ) : null}
              <ul className="space-y-1.5">
                {highlights.map((item, index) => (
                  <li
                    key={`${index}-${item}`}
                    className="flex items-start gap-2 text-xs leading-relaxed text-deep-charcoal/80"
                  >
                    <Sparkles
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="mt-5 border-t border-deep-charcoal/8 pt-4">
          <Link
            to={to}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-royal-maroon transition-colors hover:text-terracotta"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
