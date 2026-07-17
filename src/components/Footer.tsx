import Image from "next/image";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline bg-canvas">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-16 text-caption text-ink-mute md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative h-8 w-8 overflow-hidden rounded-full shadow-l1 ring-1 ring-hairline">
            <Image
              src="/logo.png"
              alt="비타라움 로고"
              fill
              sizes="32px"
              className="object-cover object-[center_18%]"
            />
          </span>
          <span className="text-body-md text-ink">비타라움</span>
        </div>
        <p>윤신혜 · 비타라움 대표 · EQ 코치 · {siteConfig.email}</p>
        <p className="text-ink-mute/70">
          © {new Date().getFullYear()} 비타라움. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
