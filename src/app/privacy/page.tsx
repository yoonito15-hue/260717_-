import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: [string, string[]][] = [
  [
    "1. 수집하는 개인정보",
    [
      "회원가입: 이메일, 비밀번호(암호화되어 저장), 닉네임, 소식 수신 동의 여부",
      "소셜 로그인(카카오·구글) 이용 시: 해당 서비스가 제공하는 이메일과 이름(닉네임)",
      "서비스 이용 중 회원이 직접 입력한 정보: EQ 5유형 진단 응답 결과, 감정 배터리 체크인(수면·몸 에너지 점수, 감정 단어, 한 줄 메모), 저장한 설계 문장",
      "코칭 신청 시: 이름 또는 닉네임, 연락처(이메일 또는 카카오톡 ID), 희망 방식, 상담하고 싶은 내용",
      "서비스 이용 과정에서 자동으로 생성되는 정보: 접속 일시, 로그인 기록",
    ],
  ],
  [
    "2. 이용 목적",
    [
      "회원 식별과 로그인, 회원 탈퇴 처리",
      "진단 결과와 체크인 기록 보관, 개인 맞춤 설계 문장과 주간 리포트 제공",
      "코칭 신청 확인과 상담 일정 연락",
      "개인을 알아볼 수 없는 통계(유형 분포, 이용 추이)로 가공한 콘텐츠·프로그램 개선",
      "소식 수신에 동의한 회원에게 새 콘텐츠·프로그램 안내 (동의는 언제든 내 계정에서 철회할 수 있어요)",
    ],
  ],
  [
    "3. 보유 및 이용 기간",
    [
      "회원 탈퇴 시 모든 개인정보와 기록을 지체 없이 삭제합니다. 탈퇴는 '내 리포트 > 내 계정 > 회원 탈퇴'에서 바로 할 수 있어요.",
      "관계 법령에 따라 보관이 필요한 경우에는 해당 기간 동안 보관합니다.",
    ],
  ],
  ["4. 제3자 제공", ["회원의 개인정보를 제3자에게 제공하지 않습니다. 법령에 따른 요청이 있는 경우는 예외로 합니다."]],
  [
    "5. 처리 위탁 및 국외 이전",
    [
      "회원 인증과 데이터 저장: Supabase Inc.(미국). 데이터는 서울 리전(대한민국) 서버에 저장됩니다.",
      "웹사이트 호스팅: Vercel Inc.(미국). 서비스 제공을 위해 접속 정보가 처리될 수 있어요.",
    ],
  ],
  [
    "6. 정보 보호",
    [
      "진단 결과와 감정 기록은 데이터베이스의 행 단위 보안 정책으로 보호되어, 본인과 서비스 운영자(비타라움)만 볼 수 있어요.",
      "비밀번호는 암호화되어 저장되며 운영자도 알 수 없어요.",
    ],
  ],
  [
    "7. 이용자의 권리",
    [
      "언제든 자신의 정보를 확인·수정(닉네임, 소식 수신 동의)하고, 회원 탈퇴로 삭제할 수 있어요.",
      "그 밖의 열람·정정·삭제·처리정지 요청은 아래 연락처로 보내 주세요.",
    ],
  ],
  ["8. 개인정보 보호책임자", [`비타라움 대표 윤신혜 · ${siteConfig.email}`]],
];

export default function PrivacyPage() {
  return (
    <main className="break-keep mx-auto w-full max-w-[820px] flex-1 px-4 py-12 sm:px-6 md:py-20">
      <h1 className="text-display-lg text-ink">개인정보 처리방침</h1>
      <p className="text-body-lg mt-4 text-ink-mute">
        비타라움(이하 &lsquo;서비스&rsquo;)은 EQ충전소 회원의 개인정보를 소중히 다루며, 아래와 같이 수집하고 이용합니다.
      </p>
      {SECTIONS.map(([h, items]) => (
        <section key={h} className="mt-10">
          <h2 className="text-heading-md text-ink">{h}</h2>
          <ul className="text-body-md mt-3 list-disc space-y-2 pl-5 text-ink-secondary">
            {items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-caption mt-12 text-ink-mute">
        EQ충전소의 진단과 체크인은 자기 이해를 돕는 도구이며 의료 서비스가 아닙니다.
      </p>
    </main>
  );
}
