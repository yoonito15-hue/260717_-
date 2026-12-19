"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import { Btn, SetupNotice, inputClass } from "./ui";
import { getSupabase } from "@/lib/supabase";

/** Supabase 대시보드에서 켠 소셜 로그인만 노출 (예: "kakao,google") */
const SOCIAL = (process.env.NEXT_PUBLIC_SOCIAL_LOGINS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter((s): s is "kakao" | "google" => s === "kakao" || s === "google");
const SOCIAL_LABEL = { kakao: "카카오로 계속하기", google: "구글로 계속하기" };

const errorKo = (m: string) =>
  /Invalid login/i.test(m)
    ? "이메일 또는 비밀번호가 맞지 않아요."
    : /already registered/i.test(m)
      ? "이미 가입된 이메일이에요. 로그인해 주세요."
      : /Email not confirmed/i.test(m)
        ? "메일함에서 가입 확인 링크를 먼저 눌러 주세요."
        : /Password should be/i.test(m)
          ? "비밀번호는 8자 이상으로 정해 주세요."
          : /rate limit/i.test(m)
            ? "요청이 많아요. 잠시 뒤 다시 시도해 주세요."
            : "처리하지 못했어요. 잠시 뒤 다시 시도해 주세요.";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { configured, session } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [agree, setAgree] = useState(false);
  const [mkt, setMkt] = useState(false);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (session) router.replace("/eq");
  }, [session, router]);

  if (!configured) return <SetupNotice />;

  const redirectTo = () => `${window.location.origin}/eq`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const sb = getSupabase()!;
    setBusy(true);
    setMsg("");
    if (mode === "signup") {
      if (password.length < 8) {
        setBusy(false);
        setMsg("비밀번호는 8자 이상으로 정해 주세요.");
        return;
      }
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectTo(), data: { nickname: nickname.trim().slice(0, 30), marketing_agree: mkt } },
      });
      setBusy(false);
      if (error) return setMsg(errorKo(error.message));
      if (!data.session) setSent(true);
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMsg(errorKo(error.message));
    }
  }

  async function resetPassword() {
    if (!email) return setMsg("비밀번호를 다시 정할 이메일을 먼저 입력해 주세요.");
    const { error } = await getSupabase()!.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/eq/report#password` });
    setMsg(error ? errorKo(error.message) : "비밀번호 재설정 메일을 보냈어요. 메일의 링크를 누르면 내 계정 화면에서 새 비밀번호를 정할 수 있어요.");
  }

  async function social(provider: "kakao" | "google") {
    if (mode === "signup" && !agree) return setMsg("필수 동의에 체크해 주세요.");
    const { error } = await getSupabase()!.auth.signInWithOAuth({ provider, options: { redirectTo: redirectTo() } });
    if (error) setMsg(errorKo(error.message));
  }

  if (sent)
    return (
      <div className="rounded-2xl bg-canvas-cream p-8">
        <p className="text-heading-lg">메일함을 확인해 주세요</p>
        <p className="text-body-lg mt-3 text-ink-mute">
          {email} 로 가입 확인 링크를 보냈어요. 링크를 누르면 바로 EQ충전소로 들어와요. 메일이 안 보이면 스팸함도 확인해 주세요.
        </p>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-hairline bg-canvas p-6 shadow-l1 md:p-8">
      {SOCIAL.length > 0 && (
        <>
          {SOCIAL.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => social(p)}
              className={`text-button-md min-h-12 rounded-full ${p === "kakao" ? "bg-[#FEE500] text-[#191919]" : "border border-hairline-input bg-canvas text-ink"}`}
            >
              {SOCIAL_LABEL[p]}
            </button>
          ))}
          <p className="text-caption text-center text-ink-mute">또는 이메일로</p>
        </>
      )}
      {mode === "signup" && (
        <div>
          <label htmlFor="a-nick" className="text-body-md font-medium">
            닉네임
          </label>
          <input id="a-nick" required maxLength={30} value={nickname} onChange={(e) => setNickname(e.target.value)} autoComplete="nickname" className={`${inputClass} mt-1.5`} />
        </div>
      )}
      <div>
        <label htmlFor="a-email" className="text-body-md font-medium">
          이메일
        </label>
        <input id="a-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={`${inputClass} mt-1.5`} />
      </div>
      <div>
        <label htmlFor="a-pw" className="text-body-md font-medium">
          비밀번호 {mode === "signup" && <span className="text-ink-mute">(8자 이상)</span>}
        </label>
        <input
          id="a-pw"
          type="password"
          required
          minLength={mode === "signup" ? 8 : undefined}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          className={`${inputClass} mt-1.5`}
        />
      </div>
      {mode === "signup" && (
        <>
          <label className="text-body-md flex items-start gap-3">
            <input type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-5 w-5 flex-none accent-[#ff8a3d]" />
            <span>
              (필수){" "}
              <Link href="/privacy" target="_blank" className="text-primary-deep underline underline-offset-4">
                개인정보 수집·이용
              </Link>
              에 동의해요. 진단 결과와 감정 기록은 나와 비타라움(서비스 운영자)만 볼 수 있어요.
            </span>
          </label>
          <label className="text-body-md flex items-start gap-3">
            <input type="checkbox" checked={mkt} onChange={(e) => setMkt(e.target.checked)} className="mt-1 h-5 w-5 flex-none accent-[#ff8a3d]" />
            (선택) 비타라움의 새 콘텐츠·프로그램 소식을 이메일로 받을게요.
          </label>
        </>
      )}
      <Btn type="submit" variant="dark" disabled={busy}>
        {mode === "signup" ? "무료 회원가입" : "로그인"}
      </Btn>
      <p role="status" className="text-body-md min-h-6 text-primary-deep">
        {msg}
      </p>
      <p className="text-body-md text-ink-mute">
        {mode === "signup" ? (
          <>
            이미 회원이신가요?{" "}
            <Link href="/login" className="text-primary-deep underline underline-offset-4">
              로그인
            </Link>
          </>
        ) : (
          <>
            처음이신가요?{" "}
            <Link href="/signup" className="text-primary-deep underline underline-offset-4">
              무료 회원가입
            </Link>
            {" · "}
            <button type="button" onClick={resetPassword} className="underline underline-offset-4">
              비밀번호 찾기
            </button>
          </>
        )}
      </p>
    </form>
  );
}
