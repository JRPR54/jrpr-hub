-- JRPR Hub — cuentas, journal privado, feed y progreso.
-- Ejecutar en el SQL editor de Supabase o con `supabase db push`.
-- Proyecto: wlulbfdtfdcktzylfdzo
--
-- El índice semanal NO se calcula aquí. La base devuelve conteos
-- (trades, wins, losses, lecciones, ratings) y la app aplica lib/game.ts.
-- Así el dólar del P&L nunca entra en la puntuación pública.
-- Los montos de XP tienen que coincidir con lib/game.ts (hay un test).

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  display_name text not null,
  character_id text not null default 'coqui',
  bio text not null default '',
  xp integer not null default 0 check (xp >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_journal_date date,
  is_example boolean not null default false,
  created_at timestamptz not null default now(),
  constraint profiles_username_format check (username ~ '^[a-z0-9_]{3,20}$'),
  constraint profiles_character check (
    character_id in ('coqui', 'faro', 'garita', 'flamboyan', 'yunque', 'lucero')
  ),
  constraint profiles_display_name check (char_length(display_name) between 2 and 40),
  constraint profiles_bio check (char_length(bio) <= 280)
);

create table if not exists public.trades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  ticker text not null,
  direction text not null,
  entry numeric(18, 6) not null,
  exit_price numeric(18, 6) not null,
  quantity numeric(18, 4) not null,
  fees numeric(18, 2) not null default 0,
  pnl numeric(18, 2) not null,
  return_pct numeric(12, 4) not null,
  emotion text not null,
  rating text not null,
  notes text not null default '',
  lesson text not null default '',
  traded_on date not null,
  is_example boolean not null default false,
  legacy_id text,
  created_at timestamptz not null default now(),
  constraint trades_direction check (direction in ('long', 'short')),
  constraint trades_rating check (rating in ('A', 'B', 'C')),
  constraint trades_prices check (entry > 0 and exit_price > 0 and quantity > 0 and fees >= 0),
  constraint trades_ticker check (ticker ~ '^[A-Z0-9./-]{1,16}$'),
  constraint trades_notes check (char_length(notes) <= 2000 and char_length(lesson) <= 1000)
);

create unique index if not exists trades_legacy_unique
  on public.trades (user_id, legacy_id)
  where legacy_id is not null;

create index if not exists trades_user_day on public.trades (user_id, traded_on desc);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  trade_id uuid not null references public.trades (id) on delete cascade,
  caption text not null,
  ticker text not null,
  direction text not null,
  result text not null,
  emotion text not null,
  rating text not null,
  is_example boolean not null default false,
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint posts_caption check (char_length(caption) between 8 and 280),
  constraint posts_result check (result in ('win', 'loss', 'flat')),
  constraint posts_direction check (direction in ('long', 'short')),
  constraint posts_rating check (rating in ('A', 'B', 'C'))
);

create unique index if not exists posts_one_open_trade
  on public.posts (trade_id)
  where deleted_at is null;

create index if not exists posts_recent on public.posts (created_at desc) where deleted_at is null;

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint comments_body check (char_length(body) between 1 and 500)
);

create table if not exists public.reactions (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id),
  constraint reactions_kind check (kind in ('fuego', 'disciplina', 'aprendizaje', 'respeto'))
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  reason text not null,
  note text not null default '',
  created_at timestamptz not null default now(),
  constraint reports_reason check (reason in ('spam', 'no_educativo', 'acoso', 'otro')),
  constraint reports_note check (char_length(note) <= 300),
  constraint reports_once unique (post_id, user_id)
);

create table if not exists public.xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null,
  source_key text not null,
  xp integer not null check (xp > 0),
  created_at timestamptz not null default now(),
  constraint xp_events_once unique (user_id, kind, source_key)
);

create table if not exists public.user_badges (
  user_id uuid not null references public.profiles (id) on delete cascade,
  badge_id text not null,
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

-- ---------------------------------------------------------------------------
-- XP. Mantener estos números iguales a lib/game.ts
-- ---------------------------------------------------------------------------

create or replace function public.xp_amount(p_kind text)
returns integer
language sql
immutable
as $$
  select case p_kind
    when 'journal_day' then 15
    when 'streak_day' then 10
    when 'lesson_on_loss' then 25
    when 'publish' then 8
    else 0
  end
$$;

create or replace function public.is_service_role()
returns boolean
language sql
stable
as $$
  select coalesce(auth.role(), '') = 'service_role'
    or current_user in ('postgres', 'supabase_admin', 'service_role')
$$;

create or replace function public.clean_username(raw text)
returns text
language plpgsql
immutable
as $$
declare
  base text := lower(regexp_replace(coalesce(raw, ''), '[^a-zA-Z0-9_]', '', 'g'));
begin
  if length(base) < 3 then
    base := 'trader';
  end if;
  return left(base, 20);
end;
$$;

create or replace function public.unique_username(raw text)
returns text
language plpgsql
as $$
declare
  base text := public.clean_username(raw);
  candidate text := base;
  n integer := 0;
begin
  while exists (select 1 from public.profiles where username = candidate) loop
    n := n + 1;
    candidate := left(base, 16) || n::text;
    if n > 40 then
      candidate := left(base, 8) || substr(gen_random_uuid()::text, 1, 8);
      exit;
    end if;
  end loop;
  return candidate;
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_character text := coalesce(new.raw_user_meta_data ->> 'character_id', 'coqui');
  v_name text := btrim(coalesce(new.raw_user_meta_data ->> 'display_name', ''));
begin
  if v_character not in ('coqui', 'faro', 'garita', 'flamboyan', 'yunque', 'lucero') then
    v_character := 'coqui';
  end if;
  if char_length(v_name) < 2 then
    v_name := 'Nuevo en JRPR';
  end if;
  insert into public.profiles (id, username, display_name, character_id, bio)
  values (
    new.id,
    public.unique_username(coalesce(new.raw_user_meta_data ->> 'username', 'trader')),
    left(v_name, 40),
    v_character,
    left(coalesce(new.raw_user_meta_data ->> 'bio', ''), 280)
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.protect_profile_stats()
returns trigger
language plpgsql
as $$
begin
  if public.is_service_role() then
    return new;
  end if;
  new.xp := old.xp;
  new.streak_days := old.streak_days;
  new.last_journal_date := old.last_journal_date;
  new.is_example := old.is_example;
  new.username := old.username;
  new.id := old.id;
  return new;
end;
$$;

drop trigger if exists profiles_protect_stats on public.profiles;
create trigger profiles_protect_stats
  before update on public.profiles
  for each row execute function public.protect_profile_stats();

-- ---------------------------------------------------------------------------
-- Progreso. El cliente no escribe XP: solo estas funciones.
-- ---------------------------------------------------------------------------

create or replace function public.refresh_badges(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_example boolean;
  v_trades integer;
  v_streak integer;
  v_lessons integer;
  v_rating_a integer;
  v_posts integer;
begin
  select is_example, streak_days into v_example, v_streak
  from public.profiles where id = p_user_id;

  select count(*) into v_trades from public.trades
    where user_id = p_user_id and (is_example = false or v_example);
  select count(*) into v_lessons from public.trades
    where user_id = p_user_id and (is_example = false or v_example)
      and pnl < 0 and length(btrim(lesson)) >= 10;
  select count(*) into v_rating_a from public.trades
    where user_id = p_user_id and (is_example = false or v_example) and rating = 'A';
  select count(*) into v_posts from public.posts
    where user_id = p_user_id and deleted_at is null;

  insert into public.user_badges (user_id, badge_id)
  select p_user_id, rules.badge
  from (
    values
      ('primera-bitacora', v_trades >= 1),
      ('racha-3', v_streak >= 3),
      ('racha-7', v_streak >= 7),
      ('leccion', v_lessons >= 1),
      ('proceso-a', v_rating_a >= 5),
      ('comunidad', v_posts >= 1),
      ('constante', v_trades >= 10),
      ('reflexion', v_lessons >= 3)
  ) as rules(badge, ok)
  where rules.ok
  on conflict do nothing;
end;
$$;

create or replace function public.grant_xp(
  p_user_id uuid,
  p_kind text,
  p_source text,
  p_at timestamptz
) returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_amount integer := public.xp_amount(p_kind);
  v_rows integer := 0;
begin
  if v_amount <= 0 then
    return 0;
  end if;
  insert into public.xp_events (user_id, kind, source_key, xp, created_at)
  values (p_user_id, p_kind, p_source, v_amount, coalesce(p_at, now()))
  on conflict (user_id, kind, source_key) do nothing;
  get diagnostics v_rows = row_count;
  if v_rows > 0 then
    update public.profiles set xp = xp + v_amount where id = p_user_id;
    return v_amount;
  end if;
  return 0;
end;
$$;

create or replace function public.apply_trade_progress(
  p_user_id uuid,
  p_trade_id uuid,
  p_today date,
  p_ignore_example boolean
) returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_trade public.trades%rowtype;
  v_last date;
  v_streak integer;
begin
  select * into v_trade from public.trades where id = p_trade_id and user_id = p_user_id;
  if not found then
    return;
  end if;
  if v_trade.is_example and not p_ignore_example then
    return;
  end if;

  perform 1 from public.profiles where id = p_user_id for update;

  if v_trade.traded_on = p_today then
    perform public.grant_xp(p_user_id, 'journal_day', p_today::text, v_trade.created_at);
    select last_journal_date, streak_days into v_last, v_streak
    from public.profiles where id = p_user_id;
    if v_last is distinct from p_today then
      if v_last = p_today - 1 then
        update public.profiles
          set streak_days = streak_days + 1, last_journal_date = p_today
          where id = p_user_id;
        perform public.grant_xp(p_user_id, 'streak_day', p_today::text, v_trade.created_at);
      else
        update public.profiles
          set streak_days = 1, last_journal_date = p_today
          where id = p_user_id;
      end if;
    end if;
  end if;

  if v_trade.pnl < 0 and length(btrim(v_trade.lesson)) >= 10 then
    perform public.grant_xp(p_user_id, 'lesson_on_loss', v_trade.id::text, v_trade.created_at);
  end if;

  perform public.refresh_badges(p_user_id);
end;
$$;

create or replace function public.log_trade(
  p_ticker text,
  p_direction text,
  p_entry numeric,
  p_exit numeric,
  p_quantity numeric,
  p_fees numeric,
  p_emotion text,
  p_rating text,
  p_notes text,
  p_lesson text,
  p_traded_on date,
  p_is_example boolean,
  p_legacy_id text
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  new_id uuid := gen_random_uuid();
  v_ticker text := upper(btrim(coalesce(p_ticker, '')));
  v_pnl numeric;
  v_ret numeric;
  v_today date := (timezone('America/Puerto_Rico', now()))::date;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  if p_direction not in ('long', 'short') then
    raise exception 'La dirección tiene que ser long o short';
  end if;
  if p_rating not in ('A', 'B', 'C') then
    raise exception 'El rating es A, B o C';
  end if;
  if p_emotion not in (
    'Calma / Disciplinado', 'FOMO', 'Ansiedad', 'Impaciencia',
    'Revenge trading', 'Exceso de confianza', 'Miedo', 'Otro'
  ) then
    raise exception 'Elige una emoción de la lista';
  end if;
  if v_ticker !~ '^[A-Z0-9./-]{1,16}$' then
    raise exception 'Escribe un ticker de hasta 16 letras o números';
  end if;
  if p_entry <= 0 or p_exit <= 0 or p_quantity <= 0 or coalesce(p_fees, 0) < 0 then
    raise exception 'Revisa entrada, salida y cantidad. Tienen que ser mayores que cero';
  end if;
  if p_traded_on is null or p_traded_on > v_today then
    raise exception 'La fecha no puede estar en el futuro';
  end if;
  if char_length(coalesce(p_notes, '')) > 2000 or char_length(coalesce(p_lesson, '')) > 1000 then
    raise exception 'Las notas o la lección son demasiado largas';
  end if;

  if p_direction = 'short' then
    v_pnl := round((p_entry - p_exit) * p_quantity - coalesce(p_fees, 0), 2);
    v_ret := round(((p_entry - p_exit) / p_entry) * 100, 2);
  else
    v_pnl := round((p_exit - p_entry) * p_quantity - coalesce(p_fees, 0), 2);
    v_ret := round(((p_exit - p_entry) / p_entry) * 100, 2);
  end if;

  insert into public.trades (
    id, user_id, ticker, direction, entry, exit_price, quantity, fees,
    pnl, return_pct, emotion, rating, notes, lesson, traded_on, is_example, legacy_id
  ) values (
    new_id, uid, v_ticker, p_direction, p_entry, p_exit, p_quantity, coalesce(p_fees, 0),
    v_pnl, v_ret, p_emotion, p_rating, btrim(coalesce(p_notes, '')), btrim(coalesce(p_lesson, '')),
    p_traded_on, coalesce(p_is_example, false), nullif(btrim(coalesce(p_legacy_id, '')), '')
  );

  perform public.apply_trade_progress(uid, new_id, v_today, false);
  return new_id;
exception
  when unique_violation then
    raise exception 'Ese trade ya estaba en tu journal';
end;
$$;

create or replace function public.delete_trade(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  delete from public.trades where id = p_id and user_id = uid;
  if not found then
    raise exception 'No encontramos ese trade en tu journal';
  end if;
end;
$$;

create or replace function public.add_lesson(p_trade_id uuid, p_lesson text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_pnl numeric;
  v_example boolean;
  v_lesson text := btrim(coalesce(p_lesson, ''));
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  if char_length(v_lesson) < 10 or char_length(v_lesson) > 1000 then
    raise exception 'La lección necesita entre 10 y 1000 caracteres';
  end if;
  update public.trades
    set lesson = v_lesson
    where id = p_trade_id and user_id = uid
    returning pnl, is_example into v_pnl, v_example;
  if not found then
    raise exception 'No encontramos ese trade';
  end if;
  if v_pnl >= 0 then
    raise exception 'La lección con XP es para un trade que salió en contra';
  end if;
  if not v_example then
    perform public.grant_xp(uid, 'lesson_on_loss', p_trade_id::text, now());
    perform public.refresh_badges(uid);
  end if;
end;
$$;

create or replace function public.publish_trade(p_trade_id uuid, p_caption text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_trade public.trades%rowtype;
  v_caption text := regexp_replace(btrim(coalesce(p_caption, '')), '\s+', ' ', 'g');
  new_id uuid := gen_random_uuid();
  v_result text;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta para publicar';
  end if;
  if char_length(v_caption) < 8 or char_length(v_caption) > 280 then
    raise exception 'Cuéntalo en una frase de 8 a 280 caracteres. Sin montos';
  end if;
  select * into v_trade from public.trades where id = p_trade_id and user_id = uid;
  if not found then
    raise exception 'Ese trade no está en tu journal';
  end if;
  if exists (select 1 from public.posts where trade_id = p_trade_id and deleted_at is null) then
    raise exception 'Ese trade ya está en la comunidad';
  end if;
  if v_trade.pnl > 0 then
    v_result := 'win';
  elsif v_trade.pnl < 0 then
    v_result := 'loss';
  else
    v_result := 'flat';
  end if;
  insert into public.posts (
    id, user_id, trade_id, caption, ticker, direction, result, emotion, rating, is_example
  ) values (
    new_id, uid, v_trade.id, v_caption, v_trade.ticker, v_trade.direction, v_result,
    v_trade.emotion, v_trade.rating, v_trade.is_example
  );
  if not v_trade.is_example then
    perform public.grant_xp(uid, 'publish', v_trade.id::text, now());
    perform public.refresh_badges(uid);
  end if;
  return new_id;
end;
$$;

create or replace function public.delete_post(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  update public.posts
    set deleted_at = now()
    where id = p_id and user_id = uid and deleted_at is null;
  if not found then
    raise exception 'Solo puedes borrar tus publicaciones';
  end if;
end;
$$;

create or replace function public.report_post(p_post_id uuid, p_reason text, p_note text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_owner uuid;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta para reportar';
  end if;
  if p_reason not in ('spam', 'no_educativo', 'acoso', 'otro') then
    raise exception 'Elige un motivo para el reporte';
  end if;
  select user_id into v_owner from public.posts where id = p_post_id and deleted_at is null;
  if not found then
    raise exception 'Esa publicación ya no está';
  end if;
  if v_owner = uid then
    raise exception 'No puedes reportar tu propia publicación';
  end if;
  insert into public.reports (post_id, user_id, reason, note)
  values (p_post_id, uid, p_reason, left(btrim(coalesce(p_note, '')), 300));
exception
  when unique_violation then
    raise exception 'Ya enviaste un reporte de esta publicación';
end;
$$;

create or replace function public.set_reaction(p_post_id uuid, p_kind text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_current text;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta para reaccionar';
  end if;
  if p_kind not in ('fuego', 'disciplina', 'aprendizaje', 'respeto') then
    raise exception 'Esa reacción no existe';
  end if;
  if not exists (select 1 from public.posts where id = p_post_id and deleted_at is null) then
    raise exception 'Esa publicación ya no está';
  end if;
  select kind into v_current from public.reactions where post_id = p_post_id and user_id = uid;
  if v_current = p_kind then
    delete from public.reactions where post_id = p_post_id and user_id = uid;
  elsif v_current is not null then
    update public.reactions set kind = p_kind where post_id = p_post_id and user_id = uid;
  else
    insert into public.reactions (post_id, user_id, kind) values (p_post_id, uid, p_kind);
  end if;
end;
$$;

create or replace function public.add_comment(p_post_id uuid, p_body text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_body text := btrim(coalesce(p_body, ''));
  new_id uuid := gen_random_uuid();
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta para comentar';
  end if;
  if char_length(v_body) < 1 or char_length(v_body) > 500 then
    raise exception 'El comentario puede tener hasta 500 caracteres';
  end if;
  if not exists (select 1 from public.posts where id = p_post_id and deleted_at is null) then
    raise exception 'Esa publicación ya no está';
  end if;
  insert into public.comments (id, post_id, user_id, body) values (new_id, p_post_id, uid, v_body);
  return new_id;
end;
$$;

create or replace function public.delete_comment(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  update public.comments
    set deleted_at = now()
    where id = p_id and user_id = uid and deleted_at is null;
  if not found then
    raise exception 'Solo puedes borrar tus comentarios';
  end if;
end;
$$;

create or replace function public.update_profile(
  p_display_name text,
  p_bio text,
  p_character_id text
) returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_name text := regexp_replace(btrim(coalesce(p_display_name, '')), '\s+', ' ', 'g');
  v_bio text := btrim(coalesce(p_bio, ''));
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  if char_length(v_name) < 2 or char_length(v_name) > 40 then
    raise exception 'El nombre visible va de 2 a 40 caracteres';
  end if;
  if char_length(v_bio) > 280 then
    raise exception 'La bio puede tener hasta 280 caracteres';
  end if;
  if p_character_id not in ('coqui', 'faro', 'garita', 'flamboyan', 'yunque', 'lucero') then
    raise exception 'Elige un personaje';
  end if;
  update public.profiles
    set display_name = v_name, bio = v_bio, character_id = p_character_id
    where id = uid;
end;
$$;

-- Conteos de la semana. La puntuación la calcula lib/game.ts, sin dólares.
create or replace function public.weekly_ranking(p_start date, p_end date)
returns table (
  user_id uuid,
  username text,
  display_name text,
  character_id text,
  xp integer,
  streak_days integer,
  is_example boolean,
  trades integer,
  wins integer,
  losses integer,
  flats integer,
  lessons integer,
  rating_ab integer
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.id,
    p.username,
    p.display_name,
    p.character_id,
    p.xp,
    p.streak_days,
    p.is_example,
    count(t.id)::integer,
    count(t.id) filter (where t.pnl > 0)::integer,
    count(t.id) filter (where t.pnl < 0)::integer,
    count(t.id) filter (where t.pnl = 0)::integer,
    count(t.id) filter (where t.pnl < 0 and length(btrim(t.lesson)) >= 10)::integer,
    count(t.id) filter (where t.rating in ('A', 'B'))::integer
  from public.profiles p
  join public.trades t on t.user_id = p.id
  where t.traded_on between p_start and p_end
    and (t.is_example = false or p.is_example = true)
  group by p.id;
$$;

create or replace function public.rebuild_example_progress(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text;
  r public.trades%rowtype;
  p public.posts%rowtype;
begin
  if not public.is_service_role() then
    raise exception 'Solo el servidor puede reconstruir perfiles de ejemplo';
  end if;
  select email into v_email from auth.users where id = p_user_id;
  if v_email is null or v_email not like '%@ejemplo.jrpr' then
    raise exception 'Solo cuentas @ejemplo.jrpr';
  end if;

  update public.profiles
    set xp = 0, streak_days = 0, last_journal_date = null, is_example = true
    where id = p_user_id;
  delete from public.xp_events where user_id = p_user_id;
  delete from public.user_badges where user_id = p_user_id;

  for r in
    select * from public.trades
    where user_id = p_user_id
    order by traded_on, created_at
  loop
    perform public.apply_trade_progress(p_user_id, r.id, r.traded_on, true);
  end loop;

  for p in
    select * from public.posts
    where user_id = p_user_id and deleted_at is null
  loop
    perform public.grant_xp(p_user_id, 'publish', p.trade_id::text, p.created_at);
  end loop;
  perform public.refresh_badges(p_user_id);
end;
$$;

-- ---------------------------------------------------------------------------
-- RLS. El journal solo lo lee su dueño. El feed y el ranking son públicos.
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.trades enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.reactions enable row level security;
alter table public.reports enable row level security;
alter table public.xp_events enable row level security;
alter table public.user_badges enable row level security;

create policy profiles_read on public.profiles for select using (true);
create policy trades_read_own on public.trades for select using (auth.uid() = user_id);
create policy posts_read on public.posts for select using (deleted_at is null);
create policy comments_read on public.comments for select using (deleted_at is null);
create policy reactions_read on public.reactions for select using (true);
create policy reports_read_own on public.reports for select using (auth.uid() = user_id);
create policy xp_read_own on public.xp_events for select using (auth.uid() = user_id);
create policy badges_read on public.user_badges for select using (true);

-- Sin políticas de insert/update/delete para el cliente.
-- Escribir pasa por las funciones security definer de arriba.

revoke all on function public.xp_amount(text) from public, anon, authenticated;
revoke all on function public.is_service_role() from public, anon, authenticated;
revoke all on function public.clean_username(text) from public, anon, authenticated;
revoke all on function public.unique_username(text) from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
revoke all on function public.protect_profile_stats() from public, anon, authenticated;
revoke all on function public.refresh_badges(uuid) from public, anon, authenticated;
revoke all on function public.grant_xp(uuid, text, text, timestamptz) from public, anon, authenticated;
revoke all on function public.apply_trade_progress(uuid, uuid, date, boolean) from public, anon, authenticated;
revoke all on function public.log_trade(text, text, numeric, numeric, numeric, numeric, text, text, text, text, date, boolean, text) from public, anon, authenticated;
revoke all on function public.delete_trade(uuid) from public, anon, authenticated;
revoke all on function public.add_lesson(uuid, text) from public, anon, authenticated;
revoke all on function public.publish_trade(uuid, text) from public, anon, authenticated;
revoke all on function public.delete_post(uuid) from public, anon, authenticated;
revoke all on function public.report_post(uuid, text, text) from public, anon, authenticated;
revoke all on function public.set_reaction(uuid, text) from public, anon, authenticated;
revoke all on function public.add_comment(uuid, text) from public, anon, authenticated;
revoke all on function public.delete_comment(uuid) from public, anon, authenticated;
revoke all on function public.update_profile(text, text, text) from public, anon, authenticated;
revoke all on function public.weekly_ranking(date, date) from public, anon, authenticated;
revoke all on function public.rebuild_example_progress(uuid) from public, anon, authenticated;

grant execute on function public.weekly_ranking(date, date) to anon, authenticated;
grant execute on function public.log_trade(text, text, numeric, numeric, numeric, numeric, text, text, text, text, date, boolean, text) to authenticated;
grant execute on function public.delete_trade(uuid) to authenticated;
grant execute on function public.add_lesson(uuid, text) to authenticated;
grant execute on function public.publish_trade(uuid, text) to authenticated;
grant execute on function public.delete_post(uuid) to authenticated;
grant execute on function public.report_post(uuid, text, text) to authenticated;
grant execute on function public.set_reaction(uuid, text) to authenticated;
grant execute on function public.add_comment(uuid, text) to authenticated;
grant execute on function public.delete_comment(uuid) to authenticated;
grant execute on function public.update_profile(text, text, text) to authenticated;
grant execute on function public.rebuild_example_progress(uuid) to service_role;

grant select on public.profiles, public.posts, public.comments, public.reactions, public.user_badges to anon, authenticated;
grant select on public.trades, public.reports, public.xp_events to authenticated;

-- Fotos de perfil, cuando Javibi quiera activarlas. El personaje no las necesita.
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy avatars_public_read
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy avatars_insert_own
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy avatars_update_own
  on storage.objects for update to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
