# EQ충전소 회원 기능 연결 안내

홈페이지에 회원가입, 진단 기록, 매일 체크인, 코칭 신청, 관리자 대시보드가 들어가 있어요.
아래 순서대로 한 번만 연결하면 회원 데이터가 쌓이기 시작해요. 30분 정도 걸려요.

## 만들어진 화면

| 주소 | 누가 | 내용 |
|---|---|---|
| `/eq/test` | 누구나 | EQ 5유형 진단 (회피·과잉·통제·의존·무감). 가입하면 결과가 자동 저장돼요 |
| `/eq/playbook` | 누구나 | 유형별 플레이북, 7일 루틴, 설계 문장 |
| `/signup`, `/login` | 누구나 | 회원가입, 로그인, 비밀번호 찾기 |
| `/eq` | 회원 | 오늘의 감정 배터리 체크인, 설계 문장, 3분 호흡 |
| `/eq/report` | 회원 | 주간 리포트, 저장한 문장, 진단 이력, 내 계정(닉네임·수신 동의·비밀번호·탈퇴) |
| `/eq/coach` | 회원 | 코칭 신청 (진단 유형이 함께 전달돼요) |
| `/admin` | 관리자 | 회원 수, 유형 분포, 체크인 추이, 자주 고른 감정, 코칭 신청 관리, 회원 목록 |
| `/privacy` | 누구나 | 개인정보 처리방침 |

## 1단계. Supabase 프로젝트 만들기

1. https://supabase.com 에 가입해요 (깃허브나 구글 계정으로 가입할 수 있어요).
2. **New project**를 눌러요.
   - Name: `vitaraum`
   - Database Password: 길고 복잡하게 정하고 안전한 곳에 적어 두세요.
   - Region: **Northeast Asia (Seoul)** 를 골라요. 개인정보 처리방침에 "서울 리전에 저장"이라고 적혀 있어요.
3. 프로젝트가 만들어질 때까지 1~2분 기다려요.

## 2단계. DB 만들기

1. 왼쪽 메뉴 **SQL Editor** → **New query**를 눌러요.
2. 저장소의 `supabase/schema.sql` 파일 내용을 전부 복사해 붙여 넣고 **Run**을 눌러요.
3. "Success"가 나오면 끝이에요. 여러 번 실행해도 안전해요.

만들어지는 표:
- `profiles` 회원 정보 (닉네임, 이메일, 소식 수신 동의, 관리자 여부)
- `diagnoses` 진단 결과 (진단할 때마다 한 줄씩 쌓임)
- `checkins` 매일 체크인 (하루 한 줄, 다시 측정하면 덮어씀)
- `saved_sentences` 저장한 설계 문장
- `coaching_applications` 코칭 신청 (상태: 새 신청 → 연락함 → 완료)

모든 표에 보안 정책이 걸려 있어서, 회원은 자기 기록만 보고 관리자만 전체를 봐요.

## 3단계. 로그인 설정

**Authentication → URL Configuration**
- Site URL: `https://vitaraum.kr` (실제 홈페이지 주소)
- Redirect URLs에 추가: `https://vitaraum.kr/**` 와 `http://localhost:3000/**`

**Authentication → Sign In / Providers → Email**
- 기본값(이메일 확인 켜짐)을 그대로 두는 걸 권해요. 가입하면 확인 메일이 가요.
- Supabase 기본 메일은 시간당 발송 수가 적어요. 회원이 늘면 **Authentication → Emails → SMTP Settings**에서 메일 발송 서비스(예: Resend)를 연결하세요.

**카카오 로그인 (선택)**
1. https://developers.kakao.com 에서 애플리케이션을 만들어요.
2. 카카오 로그인을 켜고, Redirect URI에 Supabase의 Kakao 설정 화면에 나오는 Callback URL을 넣어요.
3. 동의 항목에서 닉네임과 카카오계정(이메일)을 설정해요.
4. Supabase **Providers → Kakao**에 REST API 키와 Client Secret을 넣고 켜요.

**구글 로그인 (선택)**: Supabase **Providers → Google** 화면의 안내대로 Google Cloud에서 OAuth 클라이언트를 만들어 넣어요.

소셜 로그인을 켰다면 5단계의 `NEXT_PUBLIC_SOCIAL_LOGINS`에 `kakao,google`처럼 적어야 버튼이 나타나요.

## 4단계. 연결 키 확인

**Project Settings → API**에서 두 가지를 확인해요.
- Project URL
- `anon` `public` 키

이 두 값은 홈페이지에 공개돼도 되는 값이에요. 데이터는 2단계의 보안 정책이 지켜요.
`service_role` 키는 절대 홈페이지나 채팅에 넣지 마세요.

## 5단계. 홈페이지에 키 넣기

**Vercel에 배포하는 경우** (권장): Vercel 프로젝트 → Settings → Environment Variables에 아래 값을 넣고 다시 배포해요.

```
NEXT_PUBLIC_SUPABASE_URL=4단계의 Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=4단계의 anon 키
NEXT_PUBLIC_SOCIAL_LOGINS=kakao,google   (켠 것만, 없으면 비워 두기)
```

**내 컴퓨터에서 확인하는 경우**: `.env.example`을 복사해 `.env.local` 파일을 만들고 값을 채운 뒤 `npm run dev`를 실행해요.

## 6단계. 나를 관리자로 지정

1. 홈페이지 `/signup`에서 비타라움님 이메일로 직접 가입해요.
2. Supabase **SQL Editor**에서 아래를 이메일만 바꿔 실행해요.

```sql
update public.profiles set is_admin = true
  where id = (select id from auth.users where email = '비타라움님이메일@example.com');
```

3. 다시 로그인하면 EQ충전소 메뉴에 **관리자**가 생기고 `/admin`이 열려요.

## 7단계. 유튜브 영상 연결 (선택)

`src/lib/eq-data.ts`의 `VIDEOS`에 유형별 영상 주소를 넣으면 진단 결과와 플레이북에 "영상 보기" 버튼이 생겨요.

```ts
export const VIDEOS = {
  avoid: "https://www.youtube.com/watch?v=...",
  over: "https://www.youtube.com/watch?v=...",
};
```

## 운영 전 확인할 것

- 개인정보 처리방침(`/privacy`) 내용을 실제 운영 방식과 맞는지 확인해 주세요. 감정 기록은 민감할 수 있어서, 공개 전에 전문가 검토를 받으면 더 안전해요.
- 관리자 화면은 표마다 최근 1,000건까지만 불러와요. 회원이 많아지면 집계 방식을 바꿔야 해요.
- 무료 플랜은 일주일 동안 접속이 없으면 프로젝트가 일시 정지돼요. 대시보드에서 다시 켜면 데이터는 그대로예요.
