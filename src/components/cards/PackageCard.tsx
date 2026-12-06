import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ActionLink } from "@/components/common/Button";

export interface PackageCardProps {
  name: string;
  audience: string;
  description: string;
  features: readonly string[];
  badge?: string;
  featured?: boolean;
  ctaLabel: string;
  ctaTo: string;
  sampleScopeNote: string;
}

export function PackageCard({
  name,
  audience,
  description,
  features,
  badge,
  featured = false,
  ctaLabel,
  ctaTo,
  sampleScopeNote,
}: PackageCardProps) {
  return (
    <article
      className={[
        "flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 md:p-7",
        featured
          ? "border-2 border-royal-maroon bg-pure-white shadow-[var(--shadow-card)]"
          : "border border-deep-charcoal/12 bg-pure-white shadow-[var(--shadow-soft)] hover:border-royal-maroon/30",
      ].join(" ")}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-royal-green">
            {audience}
          </p>
          {badge ? (
            <span className="rounded-full bg-royal-maroon px-3 py-0.5 text-[11px] font-medium text-warm-ivory">
              {badge}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 font-heading text-3xl font-semibold text-royal-maroon">
          {name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-deep-charcoal/75">
          {description}
        </p>

        <p className="mt-4 inline-block rounded-lg bg-warm-ivory px-3 py-1.5 text-xs font-medium text-deep-charcoal/75">
          {sampleScopeNote}
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-deep-charcoal/10 pt-5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-deep-charcoal/85"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-royal-green"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-2">
        <ActionLink
          to={ctaTo}
          variant={featured ? "primary" : "outline"}
          size="md"
          fullWidth
          rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
        >
          {ctaLabel}
        </ActionLink>
      </div>
    </article>
  );
}
