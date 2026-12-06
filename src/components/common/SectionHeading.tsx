export interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "maroon" | "green" | "charcoal" | "light";
  onDark?: boolean;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  direction?: "left" | "right";
}

import { AnimatedText } from "@/components/common/AnimatedText";

const TONE_CLASSES: Record<NonNullable<SectionHeadingProps["tone"]>, string> = {
  maroon: "text-royal-maroon",
  green: "text-royal-green",
  charcoal: "text-deep-charcoal",
  light: "text-warm-ivory",
};

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
  tone = "charcoal",
  as: HeadingTag = "h2",
  id,
  className = "",
  direction = align === "center" ? "right" : "left",
  onDark = false,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={[
        isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {kicker ? <p className={onDark ? "editorial-kicker !text-warm-peach" : "editorial-kicker"}>{kicker}</p> : null}

      <HeadingTag
        id={id}
        aria-label={title}
        className={[
          "font-heading font-semibold",
          kicker ? "mt-2.5" : "",
          HeadingTag === "h1"
            ? "text-[var(--text-h1)] leading-[var(--leading-display)]"
            : "text-[var(--text-h2)] leading-[var(--leading-heading)]",
          TONE_CLASSES[tone],
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <AnimatedText text={title} direction={direction} />
      </HeadingTag>

      <div
        className={[
          "mt-3.5 flex items-center gap-2",
          isCentered ? "justify-center" : "justify-start",
        ].join(" ")}
        aria-hidden="true"
      >
        <span className={onDark ? "h-[2px] w-10 rounded-full bg-warm-peach" : "h-[2px] w-10 rounded-full bg-terracotta"} />
        <span className={onDark ? "h-1.5 w-1.5 rounded-full bg-warm-ivory ring-1 ring-warm-peach/70" : "h-1.5 w-1.5 rounded-full bg-warm-peach ring-1 ring-terracotta/50"} />
        <span className={onDark ? "h-[1px] w-6 rounded-full bg-warm-ivory/70" : "h-[1px] w-6 rounded-full bg-warm-peach"} />
      </div>

      {subtitle ? (
        <p className={[
          "mt-4 text-base leading-relaxed md:text-lg",
          onDark ? "text-warm-ivory/90" : "text-deep-charcoal/80",
        ].join(" ")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
