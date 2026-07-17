import Card from "@/components/ui/BrandCard";

const stats = [
  { value: "8년+", label: "에어비앤비 운영", detail: "지속적인 슈퍼호스트 유지", accent: "text-primary" },
  { value: "다국적", label: "고객 응대 경험", detail: "관광통역·공항 서비스", accent: "text-sage-deep" },
  { value: "5유형", label: "EQ 분석 체계", detail: "회피·과잉·통제·의존·무감", accent: "text-primary" },
  { value: "다양한", label: "코칭 사례", detail: "성과 기반 변화 경험", accent: "text-sage-deep" },
];

export default function TrustStats() {
  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
          TRUST
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} variant="feature">
              <p className={`text-display-md tabular-nums ${stat.accent}`}>
                {stat.value}
              </p>
              <p className="text-body-md mt-3 text-ink">{stat.label}</p>
              <p className="text-caption mt-1.5 text-ink-mute">{stat.detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
