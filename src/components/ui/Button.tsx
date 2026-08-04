import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "icon";

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  (
    | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">)
    | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  );

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ink text-paper border border-ink hover:bg-transparent hover:text-ink px-8 py-3 tracking-[0.08em] uppercase text-xs",
  secondary:
    "bg-transparent text-ink border border-ink/70 hover:border-gold hover:text-gold px-8 py-3 tracking-[0.08em] uppercase text-xs",
  ghost:
    "bg-transparent text-ink/80 hover:text-gold underline underline-offset-4 decoration-gold-soft px-1 py-1 text-sm",
  icon: "inline-flex items-center justify-center rounded-full border border-ink/20 hover:border-gold hover:text-gold p-3",
};

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center transition-colors duration-300 ease-[var(--ease-cinematic)]",
    variantClasses[variant],
    className
  );

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props as { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
