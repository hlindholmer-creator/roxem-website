import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { IconArrowRight } from "./icons";

/**
 * Knappsystem. En typografi (.type-button), en radie, en kantbredd.
 *
 * Storlekar
 *  - standard: 48 px – kommersiella huvudhandlingar, hero, kontakt, konvertering
 *  - compact:  40 px på skrivbord, 44 px under 1024 px – navigation och sekundära UI-handlingar
 *
 * Varianter
 *  - primary:          orange, mörk text (6,6:1)
 *  - secondary-light:  kant field (3,4:1 mot paper) på ljus yta
 *  - secondary-dark:   kant mist-2 (6,1:1 mot midnight, 5,1:1 mot navy) på mörk yta
 *  - tertiary-light / tertiary-dark: textknapp med understrykning, ingen kant
 */
export type ButtonVariant =
  | "primary"
  | "secondary-light"
  | "secondary-dark"
  | "tertiary-light"
  | "tertiary-dark";
export type ButtonSize = "standard" | "compact";

const base =
  "group type-button inline-flex max-w-full items-center justify-center gap-2 rounded-[4px] border text-center transition-[background-color,border-color,color,text-decoration-color,transform] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-orange bg-orange text-midnight hover:border-orange-hover hover:bg-orange-hover",
  "secondary-light": "border-field text-ink hover:border-ink hover:bg-ink/[0.04]",
  "secondary-dark": "border-mist-2 text-snow hover:border-snow hover:bg-white/[0.06]",
  "tertiary-light":
    "border-transparent px-0! text-ink underline decoration-field underline-offset-[6px] hover:text-orange-ink hover:decoration-orange-ink",
  "tertiary-dark":
    "border-transparent px-0! text-snow underline decoration-mist-2 underline-offset-[6px] hover:text-orange hover:decoration-orange",
};

const sizes: Record<ButtonSize, string> = {
  // min-höjd i stället för fast höjd: på mycket smala skärmar får texten radbryta
  // i stället för att knappen spränger sin behållare. En rad = exakt 48 / 44 / 40 px.
  standard: "min-h-12 px-6 py-2",
  compact: "min-h-11 px-4 py-1.5 lg:min-h-10",
};

export function buttonClasses({
  variant = "primary",
  size = "standard",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

/** Pil efter knapptext. Gränssnittsstorlek, följer textfärgen. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <IconArrowRight
      size="interface"
      className={`transition-transform duration-200 group-hover:translate-x-0.5 ${className}`}
    />
  );
}

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
};

type LinkProps = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "standard",
  external = false,
  arrow = false,
  className = "",
  ...rest
}: LinkProps) {
  const cls = buttonClasses({ variant, size, className });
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

type ButtonProps = CommonProps & Omit<ComponentProps<"button">, "children" | "className">;

export function Button({
  children,
  variant = "primary",
  size = "standard",
  arrow = false,
  className = "",
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
      {arrow ? <Arrow /> : null}
    </button>
  );
}
