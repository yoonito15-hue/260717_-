import Button from "@/components/ui/PillButton";
import Card from "@/components/ui/BrandCard";

const highlights = [
  { text: "식물과 햇살이 드는 공간", dot: "bg-primary" },
  { text: "안전하게 마음을 내려놓는 시간", dot: "bg-sage" },
  { text: "상담과 머무름이 함께하는 곳", dot: "bg-primary" },
];

export default function SpaceIntro() {
  return (
    <section id="space" className="bg-canvas">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
              SPACE
            </p>
            <h2 className="text-display-lg text-ink">
              세상 끝의 카페에 잠시 들러
              <br />
              숨을 고르는 것처럼.
            </h2>
            <p className="text-body-lg mt-7 max-w-md text-ink-mute">
              비타라움은 코칭만 제공하는 곳이 아니라, 실제로 머물 수 있는
              감정 회복 공간을 함께 운영하고 있습니다. 어디에도 마음을
              내려놓기 어려웠던 시간이 있었다면, 이곳에서 잠시 숨을
              고르고 자신의 감정을 안전하게 바라볼 수 있습니다.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#contact" variant="primary">
                비타라움에 잠시 머물러 보기
              </Button>
              <Button href="#contact" variant="secondary">
                감정 회복 공간 예약하기
              </Button>
            </div>
          </div>
          <Card variant="cream" radius="2xl" className="p-10 md:p-14">
            <div className="flex h-full flex-col justify-between gap-8">
              <p className="text-heading-md text-ink">
                &ldquo;듣고 끝나는 강의가 아니라,
                <br />
                다음날의 선택과 행동이 달라지는 곳.&rdquo;
              </p>
              {highlights.map((h) => (
                <div
                  key={h.text}
                  className="text-body-md flex items-center gap-3 text-ink-mute"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${h.dot}`} />
                  {h.text}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
