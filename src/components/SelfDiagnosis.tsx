"use client";

import { useState } from "react";
import PillButton from "@/components/ui/PillButton";
import FadeUp from "@/components/ui/FadeUp";

const options = [
  {
    id: "overload",
    label: "과부하",
    hint: "머리가 멈추지 않음",
    response:
      "생각이 계속 돌아가면 뇌는 결정을 뒤로 미룹니다. 판단 왜곡을 먼저 제거하는 것부터 시작해요.",
  },
  {
    id: "inertia",
    label: "무기력",
    hint: "시작이 안 됨",
    response:
      "시작이 안 되는 건 의지 부족이 아니라, 행동으로 이어지는 루틴이 설계되지 않았기 때문입니다.",
  },
  {
    id: "anxiety",
    label: "불안",
    hint: "결정이 어려움",
    response:
      "불안은 없애야 할 감정이 아니라 해석해야 할 데이터입니다. 데이터로 보면 결정이 쉬워집니다.",
  },
  {
    id: "growth",
    label: "성장 욕구",
    hint: "더 나아지고 싶음",
    response:
      "방향은 이미 있습니다. 남은 건 그 방향을 실행으로 옮기는 감정 OS를 만드는 일뿐이에요.",
  },
];

export default function SelfDiagnosis() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = options.find((o) => o.id === selected);

  return (
    <section id="diagnosis" className="bg-canvas-soft">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <FadeUp>
          <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
            3-SECOND CHECK
          </p>
          <h2 className="text-display-lg max-w-2xl text-ink">
            지금 당신의 상태에 가장 가까운 것은?
          </h2>
          <p className="text-body-lg mt-5 max-w-2xl text-ink-mute">
            하나만 골라보세요. 3초면 충분합니다.
          </p>
        </FadeUp>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {options.map((opt, i) => {
            const isActive = selected === opt.id;
            return (
              <FadeUp key={opt.id} delay={i * 80}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelected(opt.id)}
                  className={`w-full rounded-xl border p-5 text-left transition-all duration-200 md:p-7 ${
                    isActive
                      ? "-translate-y-1 border-primary bg-canvas shadow-l2"
                      : "border-hairline bg-canvas shadow-l1 hover:-translate-y-0.5 hover:shadow-l2"
                  }`}
                >
                  <p
                    className={`text-heading-sm ${isActive ? "text-primary-deep" : "text-ink"}`}
                  >
                    {opt.label}
                  </p>
                  <p className="text-body-md mt-2 text-ink-mute">{opt.hint}</p>
                </button>
              </FadeUp>
            );
          })}
        </div>

        <div
          className={`mt-8 overflow-hidden transition-all duration-500 ease-out ${
            active ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {active && (
            <div className="rounded-xl border border-primary-subdued bg-canvas-cream p-7 md:p-9">
              <p className="text-heading-sm text-ink">&ldquo;{active.response}&rdquo;</p>
              <PillButton href="/contact" variant="primary" className="mt-6">
                무료 감정 OS 진단 시작하기
              </PillButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
