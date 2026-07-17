import PillButton from "@/components/ui/PillButton";
import GradientMesh from "@/components/ui/GradientMesh";
import FadeUp from "@/components/ui/FadeUp";

export default function Hero() {
  return (
    <section id="top" className="relative">
      <GradientMesh />
      <div className="mx-auto max-w-4xl px-6 pt-24 pb-28 text-center md:pt-32 md:pb-40">
        <FadeUp>
          <p className="text-micro-cap mb-6 uppercase tracking-[3px] text-primary-deep">
            VITARAUM · EMOTIONAL OS
          </p>
        </FadeUp>
        <FadeUp delay={80}>
          <h1 className="text-display-xxl text-ink">
            당신의 의지력이 문제가 아니라,
            <br className="hidden md:block" /> 낡은 감정 OS가
            <br className="hidden md:block" /> 문제일 수 있습니다.
          </h1>
        </FadeUp>
        <FadeUp delay={160}>
          <p className="text-body-lg mx-auto mt-8 max-w-xl text-ink-mute">
            성과를 갉아먹는 불안, 비교, 미루기 패턴을 분석하고 실행 가능한
            행동 시스템으로 재설계합니다.
          </p>
        </FadeUp>
        <FadeUp delay={240}>
          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <PillButton href="#diagnosis" variant="primary">
              무료 감정 OS 진단
            </PillButton>
            <PillButton href="/contact" variant="secondary">
              1:1 상담 예약
            </PillButton>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
