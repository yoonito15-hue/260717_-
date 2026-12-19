"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/eq/AuthProvider";
import { Btn, PageTitle } from "@/components/eq/ui";
import { getSupabase } from "@/lib/supabase";
import { BAND_NAME, TYPES, TYPE_KEYS, VIDEOS, sevenDays, type Band, type TypeKey } from "@/lib/eq-data";

const BANDS: Band[] = ["low", "mid", "high"];

export default function PlaybookPage() {
  const { session } = useAuth();
  const [type, setType] = useState<TypeKey>("avoid");
  const [msg, setMsg] = useState("");

  // 회원이면 최근 진단 유형으로 시작
  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !session) return;
    sb.from("diagnoses")
      .select("type")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => data?.type && setType(data.type as TypeKey));
  }, [session]);

  const T = TYPES[type];
  const days = sevenDays(T);

  async function copy() {
    const txt = `[비타라움 EQ 플레이북] ${T.name} - ${T.line}\n${T.note}\n\n이럴 때 해당돼요: ${T.who}\n왜 그럴까요: ${T.why}\n\n몸 처방\n${T.body.map((x) => "- " + x).join("\n")}\n\n마음 처방\n${T.mind.map((x) => "- " + x).join("\n")}\n\n7일 실행 루틴\n${days.map((d, i) => `${i + 1}일차: ${d}`).join("\n")}\n\n설계 문장\n${BANDS.flatMap((b) => T.s[b].map((s) => `- (${BAND_NAME[b]}) ${s}`)).join("\n")}`;
    try {
      await navigator.clipboard.writeText(txt);
      setMsg("복사했어요.");
    } catch {
      setMsg("복사가 막혀 있어요.");
    }
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-14">
      <PageTitle eyebrow="유형별 10분 플레이북" title="내 감정 루프를 이해하고 7일 동안 설계해요" />
      <div role="group" aria-label="유형 선택" className="flex gap-2 overflow-x-auto pb-2">
        {TYPE_KEYS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === type}
            onClick={() => {
              setType(k);
              setMsg("");
            }}
            className={`min-h-11 flex-none rounded-full border px-5 text-[15px] transition-colors ${
              k === type ? "border-brand-dark bg-brand-dark text-on-primary" : "border-hairline text-ink hover:border-brand-dark"
            }`}
          >
            {TYPES[k].name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-display-md" style={{ color: T.color }}>
            {T.name}
          </h2>
          <p className="text-heading-sm mt-2 text-ink">
            {T.line}. {T.note}
          </p>
          <p className="text-caption mt-1 text-ink-mute">{T.desc}</p>
          <h3 className="text-heading-sm mt-6">이럴 때 해당돼요</h3>
          <p className="text-body-md mt-1 text-ink-secondary">{T.who}</p>
          <h3 className="text-heading-sm mt-5">왜 그럴까요</h3>
          <p className="text-body-md mt-1 text-ink-secondary">{T.why}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ["몸 처방", T.body],
              ["마음 처방", T.mind],
            ].map(([title, items]) => (
              <div key={title as string} className="rounded-xl bg-canvas-soft p-5">
                <h3 className="text-heading-sm">{title as string}</h3>
                <ul className="text-body-md mt-2 list-disc space-y-1 pl-5 text-ink-secondary">
                  {(items as string[]).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-heading-md">7일 실행 루틴</h3>
          <ol className="mt-3">
            {days.map((d, i) => (
              <li key={d} className="grid grid-cols-[3.8em_minmax(0,1fr)] gap-3 border-b border-hairline py-3">
                <b className="text-body-md">{i + 1}일차</b>
                <span className="text-body-md text-ink-secondary">{d}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Btn variant="outline" type="button" onClick={copy}>
              플레이북 텍스트 복사
            </Btn>
            {VIDEOS[type] && (
              <a
                href={VIDEOS[type]}
                target="_blank"
                rel="noreferrer"
                className="text-button-md inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-ink"
              >
                {T.name} 영상 보기
              </a>
            )}
            <span role="status" className="text-body-md text-ink-mute">
              {msg}
            </span>
          </div>
        </div>
      </div>

      <h3 className="text-heading-md mt-12">상황별 설계 문장 9개</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BANDS.flatMap((b) =>
          T.s[b].map((s) => (
            <p key={s} className="rounded-xl bg-canvas-soft p-4">
              <small className="text-caption block text-ink-mute">배터리 {BAND_NAME[b]}</small>
              <span className="text-body-md">{s}</span>
            </p>
          )),
        )}
      </div>
      <p className="text-caption mt-8 text-ink-mute">
        이럴 땐 혼자 버티지 마세요: 잠·식사·일상이 2주 이상 크게 흔들리거나 스스로를 해치고 싶은 생각이 들면 전문가와 꼭
        상의하세요. 자살예방상담전화 109, 정신건강위기상담 1577-0199(24시간).
      </p>
    </div>
  );
}
