-- FootStats Pro: banco seguro
-- Execute no SQL Editor do Supabase.

create table if not exists public.usuarios (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  nome text,
  plano text check (plano in ('mensal','vitalicio')),
  expira_em timestamptz,
  ativo boolean not null default false,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

alter table public.usuarios enable row level security;

create policy "usuario pode ver o proprio perfil"
on public.usuarios for select
to authenticated
using (auth.uid() = id);

-- O cliente não pode liberar o próprio acesso.
-- INSERT/UPDATE de plano/ativo deve ser feito por backend/Edge Function.

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.usuarios(id,email,nome)
  values(new.id,new.email,coalesce(new.raw_user_meta_data->>'nome','Usuário'));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create index if not exists usuarios_email_idx on public.usuarios(email);
create index if not exists usuarios_ativo_idx on public.usuarios(ativo);
