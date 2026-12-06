import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { IconByName, type AppIconName } from "@/components/common/IconByName";

export interface ServiceCategoryCardProps {
  code: string;
  iconName: AppIconName;
  title: string;
  summary: string;
  items: readonly string[];
  imageSrc: string;
  imageAlt: string;
  enquiryLabel: string;
  enquiryTo: string;
}

export function ServiceCategoryCard({
  code,
  iconName,
  title,
  summary,
  items,
  imageSrc,
  imageAlt,
  enquiryLabel,
  enquiryTo,
}: ServiceCategoryCardProps) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-deep-charcoal/10 bg-pure-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-royal-maroon/30 hover:shadow-[var(--shadow-card)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-warm-peach/25">
        <img
          src={imageSrc}
          alt={imageAlt}
          data-image-reveal
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute right-3.5 top-3.5 rounded-full bg-pure-white px-3 py-1 text-xs font-semibold tracking-wider text-royal-maroon shadow-xs">
          {code}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-royal-maroon/15 bg-warm-ivory text-royal-maroon transition-colors group-hover:bg-royal-maroon group-hover:text-warm-ivory">
              <IconByName name={iconName} className="h-5 w-5" />
            </span>

            <h3 className="font-heading text-2xl font-semibold text-deep-charcoal md:text-[1.65rem]">
              {title}
            </h3>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-deep-charcoal/75">
            {summary}
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-deep-charcoal/8 pt-4 sm:grid-cols-2">
            {items.map((label) => (
              <li
                key={label}
                className="flex items-start gap-2 text-sm text-deep-charcoal/85"
              >
                <Check
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-royal-green"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-deep-charcoal/8 pt-4">
          <Link
            to={enquiryTo}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-royal-maroon transition-colors hover:text-terracotta"
          >
            <span>{enquiryLabel}</span>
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
