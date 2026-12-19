"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/eq/AuthProvider";
import { Battery, BreatheButton, Btn, RequireAuth, Scale, inputClass } from "@/components/eq/ui";
import { getSupabase } from "@/lib/supabase";
import { BAND_TITLE, DOW, TYPES, WORDS, band, batteryPct, localDate, sentenceFor, type TypeKey } from "@/lib/eq-data";

interface Checkin {
  date: string;
  sleep: number;
  body: number;
  words: number[];
  memo: string;
  pct: number;
}

export default function TodayPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-14">
      <RequireAuth title="오늘의 감정 배터리, 1분이면 측정돼요">
        <Today />
      </RequireAuth>
    </div>
  );
}

function Today() {
  const { profile } = useAuth();
  const sb = getSupabase()!;
  const [type, setType] = useState<TypeKey | null>(null);
  const [today, setToday] = useState<Checkin | null>(null);
  const [sleep, setSleep] = useState(0);
  const [body, setBody] = useState(0);
  const [words, setWords] = useState<number[]>([]);
  const [memo, setMemo] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState("");
  const date = localDate();

  useEffect(() => {
    let alive = true;
    (async () => {
      const [d, c] = await Promise.all([
        sb.from("diagnoses").select("type").order("created_at", { ascending: false }).limit(1).maybeSingle(),
        sb.from("checkins").select("date,sleep,body,words,memo,pct").eq("date", date).maybeSingle(),
      ]);
      if (!alive) return;
      setType((d.data?.type as TypeKey) ?? null);
      if (c.data) {
        const r = c.data as Checkin;
        setToday(r);
        setSleep(r.sleep);
        setBody(r.body);
        setWords(r.words ?? []);
        setMemo(r.memo ?? "");
      }
    })();
    return () => {
      alive = false;
    };
  }, [sb, date]);

  const toggleWord = (i: number) => {
    if (words.includes(i)) {
      setStatus("");
      setWords(words.filter((x) => x !== i));
    } else if (words.length >= 3) {
      setStatus("감정 단어는 3개까지 고를 수 있어요.");
    } else {
      setStatus("");
      setWords([...words, i]);
    }
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!sleep || !body) {
      setStatus("잠과 몸 에너지 점수를 골라 주세요.");
      return;
    }
    const pct = batteryPct(sleep, body, words);
    const row = { date, sleep, body, words, memo: memo.trim().slice(0, 80), pct, type, updated_at: new Date().toISOString() };
    setBusy(true);
    setStatus("저장하는 중…");
    const { error } = await sb.from("checkins").upsert(row, { onConflict: "user_id,date" });
    setBusy(false);
    if (error) {
      setStatus("저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.");
      return;
    }
    setToday(row);
    setSaved("");
    setStatus("저장했어요.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const sentence = today ? sentenceFor(today.pct, type) : "";
  async function saveSentence() {
    const { error } = await sb.from("saved_sentences").insert({ text: sentence, type });
    setSaved(error ? (error.code === "23505" ? "이미 저장된 문장이에요" : "저장 실패 · 다시 시도") : "보관함에 저장됨");
  }

  const d = new Date();
  const T = type ? TYPES[type] : null;

  return (
    <>
      <section className="grid items-center gap-8 rounded-2xl bg-primary p-6 text-ink md:grid-cols-[1.1fr_.9fr] md:p-10">
        <div>
          <p className="text-body-md font-medium">
            {profile?.nickname ? `${profile.nickname}님의 ` : ""}오늘의 감정 배터리{today ? ` ${today.pct}%` : ""}
          </p>
          <h1 className="text-display-lg mt-2">{today ? BAND_TITLE[band(today.pct)] : "감정은 참는 것이 아니라, 설계하는 것"}</h1>
          <p className="text-heading-sm mt-5 rounded-xl bg-canvas p-5 leading-relaxed">
            {today ? sentence : "아래에서 1분 동안 배터리를 측정하면, 내 유형과 오늘 상태에 맞는 설계 문장이 여기 나타나요."}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Btn variant="dark" type="button" disabled={!today} onClick={saveSentence}>
              {saved || "내 설계 문장으로 저장"}
            </Btn>
            <BreatheButton />
          </div>
        </div>
        <div className="order-first md:order-none">
          <Battery pct={today?.pct ?? null} typeName={T?.name} />
        </div>
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <form onSubmit={submit} className="rounded-2xl border border-hairline bg-canvas p-6 shadow-l1 md:p-8">
          <h2 className="text-heading-lg text-ink">아침 1분 체크인</h2>
          <p className="text-body-md mt-1 text-ink-mute">
            {d.getMonth() + 1}월 {d.getDate()}일 {DOW[d.getDay()]}요일
          </p>
          <p className="text-body-md mt-6 font-medium">지난밤 잠은 어땠나요?</p>
          <div className="mt-2">
            <Scale name="sleep" value={sleep} onChange={setSleep} ends={["1 엉망", "5 개운"]} />
          </div>
          <p className="text-body-md mt-5 font-medium">지금 몸의 에너지는?</p>
          <div className="mt-2">
            <Scale name="body" value={body} onChange={setBody} ends={["1 바닥", "5 가득"]} />
          </div>
          <p className="text-body-md mt-5 font-medium">
            지금 감정에 이름을 붙여 보세요 <span className="text-ink-mute">(최대 3개)</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {WORDS.map(([w], i) => {
              const on = words.includes(i);
              return (
                <button
                  key={w}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleWord(i)}
                  className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors ${
                    on ? "border-primary bg-primary font-medium text-ink" : "border-hairline bg-canvas text-ink hover:border-primary"
                  }`}
                >
                  {w}
                </button>
              );
            })}
          </div>
          <label htmlFor="memo" className="text-body-md mt-5 block font-medium">
            한 줄 메모 <span className="text-ink-mute">(선택)</span>
          </label>
          <input
            id="memo"
            value={memo}
            maxLength={80}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="예: 발표 전이라 어깨가 굳어 있음"
            className={`${inputClass} mt-2`}
          />
          <Btn type="submit" variant="dark" disabled={busy} className="mt-6">
            {today ? "다시 측정하기" : "오늘 배터리 측정하기"}
          </Btn>
          <p role="status" className="text-body-md mt-3 min-h-6 text-ink-mute">
            {status}
          </p>
        </form>

        <div>
          {T ? (
            <>
              <h2 className="text-heading-lg text-ink">{T.name} 오늘의 처방</h2>
              <p className="text-body-md mt-2 text-ink-mute">
                <b className="text-ink">{T.line}.</b> {T.note}
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Rx title="몸 처방" items={T.body} />
                <Rx title="마음 처방" items={T.mind} />
              </div>
              <p className="text-body-md mt-5">
                <Link href="/eq/playbook" className="text-primary-deep underline underline-offset-4">
                  {T.name} 플레이북 보기
                </Link>{" "}
                ·{" "}
                <Link href="/eq/test" className="text-primary-deep underline underline-offset-4">
                  다시 진단하기
                </Link>
              </p>
            </>
          ) : (
            <div className="rounded-2xl bg-canvas-soft p-6 md:p-8">
              <h2 className="text-heading-lg text-ink">아직 내 유형을 모르시나요?</h2>
              <p className="text-body-md mt-3 text-ink-mute">
                15문항 진단으로 EQ 5유형 중 지금 나의 감정 운영 방식을 찾으면, 매일 받는 설계 문장과 몸·마음 처방이 내 유형에
                맞춰져요.
              </p>
              <Link
                href="/eq/test"
                className="text-button-md mt-5 inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-ink"
              >
                3분 진단 시작
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Rx({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl bg-canvas-soft p-5">
      <h3 className="text-heading-sm text-ink">{title}</h3>
      <ul className="text-body-md mt-2 list-disc space-y-1 pl-5 text-ink-secondary">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}
