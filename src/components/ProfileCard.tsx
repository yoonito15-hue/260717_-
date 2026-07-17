import PillTag from "@/components/ui/PillTag";

const coachingItems = [
  "비타라움 EQ Lab 운영",
  "감정 루프 분석 및 EQ 5유형 코칭",
  "개인 1:1 코칭 및 그룹 세션 진행",
  "비즈니스 코칭 및 조직 소통 강의 경험 보유",
  "관광통역·공항 서비스업 경력",
  "다국적 고객 응대 및 커뮤니케이션 경험",
];

const dotColors = ["bg-primary", "bg-sage"];

export default function ProfileCard() {
  return (
    <div className="relative">
      <div className="absolute -top-3.5 left-8 z-10">
        <PillTag tone="solid">현재 코칭 가능</PillTag>
      </div>
      <div className="rounded-2xl border border-hairline bg-canvas p-9 shadow-l3 md:p-11">
        <div className="flex items-center gap-4 border-b border-hairline pb-7">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary-subdued text-heading-lg text-primary-deep ring-1 ring-primary/20">
            윤
          </div>
          <div>
            <p className="text-heading-md text-ink">윤신혜</p>
            <p className="text-body-md text-ink-mute">
              비타라움 대표 · EQ 코치
            </p>
          </div>
        </div>
        <ul className="mt-7 space-y-3.5">
          {coachingItems.map((item, i) => (
            <li
              key={item}
              className="text-body-md flex items-start gap-3 text-ink-mute"
            >
              <span
                className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotColors[i % 2]}`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
