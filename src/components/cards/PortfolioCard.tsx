import { Expand, MapPin, Sparkles, Users } from "lucide-react";
import { motion } from "motion/react";

export interface PortfolioCardProps {
  title: string;
  category: string;
  location: string;
  guestScale: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  sampleTag: string;
  featured?: boolean;
  venueSetting?: string;
  highlights?: readonly string[];
  inspectLabel?: string;
  onInspect?: () => void;
}

export function PortfolioCard({
  title,
  category,
  location,
  guestScale,
  summary,
  imageSrc,
  imageAlt,
  sampleTag,
  featured = false,
  venueSetting,
  highlights,
  inspectLabel,
  onInspect,
}: PortfolioCardProps) {
  const imageNode = (
    <div
      className={[
        "relative overflow-hidden bg-warm-peach/25",
        featured
          ? "aspect-[4/3] lg:aspect-auto lg:min-h-full lg:w-[56%] lg:shrink-0"
          : "aspect-[4/3]",
      ].join(" ")}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        data-image-reveal
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
        <span className="rounded-full bg-royal-green px-3 py-1 text-xs font-medium text-warm-ivory">
          {category}
        </span>
        <span className="rounded-full bg-pure-white px-2.5 py-0.5 text-[11px] font-medium text-deep-charcoal/85">
          {sampleTag}
        </span>
      </div>

      {onInspect && inspectLabel ? (
        <button
          type="button"
          onClick={onInspect}
          className="absolute inset-0 flex cursor-pointer items-end justify-end p-3.5"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-deep-charcoal px-3 py-1.5 text-xs font-medium text-warm-ivory opacity-90 shadow-xs transition-all duration-200 group-hover:bg-royal-maroon group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{inspectLabel}</span>
          </span>
        </button>
      ) : null}
    </div>
  );

  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.995 }}
      className={[
        "group flex w-full overflow-hidden rounded-2xl border border-deep-charcoal/10 bg-pure-white shadow-[var(--shadow-soft)] transition-[border-color,box-shadow] duration-300 hover:border-royal-green/30 hover:shadow-[var(--shadow-card)]",
        featured ? "flex-col lg:flex-row" : "flex-col",
      ].join(" ")}
    >
      {imageNode}

      <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
        <div>
          {venueSetting ? (
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-terracotta">
              {venueSetting}
            </p>
          ) : null}

          <h3
            className={[
              "font-heading font-semibold text-deep-charcoal transition-colors group-hover:text-royal-maroon",
              featured ? "text-2xl md:text-3xl" : "text-2xl",
            ].join(" ")}
          >
            {title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/75">
            {summary}
          </p>

          {highlights && highlights.length > 0 ? (
            <ul className="mt-4 space-y-1.5 border-t border-deep-charcoal/8 pt-3.5">
              {highlights.map((item, idx) => (
                <li
                  key={`${idx}-${item}`}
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
          ) : null}
        </div>

        <div className="mt-5 border-t border-deep-charcoal/8 pt-4">
          <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-deep-charcoal/75">
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <dd>{location}</dd>
            </div>
            <div className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-royal-green" aria-hidden="true" />
              <dd>{guestScale}</dd>
            </div>
          </dl>

        </div>
      </div>
    </motion.article>
  );
}
