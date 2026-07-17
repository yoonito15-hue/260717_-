import Card from "@/components/ui/BrandCard";

const list = [
  { text: "혼자 계속 생각이 많아지는 사람", dot: "bg-primary" },
  { text: "불안의 이유를 알고 싶은 사람", dot: "bg-sage" },
  { text: "반복되는 관계 패턴이 힘든 사람", dot: "bg-primary" },
  { text: "크리에이터로 일하며 감정 소모가 큰 사람", dot: "bg-sage" },
  { text: "1인 사업을 하며 외로움을 느끼는 사람", dot: "bg-primary" },
  { text: "직장에서는 괜찮은 척하지만 집에 오면 지치는 사람", dot: "bg-sage" },
];

export default function WhoShouldCome() {
  return (
    <section className="bg-canvas-soft">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-deep">
          FOR YOU
        </p>
        <h2 className="text-display-lg text-ink">이런 사람이 오면 좋습니다</h2>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {list.map((item) => (
            <Card
              key={item.text}
              variant="feature"
              className="flex items-center gap-4 py-6"
            >
              <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
              <p className="text-body-lg text-ink">{item.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
