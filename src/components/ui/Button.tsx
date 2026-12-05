import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary-dark" | "secondary-light" | "text-dark" | "text-light";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[4px] font-medium leading-none whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  // Mörk text på orange: 6,9:1. Vit text på orange används inte (2,7:1).
  primary: "bg-orange text-midnight hover:bg-orange-hover",
  "secondary-dark":
    "border border-line-dark-2 text-snow hover:border-mist hover:bg-white/5 on-dark",
  "secondary-light":
    "border border-line-strong text-ink hover:border-ink hover:bg-ink/[0.03]",
  "text-dark": "text-snow hover:text-orange on-dark px-0!",
  "text-light": "text-ink hover:text-orange-ink px-0!",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.9375rem]",
  md: "h-12 px-5 text-base",
  lg: "h-14 px-6 text-[1.0625rem]",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  arrow?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${className}`}
    >
      <path
        d="M2 8h11M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  arrow = false,
  className = "",
  ...rest
}: Props) {
  const cls = `group ${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
        {href.startsWith("http") ? <span className="sr-only"> (öppnas i nytt fönster)</span> : null}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

export const buttonClasses = (variant: Variant = "primary", size: Size = "md") =>
  `group ${base} ${variants[variant]} ${sizes[size]}`;
