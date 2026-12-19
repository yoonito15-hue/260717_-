"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth, type Profile } from "@/components/eq/AuthProvider";
import { Btn, EqNav, RequireAuth } from "@/components/eq/ui";
import { getSupabase } from "@/lib/supabase";
import { DOW, TYPES, TYPE_KEYS, WORDS, localDate, type TypeKey } from "@/lib/eq-data";

interface Diag {
  user_id: string;
  type: TypeKey;
  created_at: string;
}
interface Check {
  user_id: string;
  date: string;
  pct: number;
  words: number[];
}
interface App {
  id: number;
  name: string;
  contact: string;
  mode: string;
  topic: string;
  type: TypeKey | null;
  status: "new" | "contacted" | "done";
  created_at: string;
}

const STATUS = { new: "새 신청", contacted: "연락함", done: "완료" } as const;
const md = (iso: string) => {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}`;
};

export default function AdminPage() {
  return (
    <>
      <EqNav />
      <main className="break-keep mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 sm:px-6 md:py-14">
        <RequireAuth title="관리자 로그인이 필요해요">
          <AdminGate />
        </RequireAuth>
      </main>
    </>
  );
}

function AdminGate() {
  const { profile } = useAuth();
  if (!profile) return <p className="text-body-md text-ink-mute">불러오는 중…</p>;
  if (!profile.is_admin)
    return (
      <p className="text-body-lg text-ink-mute">
        관리자만 볼 수 있는 화면이에요. 관리자 지정 방법은 SUPABASE_SETUP.md 안내를 참고해 주세요.
      </p>
    );
  return <Dashboard />;
}

function Dashboard() {
  const sb = getSupabase()!;
  const [members, setMembers] = useState<Profile[]>([]);
  const [diags, setDiags] = useState<Diag[]>([]);
  const [checks, setChecks] = useState<Check[]>([]);
  const [apps, setApps] = useState<App[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [copyMsg, setCopyMsg] = useState("");
  const [newWeek, setNewWeek] = useState(0);

  const days = useMemo(() => {
    const out: Date[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      out.push(d);
    }
    return out;
  }, []);
  const from = localDate(days[0]);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [p, d, c, a] = await Promise.all([
        sb.from("profiles").select("*").order("created_at", { ascending: false }),
        sb.from("diagnoses").select("user_id,type,created_at").order("created_at", { ascending: false }),
        sb.from("checkins").select("user_id,date,pct,words").gte("date", from),
        sb.from("coaching_applications").select("*").order("created_at", { ascending: false }),
      ]);
      if (!alive) return;
      const list = (p.data as Profile[]) ?? [];
      const weekAgo = Date.now() - 7 * 864e5;
      setMembers(list);
      setNewWeek(list.filter((m) => new Date(m.created_at).getTime() > weekAgo).length);
      setDiags((d.data as Diag[]) ?? []);
      setChecks((c.data as Check[]) ?? []);
      setApps((a.data as App[]) ?? []);
      setLoaded(true);
    })();
    return () => {
      alive = false;
    };
  }, [sb, from]);

  // 회원별 최신 유형
  const latestType = useMemo(() => {
    const m: Record<string, TypeKey> = {};
    for (const d of diags) if (!m[d.user_id]) m[d.user_id] = d.type;
    return m;
  }, [diags]);
  const typeCount = TYPE_KEYS.map((k) => [k, Object.values(latestType).filter((t) => t === k).length] as const);
  const diagnosed = Object.keys(latestType).length;
  const mktList = members.filter((m) => m.marketing_agree && m.email);

  const perDay = days.map((d) => {
    const k = localDate(d);
    const rows = checks.filter((c) => c.date === k);
    return { d, n: rows.length, avg: rows.length ? Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length) : null };
  });
  const maxN = Math.max(1, ...perDay.map((x) => x.n));
  const wc: Record<number, number> = {};
  checks.forEach((c) => (c.words ?? []).forEach((i) => (wc[i] = (wc[i] || 0) + 1)));
  const topWords = Object.entries(wc)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const checkCount: Record<string, number> = {};
  checks.forEach((c) => (checkCount[c.user_id] = (checkCount[c.user_id] || 0) + 1));
  const topType = typeCount.reduce((a, b) => (b[1] > a[1] ? b : a));

  async function setStatus(id: number, status: App["status"]) {
    const prev = apps;
    setApps(apps.map((a) => (a.id === id ? { ...a, status } : a)));
    const { error } = await sb.from("coaching_applications").update({ status }).eq("id", id);
    if (error) setApps(prev);
  }

  if (!loaded) return <p className="text-body-md text-ink-mute">불러오는 중…</p>;

  return (
    <>
      <p className="text-body-md font-medium text-primary-deep">관리자 대시보드</p>
      <h1 className="text-display-lg mt-1 text-ink">
        {diagnosed ? `회원 ${diagnosed}명 중 가장 많은 유형은 ${TYPES[topType[0]].name}이에요` : `회원 ${members.length}명이 함께하고 있어요`}
      </h1>

      <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
        {[
          ["전체 회원", members.length + "명"],
          ["최근 7일 신규", newWeek + "명"],
          ["진단한 회원", diagnosed + "명"],
          ["새 코칭 신청", apps.filter((a) => a.status === "new").length + "건"],
        ].map(([k, v]) => (
          <div key={k} className="border-t-4 border-brand-dark pt-3">
            <p className="text-body-md text-ink-mute">{k}</p>
            <p className="text-display-md mt-1 text-ink">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-heading-lg">유형 분포 <span className="text-body-md text-ink-mute">(회원별 최근 진단)</span></h2>
          <div className="mt-4 grid gap-2.5">
            {typeCount.map(([k, n]) => (
              <div key={k} className="grid grid-cols-[4.5em_minmax(0,1fr)_5em] items-center gap-3">
                <span className="text-body-md">{TYPES[k].name}</span>
                <div className="h-6 overflow-hidden rounded-md bg-canvas-soft">
                  <div className="h-full rounded-md" style={{ width: `${diagnosed ? (n / diagnosed) * 100 : 0}%`, background: TYPES[k].color }} />
                </div>
                <span className="text-body-md text-right tabular-nums">
                  {n}명 {diagnosed ? `· ${Math.round((n / diagnosed) * 100)}%` : ""}
                </span>
              </div>
            ))}
          </div>
          <h2 className="text-heading-lg mt-10">최근 14일 자주 고른 감정</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {topWords.length ? (
              topWords.map(([i, n]) => (
                <span key={i} className="text-body-md rounded-full bg-canvas-soft px-4 py-2">
                  {WORDS[+i][0]} <b className="tabular-nums">{n}</b>
                </span>
              ))
            ) : (
              <span className="text-body-md text-ink-mute">아직 체크인 기록이 없어요.</span>
            )}
          </div>
        </section>
        <section>
          <h2 className="text-heading-lg">최근 14일 체크인</h2>
          <p className="text-caption text-ink-mute">막대: 체크인 수 · 오른쪽: 평균 배터리</p>
          <div className="mt-3 grid gap-1.5">
            {perDay.map(({ d, n, avg }) => (
              <div key={d.toISOString()} className="grid grid-cols-[4.5em_minmax(0,1fr)_6em] items-center gap-3">
                <span className="text-caption tabular-nums">
                  {d.getMonth() + 1}/{d.getDate()} {DOW[d.getDay()]}
                </span>
                <div className="h-4 overflow-hidden rounded bg-canvas-soft">
                  <div className="h-full rounded bg-primary" style={{ width: `${(n / maxN) * 100}%` }} />
                </div>
                <span className="text-caption text-right tabular-nums">
                  {n}건{avg != null ? ` · ${avg}%` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-heading-lg">코칭 신청 <span className="text-body-md text-ink-mute">{apps.length}건</span></h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="text-caption text-ink-mute">
                {["신청일", "이름", "연락처", "유형", "방식", "고민", "상태"].map((h) => (
                  <th key={h} className="border-b border-hairline px-2 py-2 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-body-md">
              {apps.length ? (
                apps.map((a) => (
                  <tr key={a.id} className="align-top">
                    <td className="border-b border-hairline px-2 py-3 tabular-nums">{md(a.created_at)}</td>
                    <td className="border-b border-hairline px-2 py-3">{a.name}</td>
                    <td className="border-b border-hairline px-2 py-3 break-all">{a.contact}</td>
                    <td className="border-b border-hairline px-2 py-3">{a.type ? TYPES[a.type].name : "미진단"}</td>
                    <td className="border-b border-hairline px-2 py-3">{a.mode}</td>
                    <td className="border-b border-hairline px-2 py-3">{a.topic}</td>
                    <td className="border-b border-hairline px-2 py-3">
                      <select
                        aria-label={`${a.name} 신청 상태`}
                        value={a.status}
                        onChange={(e) => setStatus(a.id, e.target.value as App["status"])}
                        className="min-h-11 rounded-lg border border-hairline-input bg-canvas px-2"
                      >
                        {Object.entries(STATUS).map(([v, l]) => (
                          <option key={v} value={v}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-2 py-4 text-ink-mute">
                    아직 받은 신청이 없어요.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-heading-lg">회원 목록 <span className="text-body-md text-ink-mute">{members.length}명</span></h2>
          <div className="flex items-center gap-3">
            <span role="status" className="text-body-md text-ink-mute">
              {copyMsg}
            </span>
            <Btn
              variant="outline"
              type="button"
              disabled={!mktList.length}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(mktList.map((m) => m.email).join(", "));
                  setCopyMsg(`소식 수신 동의 ${mktList.length}명 이메일을 복사했어요.`);
                } catch {
                  setCopyMsg("복사가 막혀 있어요.");
                }
              }}
            >
              수신 동의 이메일 복사
            </Btn>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="text-caption text-ink-mute">
                {["가입일", "닉네임", "이메일", "최근 유형", "14일 체크인", "소식 수신"].map((h) => (
                  <th key={h} className="border-b border-hairline px-2 py-2 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-body-md">
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="border-b border-hairline px-2 py-3 tabular-nums">{md(m.created_at)}</td>
                  <td className="border-b border-hairline px-2 py-3">{m.nickname || "–"}</td>
                  <td className="border-b border-hairline px-2 py-3 break-all">{m.email}</td>
                  <td className="border-b border-hairline px-2 py-3">{latestType[m.id] ? TYPES[latestType[m.id]].name : "–"}</td>
                  <td className="border-b border-hairline px-2 py-3 tabular-nums">{checkCount[m.id] || 0}일</td>
                  <td className="border-b border-hairline px-2 py-3">{m.marketing_agree ? "동의" : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-caption mt-3 text-ink-mute">
          감정 기록은 민감한 정보예요. 이 화면의 내용은 코칭과 서비스 개선 목적으로만 사용해 주세요.
        </p>
      </section>
    </>
  );
}
