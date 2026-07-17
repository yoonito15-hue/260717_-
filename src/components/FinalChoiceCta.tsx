import Link from "next/link";
import FadeUp from "@/components/ui/FadeUp";
import { siteConfig } from "@/lib/site";

const choices = [
  {
    question: "내 상태가 궁금하다",
    action: "무료 진단 시작하기 →",
    href: "#diagnosis",
  },
  {
    question: "변화 사례를 더 보고 싶다",
    action: "후기 보기 →",
    href: "#testimonials",
  },
  {
    question: "바로 바꾸고 싶다",
    action: "상담 신청하기 →",
    href: "/contact",
  },
];

export default function FinalChoiceCta() {
  return (
    <section className="relative bg-brand-dark">
      <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary via-primary-soft to-sage" />
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-36">
        <FadeUp className="text-center">
          <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-subdued">
            WHAT’S NEXT
          </p>
          <h2 className="text-display-lg text-on-primary">
            당신은 지금 어떤 단계에 있나요?
          </h2>
        </FadeUp>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {choices.map((c, i) => (
            <FadeUp key={c.question} delay={i * 100}>
              <Link
                href={c.href}
                className="group flex h-full flex-col justify-between rounded-xl border border-on-primary/15 bg-on-primary/5 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:bg-on-primary/10 md:p-8"
              >
                <p className="text-heading-sm text-on-primary">
                  {c.question}
                </p>
                <p className="text-body-md mt-6 text-primary-soft transition-colors group-hover:text-primary">
                  {c.action}
                </p>
              </Link>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={300}>
          <p className="text-body-md mt-14 text-center text-on-primary/60">
            이메일 문의{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-primary-subdued hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
