-- 전화 부스 상태 저장용 테이블 (Supabase SQL Editor에서 한 번 실행)
create table if not exists booth_call (
  id int primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);
alter table booth_call enable row level security;
create policy "booth_call all" on booth_call for all using (true) with check (true);
