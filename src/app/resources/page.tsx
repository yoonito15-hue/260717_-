import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/ui/BrandCard";
import Button from "@/components/ui/PillButton";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "무료 자료",
  description:
    "비타라움이 준비하는 감정 정리, EQ 5유형 자가진단 등 무료 자료를 만나보세요.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="FREE RESOURCES"
        title="무료 자료"
        description="비타라움이 준비한 감정 정리 자료를 곧 만나보실 수 있습니다."
      />
      <div className="mx-auto max-w-[1200px] px-6 pb-20 md:pb-28">
        <Card variant="feature" className="mx-auto max-w-2xl text-center">
          <h2 className="text-heading-md text-ink">
            감정 루프 자가진단, EQ 5유형 가이드를 준비하고 있습니다.
          </h2>
          <p className="text-body-md mt-4 text-ink-mute">
            반복되는 감정과 관계의 패턴을 스스로 점검해 볼 수 있는 자료를
            준비 중입니다. 가장 먼저 받아보고 싶으시다면 이메일로 알려주세요.
          </p>
          <Button
            href={`mailto:${siteConfig.email}`}
            variant="primary"
            className="mt-7"
          >
            무료 자료 알림 받기
          </Button>
        </Card>
      </div>
    </main>
  );
}
