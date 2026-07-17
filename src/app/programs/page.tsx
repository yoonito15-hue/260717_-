import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EqTypes from "@/components/EqTypes";
import Programs from "@/components/Programs";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "코칭 프로그램",
  description:
    "1:1 감정 루프 분석, EQ 5유형 그룹 세션, 불안 해석 워크숍, 조직 소통 강의 등 비타라움의 코칭 프로그램을 소개합니다.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="PROGRAMS"
        title="비타라움의 코칭 프로그램"
        description="1:1 코칭부터 그룹 세션, 워크숍까지, 감정의 흐름에 맞는 프로그램을 만나보세요."
      />
      <EqTypes />
      <Programs />
      <ContactCta />
    </main>
  );
}
