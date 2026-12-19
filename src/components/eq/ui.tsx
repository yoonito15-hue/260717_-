"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ButtonHTMLAttributes } from "react";
import { useAuth } from "./AuthProvider";
import { BAND_NAME, band } from "@/lib/eq-data";

type BtnVariant = "primary" | "dark" | "outline";
const btnClass: Record<BtnVariant, string> = {
  primary: "bg-primary text-ink shadow-l1 hover:bg-primary-soft",
  dark: "bg-brand-dark text-on-primary shadow-l1 hover:opacity-90",
  outline: "border border-ink/25 bg-transparent text-ink hover:bg-ink/5",
};

export function Btn({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant }) {
  return (
    <button
      className={`text-button-md inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 transition-all duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-deep disabled:cursor-not-allowed disabled:opacity-40 ${btnClass[variant]} ${className}`}
      {...props}
    />
  );
}

export const inputClass =
  "w-full min-h-11 rounded-lg border border-hairline-input bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-ink-mute-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

const tabs = [
  { href: "/eq", label: "오늘" },
  { href: "/eq/test", label: "5유형 진단" },
  { href: "/eq/report", label: "내 리포트" },
  { href: "/eq/playbook", label: "플레이북" },
  { href: "/eq/coach", label: "코칭 신청" },
];

export function EqNav() {
  const pathname = usePathname();
  const { profile } = useAuth();
  const items = profile?.is_admin ? [...tabs, { href: "/admin", label: "관리자" }] : tabs;
  return (
    <div className="border-b border-hairline bg-brand-dark">
      <nav
        aria-label="EQ충전소 메뉴"
        className="mx-auto flex max-w-[1200px] gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none]"
      >
        {items.map((t) => {
          const on = pathname === t.href;
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`flex min-h-11 flex-none items-center rounded-full px-4 text-[15px] transition-colors ${
                on ? "bg-primary text-ink" : "text-on-primary/85 hover:bg-on-primary/10"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function SetupNotice() {
  return (
    <div className="rounded-xl border border-primary-subdued bg-canvas-cream p-6 text-ink">
      <p className="text-heading-sm">회원 기능 준비 중</p>
      <p className="text-body-md mt-2 text-ink-mute">
        회원 DB(Supabase)가 아직 연결되지 않았어요. 연결 방법은 저장소의 SUPABASE_SETUP.md 안내를 따라 주세요. 진단과
        플레이북은 지금도 이용할 수 있어요.
      </p>
    </div>
  );
}

/** 로그인한 회원에게만 children을 보여주고, 아니면 가입 안내를 보여준다 */
export function RequireAuth({ children, title }: { children: React.ReactNode; title: string }) {
  const { configured, loading, session } = useAuth();
  if (!configured) return <SetupNotice />;
  if (loading) return <p className="text-body-md py-10 text-ink-mute">불러오는 중…</p>;
  if (!session)
    return (
      <div className="rounded-2xl bg-brand-dark p-8 text-on-primary md:p-12">
        <p className="text-heading-lg">{title}</p>
        <p className="text-body-lg mt-3 max-w-xl text-on-primary/80">
          무료 회원이 되면 매일의 감정 배터리와 진단 결과가 내 계정에 쌓이고, 주간 리포트로 내 감정 패턴을 볼 수 있어요.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/signup"
            className="text-button-md inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-ink"
          >
            무료 회원가입
          </Link>
          <Link
            href="/login"
            className="text-button-md inline-flex min-h-11 items-center rounded-full border border-on-primary/40 px-6"
          >
            로그인
          </Link>
        </div>
      </div>
    );
  return <>{children}</>;
}

export function Battery({ pct, typeName }: { pct: number | null; typeName?: string }) {
  const w = pct == null ? 0 : (296 * pct) / 100;
  const dark = pct != null && pct >= 52;
  const label =
    pct == null ? (typeName ? `${typeName} · 측정 전` : "측정 전") : `${typeName ? typeName + " · " : ""}${BAND_NAME[band(pct)]}`;
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label={`감정 배터리 ${pct == null ? "측정 전" : pct + "%"}`}
      className="mx-auto w-full max-w-[440px]"
    >
      <ellipse cx="190" cy="244" rx="170" ry="10" fill="#26332e" opacity=".15" />
      <rect x="14" y="20" width="336" height="206" rx="36" fill="#2f5d50" />
      <rect x="350" y="86" width="34" height="74" rx="12" fill="#2f5d50" />
      <rect x="34" y="40" width="296" height="166" rx="22" fill="#3d7a63" />
      <clipPath id="eqbat">
        <rect x="34" y="40" width="296" height="166" rx="22" />
      </clipPath>
      <g clipPath="url(#eqbat)">
        <rect x="34" y="40" width={w} height="166" fill={pct != null && pct < 40 ? "#ffb37a" : "#ff8a3d"} className="transition-all duration-700 motion-reduce:transition-none" />
        <rect x="34" y="40" width={w} height="40" fill="#fff" opacity=".25" className="transition-all duration-700 motion-reduce:transition-none" />
      </g>
      <rect x="14" y="20" width="336" height="20" rx="10" fill="#fff" opacity=".08" />
      <text x="182" y="146" textAnchor="middle" fontSize="76" fontWeight="700" fill={dark ? "#26332e" : "#f8f5ee"}>
        {pct == null ? "?" : pct + "%"}
      </text>
      <text x="182" y="186" textAnchor="middle" fontSize="20" fill={dark ? "#26332e" : "#f8f5ee"} opacity=".9">
        {label}
      </text>
    </svg>
  );
}

/** 1~5 선택 버튼 묶음 */
export function Scale({
  name,
  value,
  onChange,
  ends,
}: {
  name: string;
  value: number;
  onChange: (n: number) => void;
  ends?: [string, string];
}) {
  return (
    <div>
      <div role="radiogroup" className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className="flex-1 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={n}
              checked={value === n}
              onChange={() => onChange(n)}
              className="peer sr-only"
            />
            <span className="grid min-h-11 place-items-center rounded-lg border border-hairline bg-canvas font-medium text-ink transition-colors peer-checked:border-brand-dark peer-checked:bg-brand-dark peer-checked:text-on-primary peer-focus-visible:outline-3 peer-focus-visible:outline-primary-deep">
              {n}
            </span>
          </label>
        ))}
      </div>
      {ends && (
        <div className="text-caption mt-1 flex justify-between text-ink-mute">
          <span>{ends[0]}</span>
          <span>{ends[1]}</span>
        </div>
      )}
    </div>
  );
}

/** 4초 들숨 · 6초 날숨 3분 호흡 */
export function BreatheButton() {
  const ref = useRef<HTMLDialogElement>(null);
  const [left, setLeft] = useState(180);
  const [phase, setPhase] = useState<"in" | "out">("in");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    let t = 0;
    const id = setInterval(() => {
      t++;
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false);
          ref.current?.close();
          return 0;
        }
        return l - 1;
      });
      const c = t % 10;
      setPhase(c < 4 ? "in" : "out");
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <>
      <Btn
        variant="outline"
        type="button"
        onClick={() => {
          setLeft(180);
          setPhase("in");
          setRunning(true);
          ref.current?.showModal();
        }}
      >
        3분 몸 처방 시작
      </Btn>
      <dialog
        ref={ref}
        onClose={() => setRunning(false)}
        className="m-auto w-[min(480px,92vw)] rounded-2xl bg-brand-dark p-0 text-on-primary backdrop:bg-ink/60"
      >
        <div className="grid justify-items-center gap-4 px-6 py-10">
          <p className="text-body-md text-on-primary/75">4초 들이쉬고 6초 내쉬기 · 3분</p>
          <div
            className="h-48 w-48 rounded-full bg-primary transition-transform ease-in-out motion-reduce:transition-none"
            style={{ transform: `scale(${phase === "in" ? 1 : 0.55})`, transitionDuration: phase === "in" ? "4s" : "6s" }}
          />
          <p className="text-heading-lg">{phase === "in" ? "들이쉬기" : "내쉬기"}</p>
          <p className="text-body-md">
            {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
          </p>
          <Btn type="button" onClick={() => ref.current?.close()}>
            마치기
          </Btn>
        </div>
      </dialog>
    </>
  );
}

export function PageTitle({ eyebrow, title, desc }: { eyebrow?: string; title: string; desc?: string }) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="text-body-md mb-2 font-medium text-primary-deep">{eyebrow}</p>}
      <h1 className="text-display-lg text-ink">{title}</h1>
      {desc && <p className="text-body-lg mt-4 max-w-2xl text-ink-mute">{desc}</p>}
    </div>
  );
}
