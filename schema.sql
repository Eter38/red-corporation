-- RED CORPORATION: schema inicial multiusuário
create table if not exists public.characters (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 name text not null default 'Novo personagem',
 character_data jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists characters_user_id_idx on public.characters(user_id);
alter table public.characters enable row level security;
drop policy if exists "Users can view own characters" on public.characters;
create policy "Users can view own characters" on public.characters for select using (auth.uid() = user_id);
drop policy if exists "Users can create own characters" on public.characters;
create policy "Users can create own characters" on public.characters for insert with check (auth.uid() = user_id);
drop policy if exists "Users can update own characters" on public.characters;
create policy "Users can update own characters" on public.characters for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete own characters" on public.characters;
create policy "Users can delete own characters" on public.characters for delete using (auth.uid() = user_id);

-- Tabelas genéricas para conteúdo pessoal. RLS impede acesso entre usuários.
create table if not exists public.user_records (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 record_type text not null check (record_type in ('campaign','library','weapon','cyberware','vehicle')),
 payload jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists user_records_owner_type_idx on public.user_records(user_id,record_type);
alter table public.user_records enable row level security;
drop policy if exists "Users manage own records" on public.user_records;
create policy "Users manage own records" on public.user_records for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
