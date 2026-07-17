import FadeUp from "@/components/ui/FadeUp";

const steps = [
  {
    no: "01",
    title: "판단 왜곡 제거",
    desc: "불안과 비교가 만드는 왜곡된 판단부터 걷어냅니다.",
  },
  {
    no: "02",
    title: "사고 루틴 재설정",
    desc: "반복되는 생각의 패턴을 실행 가능한 루틴으로 다시 설계합니다.",
  },
  {
    no: "03",
    title: "행동 패턴 교정",
    desc: "새로운 루틴이 실제 행동으로 이어지도록 교정하고 강화합니다.",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="bg-canvas-soft">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <FadeUp>
          <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
            THE PROCESS
          </p>
          <h2 className="text-display-lg text-ink">감정 OS 업데이트 프로세스</h2>
          <p className="text-body-lg mt-5 max-w-2xl text-ink-mute">
            낡은 감정 OS는 세 단계를 거쳐 실행 가능한 시스템으로
            업데이트됩니다.
          </p>
        </FadeUp>

        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-hairline md:block" />
          {steps.map((step, i) => (
            <FadeUp key={step.no} delay={i * 120} className="relative">
              <div className="flex items-center gap-4 md:block">
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-dark text-body-lg text-on-primary shadow-l2">
                  {step.no}
                </span>
                <span className="text-micro-cap uppercase tracking-[2px] text-primary-deep md:mt-5 md:block">
                  STEP {step.no}
                </span>
              </div>
              <h3 className="text-heading-md mt-3 text-ink md:mt-3">
                {step.title}
              </h3>
              <p className="text-body-md mt-2 max-w-xs text-ink-mute">
                {step.desc}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
