-- JRPR Hub, fase 1. Corre esto en el SQL editor de Supabase.
-- La anon key del cliente no es la service role. Sin estas tablas el lobby
-- sigue en modo demo si no hay variables de entorno.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 20),
  emoji text not null default '🎯',
  xp integer not null default 0 check (xp >= 0),
  level integer not null default 1 check (level >= 1),
  streak integer not null default 0 check (streak >= 0),
  streak_freezes integer not null default 0 check (streak_freezes >= 0),
  last_active_on date,
  freeze_granted jsonb not null default '[]'::jsonb,
  mission_claimed_on date,
  lessons jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.avatars (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  loadout jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  instrument text not null,
  bias text not null check (bias in ('alcista', 'bajista', 'neutral')),
  entry_idea text not null,
  stop_idea text not null,
  target_idea text not null,
  risk_r numeric not null check (risk_r >= 0.25 and risk_r <= 5),
  reason text not null,
  created_at timestamptz not null default now(),
  locked_at timestamptz
);

create table if not exists public.trades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  fill_id text not null,
  entry_at timestamptz not null,
  exit_at timestamptz,
  symbol text not null,
  side text not null check (side in ('long', 'short')),
  qty numeric not null check (qty > 0),
  entry_price numeric not null,
  exit_price numeric,
  pnl numeric,
  fees numeric,
  result_r numeric,
  tier text not null check (tier in ('verificado', 'importado', 'manual')),
  source text not null,
  sim boolean not null default false,
  plan_id uuid references public.plans (id),
  followed_plan boolean,
  created_at timestamptz not null default now(),
  unique (user_id, source, fill_id)
);

create table if not exists public.xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null,
  xp integer not null check (xp >= 0),
  awarded integer not null check (awarded >= 0),
  day date not null,
  ref text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  volume integer not null check (volume between 1 and 10),
  score integer not null check (score between 0 and 10),
  passed boolean not null,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.avatars enable row level security;
alter table public.plans enable row level security;
alter table public.trades enable row level security;
alter table public.xp_events enable row level security;
alter table public.quiz_results enable row level security;

create policy profiles_select on public.profiles for select to authenticated using (auth.uid() = id);
create policy profiles_insert on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy profiles_update on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy avatars_select on public.avatars for select to authenticated using (auth.uid() = user_id);
create policy avatars_insert on public.avatars for insert to authenticated with check (auth.uid() = user_id);
create policy avatars_update on public.avatars for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy plans_select on public.plans for select to authenticated using (auth.uid() = user_id);
create policy plans_insert on public.plans for insert to authenticated with check (auth.uid() = user_id);
create policy plans_update on public.plans for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy trades_select on public.trades for select to authenticated using (auth.uid() = user_id);
create policy trades_insert on public.trades for insert to authenticated with check (auth.uid() = user_id and tier <> 'verificado');

create policy xp_select on public.xp_events for select to authenticated using (auth.uid() = user_id);
create policy xp_insert on public.xp_events for insert to authenticated with check (auth.uid() = user_id);

create policy quiz_select on public.quiz_results for select to authenticated using (auth.uid() = user_id);
create policy quiz_insert on public.quiz_results for insert to authenticated with check (auth.uid() = user_id);

-- No hay políticas de update/delete para trades, xp_events ni quiz_results.
-- Los triggers cierran la puerta aunque alguien agregue una política después.

create or replace function public.planes_hora_servidor()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'INSERT' then
    new.created_at := now();
    new.locked_at := null;
  end if;
  return new;
end;
$$;

create or replace function public.planes_solo_antes_del_fill()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'DELETE' then
    raise exception 'El plan no se borra';
  end if;
  if old.locked_at is not null then
    raise exception 'El plan ya quedó cerrado con el primer fill';
  end if;
  if new.created_at is distinct from old.created_at or new.user_id is distinct from old.user_id or new.id is distinct from old.id then
    raise exception 'La hora del plan la pone el servidor';
  end if;
  if new.locked_at is not null
     and new.instrument is not distinct from old.instrument
     and new.bias is not distinct from old.bias
     and new.entry_idea is not distinct from old.entry_idea
     and new.stop_idea is not distinct from old.stop_idea
     and new.target_idea is not distinct from old.target_idea
     and new.risk_r is not distinct from old.risk_r
     and new.reason is not distinct from old.reason
  then
    return new;
  end if;
  if exists (
    select 1 from public.trades t
    where t.user_id = old.user_id and t.entry_at >= old.created_at
  ) then
    raise exception 'Ya hay un fill. El plan no se edita';
  end if;
  return new;
end;
$$;

create or replace function public.bloquear_plan_tras_fill()
returns trigger
language plpgsql
as $$
begin
  update public.plans
    set locked_at = coalesce(locked_at, now())
    where user_id = new.user_id
      and locked_at is null
      and created_at <= new.entry_at;
  return new;
end;
$$;

create or replace function public.solo_agregar()
returns trigger
language plpgsql
as $$
begin
  raise exception 'Este registro es de solo agregar';
end;
$$;

create or replace function public.rechazar_verificado()
returns trigger
language plpgsql
as $$
begin
  if new.tier = 'verificado' then
    raise exception 'La verificación por broker no está disponible en esta fase';
  end if;
  return new;
end;
$$;

create or replace function public.tope_de_xp()
returns trigger
language plpgsql
as $$
declare
  usado integer;
  maximo integer;
begin
  if tg_op <> 'INSERT' then
    raise exception 'xp_events es de solo agregar';
  end if;
  maximo := case new.kind
    when 'trade_importado' then 10
    when 'trade_manual' then 2
    when 'plan' then 20
    when 'mision' then 15
    when 'quiz' then 40
    when 'racha' then 5
    else -1
  end;
  if maximo < 0 or new.xp <> maximo or new.awarded > maximo then
    raise exception 'XP fuera de rango';
  end if;
  select coalesce(sum(awarded), 0) into usado
    from public.xp_events
    where user_id = new.user_id and day = new.day;
  if usado + new.awarded > 120 then
    raise exception 'Tope diario de XP';
  end if;
  return new;
end;
$$;

drop trigger if exists planes_hora on public.plans;
create trigger planes_hora before insert on public.plans
  for each row execute function public.planes_hora_servidor();

drop trigger if exists planes_cierre on public.plans;
create trigger planes_cierre before update or delete on public.plans
  for each row execute function public.planes_solo_antes_del_fill();

drop trigger if exists trades_cierran_plan on public.trades;
create trigger trades_cierran_plan after insert on public.trades
  for each row execute function public.bloquear_plan_tras_fill();

drop trigger if exists trades_sin_verificado on public.trades;
create trigger trades_sin_verificado before insert on public.trades
  for each row execute function public.rechazar_verificado();

drop trigger if exists trades_solo_agregar on public.trades;
create trigger trades_solo_agregar before update or delete on public.trades
  for each row execute function public.solo_agregar();

drop trigger if exists xp_tope on public.xp_events;
create trigger xp_tope before insert on public.xp_events
  for each row execute function public.tope_de_xp();

drop trigger if exists xp_solo_agregar on public.xp_events;
create trigger xp_solo_agregar before update or delete on public.xp_events
  for each row execute function public.solo_agregar();

drop trigger if exists quiz_solo_agregar on public.quiz_results;
create trigger quiz_solo_agregar before update or delete on public.quiz_results
  for each row execute function public.solo_agregar();

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.avatars to authenticated;
grant select, insert, update on public.plans to authenticated;
grant select, insert on public.trades to authenticated;
grant select, insert on public.xp_events to authenticated;
grant select, insert on public.quiz_results to authenticated;

revoke update, delete on public.trades from authenticated, anon;
revoke update, delete on public.xp_events from authenticated, anon;
revoke update, delete on public.quiz_results from authenticated, anon;
revoke all on public.profiles, public.avatars, public.plans, public.trades, public.xp_events, public.quiz_results from anon;
