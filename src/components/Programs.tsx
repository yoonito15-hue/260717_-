import Card from "@/components/ui/BrandCard";
import PillTag from "@/components/ui/PillTag";

const programs = [
  {
    title: "1:1 감정 루프 분석 세션",
    tag: "1:1 코칭",
    desc: "반복되는 감정 패턴과 관계 문제를 한 사람의 이야기에 집중해 깊이 있게 해석합니다.",
    cta: "EQ 코칭 문의하기",
    accent: "bg-primary",
  },
  {
    title: "EQ 5유형 진단 코칭",
    tag: "그룹 세션",
    desc: "회피·과잉·통제·의존·무감, 다섯 유형의 감정 패턴을 함께 나누며 서로를 통해 자신을 이해합니다.",
    cta: "EQ 코칭 문의하기",
    accent: "bg-sage",
  },
  {
    title: "불안 해석 워크숍",
    tag: "워크숍",
    desc: "뇌과학 × EQ 기반으로 불안이 만들어지는 이유를 이해하고, 다루는 법을 함께 연습합니다.",
    cta: "불안 해석 세션 예약하기",
    accent: "bg-primary",
  },
  {
    title: "조직 소통 · 리더십 강의",
    tag: "강의",
    desc: "공감, 감정관리, 관계 회복, 자기이해를 주제로 조직 안에서의 소통을 다시 세웁니다.",
    cta: "EQ 코칭 문의하기",
    accent: "bg-sage",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-canvas-soft">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
          PROGRAMS
        </p>
        <h2 className="text-display-lg text-ink">비타라움의 코칭 프로그램</h2>
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2">
          {programs.map((p) => (
            <Card key={p.title} variant="feature" className="flex flex-col overflow-hidden">
              <span className={`-mx-7 -mt-7 mb-2 block h-1.5 md:-mx-9 md:-mt-9 ${p.accent}`} />
              <PillTag>{p.tag}</PillTag>
              <h3 className="text-heading-md mt-5 text-ink">{p.title}</h3>
              <p className="text-body-md mt-3 flex-1 text-ink-mute">
                {p.desc}
              </p>
              <a
                href="#contact"
                className="text-body-md mt-7 w-fit text-primary-deep underline-offset-4 hover:underline"
              >
                {p.cta} →
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
