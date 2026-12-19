"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/PillButton";
import { useAuth } from "@/components/eq/AuthProvider";

const navItems = [
  { href: "/about", label: "비타라움 소개" },
  { href: "/resources", label: "무료 자료" },
  { href: "/programs", label: "프로그램" },
  { href: "/eq/test", label: "EQ 5유형 진단" },
  { href: "/insights", label: "인사이트" },
  { href: "/contact", label: "문의하기" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { configured, session } = useAuth();
  const member = configured ? (session ? { href: "/eq", label: "내 EQ충전소" } : { href: "/login", label: "로그인" }) : null;

  return (
    <header className="sticky top-0 z-50 border-b border-hairline/70 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative h-9 w-9 overflow-hidden rounded-full shadow-l1 ring-1 ring-hairline">
            <Image
              src="/logo.png"
              alt="비타라움 로고"
              fill
              sizes="36px"
              className="object-cover object-[center_18%]"
              priority
            />
          </span>
          <span className="text-heading-sm text-ink">비타라움</span>
        </Link>
        <nav className="hidden gap-6 text-body-md text-ink-mute md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative pb-1 transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-primary-deep after:transition-all after:duration-300 hover:text-primary-deep hover:after:w-full ${
                  active
                    ? "text-primary-deep after:w-full"
                    : "after:w-0"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          {member && (
            <Link
              href={member.href}
              className="text-body-md hidden min-h-11 items-center rounded-full px-3 text-ink-mute transition-colors hover:text-primary-deep sm:inline-flex"
            >
              {member.label}
            </Link>
          )}
          <Button href="/contact" variant="primary" className="hidden sm:inline-flex">
            상담 신청하기
          </Button>
          <button
            type="button"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-hairline bg-canvas px-6 py-4 text-body-md text-ink-mute md:hidden">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-2 py-3 transition-colors hover:text-primary-deep ${
                  active ? "text-primary-deep" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {member && (
            <Link
              href={member.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 transition-colors hover:text-primary-deep"
            >
              {member.label}
            </Link>
          )}
          <Button
            href="/contact"
            variant="primary"
            onClick={() => setOpen(false)}
            className="mt-3 w-full sm:hidden"
          >
            상담 신청하기
          </Button>
        </nav>
      )}
    </header>
  );
}
