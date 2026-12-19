-- 비타라움 EQ충전소 회원 DB
-- Supabase 대시보드 > SQL Editor 에 전체를 붙여 넣고 Run 하세요. 여러 번 실행해도 안전합니다.

-- 1. 회원 프로필 ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null default '',
  email text not null default '',
  marketing_agree boolean not null default false,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists email text not null default '';

-- 가입하면 프로필 자동 생성 (가입 폼의 닉네임·마케팅 동의 값을 옮겨 담음)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, nickname, marketing_agree)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'nickname', new.raw_user_meta_data ->> 'name', ''),
    coalesce((new.raw_user_meta_data ->> 'marketing_agree')::boolean, false)
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 관리자 여부 (정책 안에서 쓰기 위해 security definer)
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;

-- 2. 진단 결과 ---------------------------------------------------------------
create table if not exists public.diagnoses (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  type text not null check (type in ('avoid','over','control','depend','numb')),
  scores jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists diagnoses_user_idx on public.diagnoses (user_id, created_at desc);

-- 3. 매일 체크인 (하루 한 건, 다시 측정하면 덮어씀) ----------------------------
create table if not exists public.checkins (
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  date date not null,
  sleep smallint not null check (sleep between 1 and 5),
  body smallint not null check (body between 1 and 5),
  words smallint[] not null default '{}',
  memo text not null default '' check (char_length(memo) <= 80),
  pct smallint not null check (pct between 0 and 100),
  type text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, date)
);

-- 4. 저장한 설계 문장 ----------------------------------------------------------
create table if not exists public.saved_sentences (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  text text not null,
  type text,
  created_at timestamptz not null default now(),
  unique (user_id, text)
);

-- 5. 코칭 신청 ---------------------------------------------------------------
create table if not exists public.coaching_applications (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) <= 40),
  contact text not null check (char_length(contact) <= 80),
  mode text not null,
  topic text not null default '' check (char_length(topic) <= 500),
  type text,
  status text not null default 'new' check (status in ('new','contacted','done')),
  created_at timestamptz not null default now()
);

-- 6. 행 단위 보안: 본인 데이터만, 관리자는 전체 읽기 ---------------------------
alter table public.profiles enable row level security;
alter table public.diagnoses enable row level security;
alter table public.checkins enable row level security;
alter table public.saved_sentences enable row level security;
alter table public.coaching_applications enable row level security;

drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- 회원은 닉네임·마케팅 동의만 바꿀 수 있음 (is_admin 은 바꿀 수 없음)
revoke update on public.profiles from authenticated, anon;
grant update (nickname, marketing_agree) on public.profiles to authenticated;

do $$
declare t text;
begin
  foreach t in array array['diagnoses','checkins','saved_sentences','coaching_applications'] loop
    execute format('drop policy if exists "own rows read" on public.%I', t);
    execute format('create policy "own rows read" on public.%I for select using (user_id = auth.uid() or public.is_admin())', t);
    execute format('drop policy if exists "own rows insert" on public.%I', t);
    execute format('create policy "own rows insert" on public.%I for insert with check (user_id = auth.uid())', t);
    execute format('drop policy if exists "own rows delete" on public.%I', t);
    execute format('create policy "own rows delete" on public.%I for delete using (user_id = auth.uid())', t);
  end loop;
end $$;

drop policy if exists "own checkin update" on public.checkins;
create policy "own checkin update" on public.checkins for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 코칭 신청 상태(new/contacted/done)는 관리자만 변경
drop policy if exists "admin status update" on public.coaching_applications;
create policy "admin status update" on public.coaching_applications for update using (public.is_admin()) with check (public.is_admin());

-- 7. 회원 탈퇴: 본인 계정과 모든 기록 삭제 ----------------------------------------
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- 8. 관리자 지정 (가입한 뒤, 이메일을 바꿔서 한 번 실행) ---------------------------
-- update public.profiles set is_admin = true
--   where id = (select id from auth.users where email = '관리자이메일@example.com');
