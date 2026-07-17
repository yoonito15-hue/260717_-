import CountUp from "@/components/ui/CountUp";
import FadeUp from "@/components/ui/FadeUp";

const stats = [
  { target: 127, suffix: "명+", label: "진단 완료" },
  { target: 89, suffix: "%", label: "실행력 개선" },
  { target: 41, suffix: "명", label: "수익 구조 변화" },
  { target: 4.9, suffix: "/5", label: "만족도", decimals: 1 },
];

export default function StatsCounter() {
  return (
    <section className="bg-brand-dark">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <FadeUp>
          <p className="text-micro-cap mb-10 text-center uppercase tracking-[3px] text-primary-subdued md:mb-14">
            VITARAUM NOW
          </p>
        </FadeUp>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {stats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 100} className="text-center">
              <p className="text-display-lg tabular-nums text-primary-soft">
                <CountUp target={s.target} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </p>
              <p className="text-body-md mt-2 text-on-primary/70">{s.label}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
