import type { HTMLAttributes } from "react";

type PillTagTone = "subtle" | "solid";

interface PillTagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: PillTagTone;
}

const toneClasses: Record<PillTagTone, string> = {
  subtle: "bg-primary-subdued text-primary-deep",
  solid: "bg-sage text-on-primary shadow-l1",
};

export default function PillTag({
  tone = "subtle",
  className = "",
  children,
  ...props
}: PillTagProps) {
  return (
    <span
      className={`text-micro-cap inline-flex w-fit items-center rounded-full px-3 py-1.5 uppercase tracking-wide ${toneClasses[tone]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
