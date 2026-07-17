import type { HTMLAttributes } from "react";

type CardVariant = "feature" | "cream" | "dark";
type CardRadius = "xl" | "2xl";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  radius?: CardRadius;
}

const variantClasses: Record<CardVariant, string> = {
  feature:
    "bg-canvas text-ink border border-hairline shadow-l1 transition-shadow duration-300 hover:shadow-l2",
  cream:
    "bg-canvas-cream text-ink border border-primary-subdued/60 shadow-l1 transition-shadow duration-300 hover:shadow-l2",
  dark: "bg-brand-dark text-on-primary shadow-l2",
};

const radiusClasses: Record<CardRadius, string> = {
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
};

export default function Card({
  variant = "feature",
  radius = "xl",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`${radiusClasses[radius]} p-7 md:p-9 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
