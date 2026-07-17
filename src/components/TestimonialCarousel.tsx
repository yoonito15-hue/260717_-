"use client";

import { useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import FadeUp from "@/components/ui/FadeUp";

const cases = [
  {
    tag: "Case 01",
    name: "김○○",
    role: "1인 상담사",
    before: "실력은 있는데 늘 불안해서 파트타임을 놓지 못했어요.",
    divider: "3개월 후",
    after: "불안을 데이터로 보기 시작하면서 월 500만 원을 넘겼습니다.",
    metrics: [
      { label: "불안 점수", value: "-60%" },
      { label: "수익", value: "500만+" },
    ],
    insight: "불안은 없애는 게 아니라, 데이터로 다루는 것.",
  },
  {
    tag: "Case 02",
    name: "이○○",
    role: "디자인 프리랜서",
    before: "할 일 목록은 가득했는데 하루 종일 시작을 못 했어요.",
    divider: "8주 후",
    after: "하루 2시간 집중 루틴이 생기면서 결과가 나오기 시작했어요.",
    metrics: [
      { label: "완료율", value: "35%→82%" },
      { label: "월 수입", value: "+210만" },
    ],
    insight: "완료는 의지가 아니라, 루틴에서 나온다.",
  },
];

export default function TestimonialCarousel() {
  const [autoplay] = useState(() =>
    Autoplay({ delay: 4500, stopOnInteraction: false })
  );

  return (
    <section id="testimonials" className="bg-canvas">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <FadeUp>
          <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
            REAL CHANGE
          </p>
          <h2 className="text-display-lg text-ink">실제 변화 사례</h2>
          <p className="text-body-lg mt-5 max-w-2xl text-ink-mute">
            같은 자리에서 오래 머물던 사람들이, 감정 OS를 재설계한 뒤
            어떻게 달라졌는지 보여드립니다.
          </p>
        </FadeUp>

        <FadeUp delay={120} className="mt-12">
          <Carousel
            opts={{ loop: true }}
            plugins={[autoplay]}
            className="mx-auto max-w-xl"
          >
            <CarouselContent>
              {cases.map((c) => (
                <CarouselItem key={c.tag}>
                  <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas-soft shadow-l2">
                    <div className="flex items-center gap-3 border-b border-hairline bg-canvas px-6 py-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-subdued text-body-md text-primary-deep">
                        {c.name[0]}
                      </span>
                      <div>
                        <p className="text-body-md text-ink">
                          {c.name} · {c.role}
                        </p>
                        <p className="text-micro text-ink-mute">
                          카카오톡 후기 · {c.tag}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 px-6 py-7 md:px-8">
                      <div className="flex justify-start">
                        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-canvas px-4 py-3 text-body-md text-ink-mute shadow-l1">
                          {c.before}
                        </div>
                      </div>

                      <div className="flex justify-center py-1">
                        <span className="text-micro rounded-full bg-hairline/60 px-3 py-1 text-ink-mute">
                          {c.divider}
                        </span>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-primary-subdued px-4 py-3 text-body-md text-ink shadow-l1">
                          {c.after}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 border-t border-hairline px-6 pb-6 pt-5 md:px-8">
                      {c.metrics.map((m) => (
                        <span
                          key={m.label}
                          className="text-body-md rounded-full bg-canvas px-4 py-2 text-primary-deep shadow-l1"
                        >
                          {m.label} <span className="font-normal">{m.value}</span>
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-hairline bg-brand-dark px-6 py-5 md:px-8">
                      <p className="text-body-md text-on-primary/90">
                        핵심 깨달음 · {c.insight}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </FadeUp>
      </div>
    </section>
  );
}
