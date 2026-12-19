"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth, type Profile } from "@/components/eq/AuthProvider";
import { Btn, PageTitle, RequireAuth, inputClass } from "@/components/eq/ui";
import { getSupabase } from "@/lib/supabase";
import { DOW, TYPES, TYPE_KEYS, WORDS, localDate, type Scores, type TypeKey } from "@/lib/eq-data";

interface Row {
  date: string;
  pct: number;
  words: number[];
  memo: string;
}
interface Saved {
  id: number;
  text: string;
}
interface Diag {
  type: TypeKey;
  scores: Scores;
  created_at: string;
}

export default function ReportPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-14">
      <RequireAuth title="내 감정 패턴이 리포트로 쌓여요">
        <Report />
      </RequireAuth>
    </div>
  );
}

function Report() {
  const sb = getSupabase()!;
  const [rows, setRows] = useState<Row[]>([]);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [diags, setDiags] = useState<Diag[]>([]);
  const [loaded, setLoaded] = useState(false);

  const days: Date[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  const from = localDate(days[0]);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [c, s, d] = await Promise.all([
        sb.from("checkins").select("date,pct,words,memo").gte("date", from).order("date"),
        sb.from("saved_sentences").select("id,text").order("created_at", { ascending: false }),
        sb.from("diagnoses").select("type,scores,created_at").order("created_at", { ascending: false }).limit(12),
      ]);
      if (!alive) return;
      setRows((c.data as Row[]) ?? []);
      setSaved((s.data as Saved[]) ?? []);
      setDiags((d.data as Diag[]) ?? []);
      setLoaded(true);
    })();
    return () => {
      alive = false;
    };
  }, [sb, from]);

  const byDate = Object.fromEntries(rows.map((r) => [r.date, r]));
  const avg = rows.length ? Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length) : null;
  const cnt: Record<number, number> = {};
  rows.forEach((r) => (r.words ?? []).forEach((i) => (cnt[i] = (cnt[i] || 0) + 1)));
  const topW = Object.keys(cnt).sort((a, b) => cnt[+b] - cnt[+a])[0];
  const low = rows.length ? rows.reduce((a, r) => (r.pct < a.pct ? r : a)) : null;
  const lowD = low ? new Date(low.date + "T00:00:00") : null;
  const title =
    avg == null ? "이번 주 감정 리포트" : avg < 40 ? "이번 주는 채우는 시간이 더 필요했어요" : avg < 70 ? "이번 주는 균형을 지켰어요" : "이번 주는 에너지가 넉넉했어요";
  const latest = diags[0];

  async function removeSaved(id: number) {
    const prev = saved;
    setSaved(saved.filter((s) => s.id !== id));
    const { error } = await sb.from("saved_sentences").delete().eq("id", id);
    if (error) setSaved(prev);
  }

  return (
    <>
      <PageTitle eyebrow="최근 7일" title={title} desc={loaded ? undefined : "불러오는 중…"} />
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {[
          ["평균 배터리", avg == null ? "–" : avg + "%"],
          ["측정한 날", rows.length + " / 7일"],
          ["가장 자주 고른 감정", topW != null ? WORDS[+topW][0] : "–"],
          ["가장 낮았던 날", lowD ? `${lowD.getMonth() + 1}/${lowD.getDate()} ${DOW[lowD.getDay()]} · ${low!.pct}%` : "–"],
        ].map(([k, v]) => (
          <div key={k} className="border-t-4 border-brand-dark pt-3">
            <p className="text-body-md text-ink-mute">{k}</p>
            <p className="text-display-md mt-1 text-ink">{v}</p>
          </div>
        ))}
      </div>

      <h2 className="text-heading-lg mt-12 text-ink">최근 7일 배터리</h2>
      <div className="mt-4 grid gap-2.5">
        {days.map((d) => {
          const r = byDate[localDate(d)];
          const words = r ? (r.words ?? []).map((i) => WORDS[i][0]).join(", ") + (r.memo ? " · " + r.memo : "") : "기록 없음";
          return (
            <div key={d.toISOString()} className="grid grid-cols-[4.5em_minmax(0,1fr)_3em] items-center gap-3">
              <span className="text-body-md tabular-nums">
                {d.getMonth() + 1}/{d.getDate()} {DOW[d.getDay()]}
              </span>
              <div className="relative h-9 overflow-hidden rounded-lg bg-canvas-soft">
                {r && <div className={`h-full rounded-lg ${r.pct < 40 ? "bg-primary-soft" : "bg-primary"}`} style={{ width: `${r.pct}%` }} />}
                <span className="text-caption absolute inset-y-0 left-3 flex max-w-[calc(100%-24px)] items-center truncate text-ink">
                  {words}
                </span>
              </div>
              <b className="text-body-md text-right tabular-nums">{r ? r.pct + "%" : ""}</b>
            </div>
          );
        })}
      </div>

      <div className="mt-14 grid gap-10 rounded-2xl bg-canvas-soft p-6 md:p-10 lg:grid-cols-2">
        <section>
          <h2 className="text-heading-lg text-ink">내 설계 문장 보관함</h2>
          <ul className="mt-4 grid gap-2.5">
            {saved.length ? (
              saved.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl bg-canvas p-4">
                  <span className="text-body-md">{s.text}</span>
                  <Btn variant="outline" type="button" className="flex-none px-4" onClick={() => removeSaved(s.id)}>
                    삭제
                  </Btn>
                </li>
              ))
            ) : (
              <li className="text-body-md rounded-xl bg-canvas p-5 text-ink-mute">
                오늘 화면에서 &lsquo;내 설계 문장으로 저장&rsquo;을 누르면 여기에 모여요.
              </li>
            )}
          </ul>
        </section>
        <section>
          <h2 className="text-heading-lg text-ink">내 유형 기록</h2>
          {latest ? (
            <>
              <p className="text-body-md mt-3">
                지금 나의 감정 운영 방식: <b style={{ color: TYPES[latest.type].color }}>{TYPES[latest.type].name}</b>
              </p>
              <div className="mt-4 grid gap-2">
                {TYPE_KEYS.map((k) => (
                  <div key={k} className="grid grid-cols-[4.5em_minmax(0,1fr)_2.5em] items-center gap-3">
                    <span className="text-body-md">{TYPES[k].name}</span>
                    <div className="h-3.5 overflow-hidden rounded-full bg-hairline">
                      <div className="h-full rounded-full" style={{ width: `${latest.scores[k]}%`, background: TYPES[k].color }} />
                    </div>
                    <span className="text-body-md text-right tabular-nums">{latest.scores[k]}</span>
                  </div>
                ))}
              </div>
              <p className="text-caption mt-4 text-ink-mute">
                진단 이력:{" "}
                {[...diags]
                  .reverse()
                  .map((d) => {
                    const t = new Date(d.created_at);
                    return `${t.getMonth() + 1}/${t.getDate()} ${TYPES[d.type].name}`;
                  })
                  .join(" → ")}
              </p>
              <p className="text-caption mt-1 text-ink-mute">한 달에 한 번 다시 진단하면 변화를 볼 수 있어요.</p>
            </>
          ) : (
            <p className="text-body-md mt-3 text-ink-mute">
              아직 진단 기록이 없어요.{" "}
              <Link href="/eq/test" className="text-primary-deep underline underline-offset-4">
                EQ 5유형 진단 하러 가기
              </Link>
            </p>
          )}
        </section>
      </div>

      <AccountGate />
    </>
  );
}

function AccountGate() {
  const { profile } = useAuth();
  if (!profile) return null;
  return <Account key={profile.id + profile.nickname + profile.marketing_agree} profile={profile} />;
}

function Account({ profile }: { profile: Profile }) {
  const { refreshProfile, signOut, session } = useAuth();
  const router = useRouter();
  const sb = getSupabase()!;
  const [nick, setNick] = useState(profile.nickname);
  const [mkt, setMkt] = useState(profile.marketing_agree);
  const [msg, setMsg] = useState("");
  const [confirmDel, setConfirmDel] = useState(false);
  const [pw, setPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  async function changePw(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) return setPwMsg("비밀번호는 8자 이상으로 정해 주세요.");
    const { error } = await sb.auth.updateUser({ password: pw });
    setPwMsg(error ? "변경하지 못했어요. 다시 로그인한 뒤 시도해 주세요." : "비밀번호를 바꿨어요.");
    if (!error) setPw("");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await sb
      .from("profiles")
      .update({ nickname: nick.trim().slice(0, 30), marketing_agree: mkt })
      .eq("id", session!.user.id);
    setMsg(error ? "저장하지 못했어요." : "저장했어요.");
    if (!error) refreshProfile();
  }

  async function deleteAccount() {
    const { error } = await sb.rpc("delete_my_account");
    if (error) {
      setMsg("탈퇴 처리에 실패했어요. 비타라움에게 문의해 주세요.");
      return;
    }
    await signOut();
    router.push("/");
  }

  return (
    <section className="mt-14 border-t border-hairline pt-10">
      <h2 className="text-heading-lg text-ink">내 계정</h2>
      <p className="text-body-md mt-1 text-ink-mute">{session?.user.email}</p>
      <form onSubmit={save} className="mt-5 grid max-w-xl gap-4">
        <div>
          <label htmlFor="nick" className="text-body-md font-medium">
            닉네임
          </label>
          <input id="nick" value={nick} maxLength={30} onChange={(e) => setNick(e.target.value)} className={`${inputClass} mt-1.5`} />
        </div>
        <label className="text-body-md flex items-start gap-3">
          <input type="checkbox" checked={mkt} onChange={(e) => setMkt(e.target.checked)} className="mt-1 h-5 w-5 accent-[#ff8a3d]" />
          비타라움의 새 콘텐츠·프로그램 소식을 이메일로 받을게요 (선택)
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <Btn type="submit" variant="dark">
            저장
          </Btn>
          <Btn
            type="button"
            variant="outline"
            onClick={async () => {
              await signOut();
              router.push("/");
            }}
          >
            로그아웃
          </Btn>
          <span role="status" className="text-body-md text-ink-mute">
            {msg}
          </span>
        </div>
      </form>
      <form id="password" onSubmit={changePw} className="mt-8 grid max-w-xl scroll-mt-24 gap-2">
        <label htmlFor="new-pw" className="text-body-md font-medium">
          새 비밀번호 <span className="text-ink-mute">(이메일로 가입한 경우)</span>
        </label>
        <div className="flex flex-wrap gap-3">
          <input
            id="new-pw"
            type="password"
            minLength={8}
            autoComplete="new-password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            className={`${inputClass} min-w-0 flex-1`}
          />
          <Btn type="submit" variant="outline">
            비밀번호 변경
          </Btn>
        </div>
        <p role="status" className="text-body-md min-h-6 text-ink-mute">
          {pwMsg}
        </p>
      </form>
      <div className="mt-6">
        {confirmDel ? (
          <div className="max-w-xl rounded-xl border border-primary-deep/40 bg-canvas-cream p-5">
            <p className="text-body-md">탈퇴하면 진단 결과, 체크인 기록, 저장한 문장, 코칭 신청이 모두 바로 삭제되고 되돌릴 수 없어요.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Btn type="button" variant="dark" onClick={deleteAccount}>
                모두 삭제하고 탈퇴
              </Btn>
              <Btn type="button" variant="outline" onClick={() => setConfirmDel(false)}>
                취소
              </Btn>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirmDel(true)} className="text-body-md min-h-11 text-ink-mute underline underline-offset-4">
            회원 탈퇴
          </button>
        )}
      </div>
    </section>
  );
}
