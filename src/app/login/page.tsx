import type { Metadata } from "next";
import AuthForm from "@/components/eq/AuthForm";

export const metadata: Metadata = { title: "로그인", alternates: { canonical: "/login" }, robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="break-keep mx-auto grid w-full max-w-[1200px] flex-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
      <div>
        <p className="text-body-md font-medium text-primary-deep">EQ충전소</p>
        <h1 className="text-display-lg mt-2 text-ink">다시 오셨네요</h1>
        <p className="text-body-lg mt-4 max-w-md text-ink-mute">
          로그인하고 오늘의 감정 배터리를 측정해 보세요. 쌓인 기록은 내 리포트에서 볼 수 있어요.
        </p>
      </div>
      <AuthForm mode="login" />
    </main>
  );
}
