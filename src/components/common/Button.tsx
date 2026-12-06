import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-terracotta text-deep-charcoal hover:bg-warm-peach border border-terracotta shadow-[var(--shadow-soft)]",
  secondary:
    "bg-royal-green text-warm-ivory hover:bg-deep-charcoal border border-royal-green shadow-[var(--shadow-soft)]",
  outline:
    "bg-transparent text-royal-maroon border border-royal-maroon/40 hover:border-royal-maroon hover:bg-royal-maroon/5",
  ghost:
    "bg-transparent text-deep-charcoal border border-transparent hover:bg-warm-peach/35 hover:text-royal-maroon",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

export function getButtonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
}: BaseStyleOptions): string {
  return [
    "inline-flex items-center justify-center rounded-full font-medium tracking-wide",
    "transition-all duration-200 active:scale-[0.98] cursor-pointer",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100",
    "whitespace-nowrap select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    BaseStyleOptions {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  leftIcon,
  rightIcon,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, fullWidth, className })}
      {...rest}
    >
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </button>
  );
}

type InternalLinkProps = LinkProps &
  BaseStyleOptions & {
    external?: false;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
  };

type ExternalLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  BaseStyleOptions & {
    external: true;
    to: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
  };

export type ActionLinkProps = InternalLinkProps | ExternalLinkProps;

export function ActionLink(props: ActionLinkProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    className = "",
    leftIcon,
    rightIcon,
    children,
  } = props;

  const classes = getButtonClasses({ variant, size, fullWidth, className });

  if (props.external) {
    const {
      external: _external,
      to,
      variant: _v,
      size: _s,
      fullWidth: _fw,
      className: _cn,
      leftIcon: _li,
      rightIcon: _ri,
      children: _ch,
      ...anchorProps
    } = props;
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...anchorProps}
      >
        {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
        <span>{children}</span>
        {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
      </a>
    );
  }

  const {
    external: _external,
    variant: _v,
    size: _s,
    fullWidth: _fw,
    className: _cn,
    leftIcon: _li,
    rightIcon: _ri,
    children: _ch,
    ...linkProps
  } = props;

  return (
    <Link className={classes} {...linkProps}>
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </Link>
  );
}
