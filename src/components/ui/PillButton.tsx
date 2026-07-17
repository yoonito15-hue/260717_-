import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

type PillButtonVariant = "primary" | "secondary" | "on-dark" | "outline-on-dark";

interface PillButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: PillButtonVariant;
  href: string;
}

const variantClasses: Record<PillButtonVariant, string> = {
  primary:
    "bg-primary text-ink shadow-l1 hover:bg-primary-press hover:shadow-l2 hover:-translate-y-0.5 active:translate-y-0 active:shadow-l1",
  secondary:
    "bg-canvas text-primary-deep border border-primary hover:bg-primary-subdued/40 hover:-translate-y-0.5 hover:shadow-l1 active:translate-y-0",
  "on-dark":
    "bg-brand-dark text-on-primary shadow-l1 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0",
  "outline-on-dark":
    "bg-transparent text-on-primary border border-on-primary/40 hover:bg-on-primary/10 hover:-translate-y-0.5 active:translate-y-0",
};

export default function PillButton({
  variant = "primary",
  className = "",
  children,
  href,
  ...props
}: PillButtonProps) {
  return (
    <Link
      href={href}
      className={`text-button-md inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 transition-all duration-200 ease-out ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
