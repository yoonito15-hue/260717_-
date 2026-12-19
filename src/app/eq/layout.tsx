import type { Metadata } from "next";
import { EqNav } from "@/components/eq/ui";

export const metadata: Metadata = {
  title: { default: "EQ충전소", template: "%s | EQ충전소" },
  description: "매일 1분 감정 배터리 체크인과 EQ 5유형 진단으로 내 감정을 설계하는 비타라움 회원 공간입니다.",
};

export default function EqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <EqNav />
      <main className="flex-1 break-keep">{children}</main>
    </>
  );
}
