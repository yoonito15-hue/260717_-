import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProfileCard from "@/components/ProfileCard";
import AboutSection from "@/components/AboutSection";
import TrustStats from "@/components/TrustStats";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "비타라움 소개",
  description:
    "비타라움 대표 윤신혜와 EQ 코칭·감정 회복 공간 비타라움을 소개합니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="ABOUT"
        title="비타라움 소개"
        description="EQ 코칭과 소프트 스킬 기반의 자기이해를 통해, 감정을 정리하고 삶의 방향을 다시 바라보는 곳입니다."
      />
      <div className="mx-auto max-w-2xl px-6 pb-20 md:pb-28">
        <ProfileCard />
      </div>
      <AboutSection />
      <TrustStats />
      <ContactCta />
    </main>
  );
}
