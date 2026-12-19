"use client";

import { useEffect, useState } from "react";
import { useAuth, type Profile } from "@/components/eq/AuthProvider";
import { Btn, PageTitle, RequireAuth, inputClass } from "@/components/eq/ui";
import { getSupabase } from "@/lib/supabase";
import { TYPES, type TypeKey } from "@/lib/eq-data";

const STEPS = [
  "신청서 작성 (지금 이 화면)",
  "비타라움이 연락드려 일정 조율",
  "진단 결과와 체크인 기록으로 첫 상담",
  "나만의 감정 운영 설계도와 4주 실행 루틴",
];
const MODES = ["1:1 온라인", "1:1 오프라인", "소그룹 클래스", "아직 모르겠어요"];

export default function CoachPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-14">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <PageTitle
            eyebrow="비타라움 코칭"
            title="내 감정 운영 방식을 1:1로 함께 설계해요"
            desc="진단 결과와 체크인 기록을 바탕으로, 반복되는 감정 루프를 해석하고 다음날의 선택이 달라지는 루틴을 만들어요."
          />
          <ol className="rounded-2xl bg-canvas-soft p-6">
            {STEPS.map((s, i) => (
              <li key={s} className="grid grid-cols-[3.6em_minmax(0,1fr)] gap-3 border-b border-hairline py-3 last:border-0">
                <b className="text-body-md">{i + 1}단계</b>
                <span className="text-body-md text-ink-secondary">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <RequireAuth title="회원이면 진단 결과와 함께 바로 신청할 수 있어요">
          <CoachFormGate />
        </RequireAuth>
      </div>
    </div>
  );
}

function CoachFormGate() {
  const { profile } = useAuth();
  if (!profile) return <p className="text-body-md text-ink-mute">불러오는 중…</p>;
  return <CoachForm key={profile.id} profile={profile} />;
}

function CoachForm({ profile }: { profile: Profile }) {
  const sb = getSupabase()!;
  const [type, setType] = useState<TypeKey | null>(null);
  const [name, setName] = useState(profile.nickname);
  const [contact, setContact] = useState(profile.email);
  const [mode, setMode] = useState(MODES[0]);
  const [topic, setTopic] = useState("");
  const [agree, setAgree] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    sb.from("diagnoses")
      .select("type")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => setType((data?.type as TypeKey) ?? null));
  }, [sb]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await sb.from("coaching_applications").insert({
      name: name.trim().slice(0, 40),
      contact: contact.trim().slice(0, 80),
      mode,
      topic: topic.trim().slice(0, 500),
      type,
    });
    setBusy(false);
    if (error) {
      setMsg("신청을 보내지 못했어요. 잠시 뒤 다시 시도해 주세요.");
      return;
    }
    setMsg("신청이 접수됐어요. 비타라움이 곧 연락드릴게요.");
    setTopic("");
    setAgree(false);
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-hairline bg-canvas p-6 shadow-l1 md:p-8">
      <h2 className="text-heading-lg">코칭 신청서</h2>
      <div>
        <label htmlFor="c-name" className="text-body-md font-medium">
          이름 또는 닉네임
        </label>
        <input id="c-name" required maxLength={40} value={name} onChange={(e) => setName(e.target.value)} className={`${inputClass} mt-1.5`} />
      </div>
      <div>
        <label htmlFor="c-contact" className="text-body-md font-medium">
          연락받을 곳 <span className="text-ink-mute">(이메일 또는 카카오톡 ID)</span>
        </label>
        <input id="c-contact" required maxLength={80} value={contact} onChange={(e) => setContact(e.target.value)} className={`${inputClass} mt-1.5`} />
      </div>
      <div>
        <label htmlFor="c-mode" className="text-body-md font-medium">
          희망 방식
        </label>
        <select id="c-mode" value={mode} onChange={(e) => setMode(e.target.value)} className={`${inputClass} mt-1.5`}>
          {MODES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="c-topic" className="text-body-md font-medium">
          요즘 가장 바꾸고 싶은 감정 패턴
        </label>
        <textarea
          id="c-topic"
          maxLength={500}
          rows={4}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="예: 회의 전마다 긴장이 심해서 잠을 설쳐요"
          className={`${inputClass} mt-1.5`}
        />
      </div>
      <p className="text-caption text-ink-mute">
        {type ? `진단 유형 '${TYPES[type].name}'이 함께 전달돼요.` : "EQ 5유형 진단을 먼저 하면 결과가 함께 전달돼 상담이 더 빨라져요."}
      </p>
      <label className="text-body-md flex items-start gap-3">
        <input type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-5 w-5 flex-none accent-[#ff8a3d]" />
        상담 연락을 위해 위 정보를 비타라움에게 전달하는 데 동의해요.
      </label>
      <Btn type="submit" variant="dark" disabled={busy}>
        코칭 신청하기
      </Btn>
      <p role="status" className="text-body-md min-h-6 text-ink-mute">
        {msg}
      </p>
    </form>
  );
}
