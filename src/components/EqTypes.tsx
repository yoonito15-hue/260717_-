import Card from "@/components/ui/BrandCard";

const types = [
  { name: "회피형", desc: "감정을 마주하기보다 거리를 두며 피하는 패턴", accent: "bg-primary" },
  { name: "과잉형", desc: "감정이 크게 증폭되어 관계와 판단에 영향을 주는 패턴", accent: "bg-sage" },
  { name: "통제형", desc: "상황과 관계를 통제하며 불안을 다스리려는 패턴", accent: "bg-primary" },
  { name: "의존형", desc: "관계와 인정에 감정의 안정을 크게 기대는 패턴", accent: "bg-sage" },
  { name: "무감형", desc: "감정을 느끼지 않으려 무디게 만들어버리는 패턴", accent: "bg-primary" },
];

export default function EqTypes() {
  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
          EQ 5 TYPES
        </p>
        <h2 className="text-display-lg text-ink">감정 루프와 EQ 5유형</h2>
        <p className="text-body-lg mt-6 max-w-2xl text-ink-mute">
          반복되는 감정과 관계의 패턴에는 저마다의 흐름이 있습니다. 비타라움은
          이 흐름을 다섯 가지 유형으로 나누어, 자신의 감정 루프를 있는
          그대로 이해하도록 돕습니다.
        </p>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {types.map((type) => (
            <Card key={type.name} variant="cream">
              <span className={`block h-1 w-8 rounded-full ${type.accent}`} />
              <p className="text-heading-sm mt-5 text-ink">{type.name}</p>
              <p className="text-body-md mt-3 text-ink-mute">{type.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
