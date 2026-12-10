import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide transition-colors duration-300 ease-[var(--ease-soft)] disabled:cursor-not-allowed disabled:opacity-60 min-h-11";

const variants: Record<Variant, string> = {
  primary: "rounded-full px-6 py-3 bg-night text-ivory hover:bg-night-soft",
  secondary: "rounded-full px-6 py-3 border border-night/25 text-night hover:border-night hover:bg-night hover:text-ivory",
  ghost: "self-start py-2 text-night underline decoration-taupe underline-offset-[6px] hover:decoration-night",
  light: "rounded-full px-6 py-3 bg-ivory text-night hover:bg-white",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", className, children, ...props }: LinkButtonProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
    </Link>
  );
}
