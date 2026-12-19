import type { Metadata } from "next";
import AuthForm from "@/components/eq/AuthForm";

export const metadata: Metadata = {
  title: "무료 회원가입",
  description: "비타라움 EQ충전소 무료 회원이 되어 EQ 5유형 진단 결과와 매일의 감정 배터리를 기록하세요.",
  alternates: { canonical: "/signup" },
};

const PERKS = [
  ["EQ 5유형 진단 기록", "진단할 때마다 결과가 쌓여 나의 변화를 볼 수 있어요."],
  ["매일 1분 감정 배터리", "잠·몸·감정으로 오늘의 에너지를 측정하고 맞춤 설계 문장을 받아요."],
  ["주간 감정 리포트", "가장 자주 고른 감정과 가장 낮았던 날로 내 감정 루프를 읽어요."],
  ["코칭 신청 연결", "진단 결과와 함께 신청해 첫 상담이 더 빨라져요."],
];

export default function SignupPage() {
  return (
    <main className="break-keep mx-auto grid w-full max-w-[1200px] flex-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
      <div>
        <p className="text-body-md font-medium text-primary-deep">EQ충전소 무료 회원</p>
        <h1 className="text-display-lg mt-2 text-ink">감정은 참는 것이 아니라, 설계하는 것</h1>
        <ul className="mt-8 grid gap-5">
          {PERKS.map(([t, d]) => (
            <li key={t} className="border-l-4 border-primary pl-4">
              <p className="text-heading-sm text-ink">{t}</p>
              <p className="text-body-md mt-1 text-ink-mute">{d}</p>
            </li>
          ))}
        </ul>
      </div>
      <AuthForm mode="signup" />
    </main>
  );
}
