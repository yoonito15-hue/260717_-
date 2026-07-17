import GradientMesh from "@/components/ui/GradientMesh";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative">
      <GradientMesh heightClassName="h-[280px] md:h-[380px]" />
      <div className="mx-auto max-w-[1200px] px-6 pt-20 pb-14 md:pt-24 md:pb-20">
        <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
          {eyebrow}
        </p>
        <h1 className="text-display-xl text-ink">{title}</h1>
        {description && (
          <p className="text-body-lg mt-6 max-w-2xl text-ink-mute">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
