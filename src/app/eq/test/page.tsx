"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { PENDING_KEY, useAuth } from "@/components/eq/AuthProvider";
import { Btn, PageTitle, Scale } from "@/components/eq/ui";
import { ResultView } from "@/components/eq/ResultView";
import { getSupabase } from "@/lib/supabase";
import { QUESTIONS, TYPES, TYPE_KEYS, VIDEOS, scoreAnswers, type Scores, type TypeKey } from "@/lib/eq-data";

export default function TestPage() {
  const { session } = useAuth();
  const [answers, setAnswers] = useState<number[]>(() => QUESTIONS.map(() => 0));
  const [result, setResult] = useState<{ type: TypeKey; scores: Scores } | null>(null);
  const [saveMsg, setSaveMsg] = useState("");
  const [copyMsg, setCopyMsg] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const done = answers.filter(Boolean).length;

  async function submit() {
    const r = scoreAnswers(answers);
    setResult(r);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    const sb = getSupabase();
    if (sb && session) {
      const { error } = await sb.from("diagnoses").insert({ type: r.type, scores: r.scores });
      setSaveMsg(error ? "결과를 저장하지 못했어요. 다시 진단해 주세요." : "결과가 내 기록에 저장됐어요.");
    } else {
      try {
        localStorage.setItem(PENDING_KEY, JSON.stringify(r));
      } catch {}
      setSaveMsg("");
    }
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-14">
      <PageTitle
        eyebrow="EQ 5유형 진단"
        title="나는 감정을 어떻게 운영하고 있을까?"
        desc="최근 2주의 나를 떠올리며 15문항에 답해 주세요. 3분이면 충분해요."
      />
      <div className="sticky top-[73px] z-10 -mx-4 flex flex-wrap items-center gap-4 bg-canvas/95 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0">
        <div className="h-3 min-w-40 flex-1 overflow-hidden rounded-full bg-hairline">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(done / QUESTIONS.length) * 100}%` }} />
        </div>
        <span className="text-body-md tabular-nums">
          {done} / {QUESTIONS.length}
        </span>
        <Btn variant="dark" type="button" disabled={done < QUESTIONS.length} onClick={submit}>
          결과 보기
        </Btn>
      </div>
      <ol className="mt-4 grid gap-3">
        {QUESTIONS.map(([, q], i) => (
          <li
            key={q}
            className={`rounded-xl border bg-canvas p-5 ${answers[i] ? "border-brand-dark/40" : "border-hairline"}`}
          >
            <p className="text-body-md mb-3 font-medium text-ink">
              {i + 1}. {q}
            </p>
            <Scale
              name={`q${i}`}
              value={answers[i]}
              onChange={(n) => setAnswers((a) => a.map((x, j) => (j === i ? n : x)))}
              ends={["전혀 아니다", "매우 그렇다"]}
            />
          </li>
        ))}
      </ol>
      <p className="text-caption mt-5 text-ink-mute">
        이 진단은 나를 이해하기 위한 자기 점검 도구이며, 의학적 진단을 대신하지 않아요.
      </p>

      {result && (
        <div ref={resultRef} className="mt-10 scroll-mt-24 rounded-2xl bg-brand-dark p-6 text-on-primary md:p-10">
          <ResultView result={result} />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {session ? (
              <Link href="/eq" className="text-button-md inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-ink">
                오늘 배터리 측정하기
              </Link>
            ) : (
              <Link href="/signup" className="text-button-md inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-ink">
                무료 가입하고 결과 저장하기
              </Link>
            )}
            {VIDEOS[result.type] && (
              <a
                href={VIDEOS[result.type]}
                target="_blank"
                rel="noreferrer"
                className="text-button-md inline-flex min-h-11 items-center rounded-full border border-on-primary/40 px-6"
              >
                {TYPES[result.type].name} 영상 보기
              </a>
            )}
            <Btn
              variant="outline"
              type="button"
              className="border-on-primary/40 text-on-primary hover:bg-on-primary/10"
              onClick={async () => {
                const T = TYPES[result.type];
                const txt = `[비타라움 EQ 5유형 진단]\n지금 나의 감정 운영 방식: ${T.name} - ${T.line}. ${T.note}\n${TYPE_KEYS.map((k) => TYPES[k].name + " " + result.scores[k]).join(" · ")}`;
                try {
                  await navigator.clipboard.writeText(txt);
                  setCopyMsg("복사했어요.");
                } catch {
                  setCopyMsg("복사가 막혀 있어요. 화면을 캡처해 공유해 주세요.");
                }
              }}
            >
              결과 복사
            </Btn>
          </div>
          <p role="status" className="text-body-md mt-3 text-on-primary/75">
            {session ? saveMsg : "가입하면 지금 결과가 자동으로 내 기록에 저장돼요."} {copyMsg}
          </p>
        </div>
      )}
    </div>
  );
}
