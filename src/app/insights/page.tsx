import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EqTypes from "@/components/EqTypes";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "인사이트",
  description:
    "EQ 코칭, 감정 루프, 불안 해석에 관한 비타라움의 인사이트를 준비하고 있습니다.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="INSIGHTS"
        title="인사이트"
        description="EQ 코칭과 감정 루프에 관한 인사이트 아티클을 준비하고 있습니다. 먼저, 비타라움이 다루는 감정 루프와 EQ 5유형을 소개합니다."
      />
      <EqTypes />
      <ContactCta />
    </main>
  );
}
