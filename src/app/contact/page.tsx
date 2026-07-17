import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SpaceIntro from "@/components/SpaceIntro";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "비타라움 마음 정리 상담 신청과 감정 회복 공간 예약 문의를 받고 있습니다.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="CONTACT"
        title="문의하기"
        description="상담 신청과 공간 예약, 무엇이든 편하게 문의해 주세요."
      />
      <SpaceIntro />
      <ContactCta />
    </main>
  );
}
