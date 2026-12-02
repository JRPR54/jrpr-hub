-- Mi equipo: un equipo privado por miembro.
-- Credenciales en Supabase Vault (pgsodium). El cliente nunca recibe el secreto,
-- solo los últimos 4 caracteres vía save_member_credential / my_team_state.
-- Lee el secreto únicamente read_member_secret, y solo el service_role.
--
-- TEAM_MAP guiones=claude-fetch | voz=elevenlabs-hosted,azure-mcp | edicion=ffmpeg-skill | publicacion=postiz-mcp,x-mcp | automatizacion=zapier-mcp,n8n
-- Antes de correr esto, Vault tiene que estar habilitado (Database → Extensions → supabase_vault).

create extension if not exists supabase_vault cascade;

-- ---------------------------------------------------------------------------
-- Tablas. Sin compartir: cada fila es del dueño.
-- ---------------------------------------------------------------------------

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.team_members_roles (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  role_id text not null,
  connector_id text not null,
  updated_at timestamptz not null default now(),
  unique (team_id, role_id),
  constraint team_roles_role check (role_id in ('guiones', 'voz', 'edicion', 'publicacion', 'automatizacion'))
);

create table if not exists public.member_credentials (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  connector_id text not null,
  vault_secret_id uuid not null,
  last4 text not null,
  updated_at timestamptz not null default now(),
  unique (owner_id, connector_id),
  constraint member_credentials_last4 check (char_length(last4) = 4)
);

create table if not exists public.team_publish_requests (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  summary text not null,
  status text not null default 'pendiente',
  created_at timestamptz not null default now(),
  approved_at timestamptz,
  constraint team_publish_status check (status in ('pendiente', 'aprobado', 'rechazado')),
  constraint team_publish_summary check (char_length(summary) between 12 and 800)
);

create index if not exists team_publish_owner on public.team_publish_requests (owner_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Catálogo permitido. Tiene que coincidir con data/conectores.json
-- ---------------------------------------------------------------------------

create or replace function public.team_connector_allowed(p_id text)
returns boolean
language sql
immutable
as $$
  select p_id in (
    'anthropic',
    'claude-fetch',
    'elevenlabs-hosted',
    'azure-mcp',
    'postiz-mcp',
    'x-mcp',
    'zapier-mcp',
    'n8n',
    'ffmpeg-skill'
  )
$$;

create or replace function public.team_connector_fits(p_role text, p_connector text)
returns boolean
language sql
immutable
as $$
  select case p_role
    when 'guiones' then p_connector = 'claude-fetch'
    when 'voz' then p_connector in ('elevenlabs-hosted', 'azure-mcp')
    when 'edicion' then p_connector = 'ffmpeg-skill'
    when 'publicacion' then p_connector in ('postiz-mcp', 'x-mcp')
    when 'automatizacion' then p_connector in ('zapier-mcp', 'n8n')
    else false
  end
$$;

create or replace function public.ensure_my_team()
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_id uuid;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  insert into public.teams (owner_id) values (uid)
  on conflict (owner_id) do nothing;
  select id into v_id from public.teams where owner_id = uid;
  return v_id;
end;
$$;

create or replace function public.set_team_role(p_role text, p_connector text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_team uuid;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  if not public.team_connector_fits(p_role, p_connector) then
    raise exception 'Ese conector no corresponde a ese rol';
  end if;
  v_team := public.ensure_my_team();
  insert into public.team_members_roles (team_id, owner_id, role_id, connector_id)
  values (v_team, uid, p_role, p_connector)
  on conflict (team_id, role_id) do update
    set connector_id = excluded.connector_id,
        updated_at = now();
end;
$$;

create or replace function public.save_member_credential(p_connector text, p_secret text)
returns text
language plpgsql
security definer
set search_path = public, vault
as $$
declare
  uid uuid := auth.uid();
  v_clean text := btrim(coalesce(p_secret, ''));
  v_last4 text;
  v_name text;
  v_vault uuid;
  v_existing uuid;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  if not public.team_connector_allowed(p_connector) or p_connector in ('claude-fetch', 'ffmpeg-skill') then
    raise exception 'Ese conector no guarda un token';
  end if;
  if char_length(v_clean) < 8 or char_length(v_clean) > 500 or v_clean ~ '[\r\n]' then
    raise exception 'La credencial necesita entre 8 y 500 caracteres';
  end if;

  v_last4 := right(v_clean, 4);
  v_name := 'jrpr_' || uid::text || '_' || p_connector;

  select vault_secret_id into v_existing
  from public.member_credentials
  where owner_id = uid and connector_id = p_connector;

  if v_existing is null then
    v_vault := vault.create_secret(v_clean, v_name, 'Credencial privada de JRPR Hub');
    insert into public.member_credentials (owner_id, connector_id, vault_secret_id, last4)
    values (uid, p_connector, v_vault, v_last4);
  else
    perform vault.update_secret(v_existing, v_clean, v_name, 'Credencial privada de JRPR Hub');
    update public.member_credentials
      set last4 = v_last4, updated_at = now()
      where owner_id = uid and connector_id = p_connector;
  end if;

  return v_last4;
end;
$$;

create or replace function public.my_team_state()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_team uuid;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  v_team := public.ensure_my_team();
  return jsonb_build_object(
    'team_id', v_team,
    'roles', coalesce((
      select jsonb_agg(jsonb_build_object('roleId', role_id, 'connectorId', connector_id) order by role_id)
      from public.team_members_roles
      where owner_id = uid
    ), '[]'::jsonb),
    'credentials', coalesce((
      select jsonb_agg(jsonb_build_object('connectorId', connector_id, 'last4', last4) order by connector_id)
      from public.member_credentials
      where owner_id = uid
    ), '[]'::jsonb),
    'requests', coalesce((
      select jsonb_agg(item order by item ->> 'createdAt' desc)
      from (
        select jsonb_build_object(
          'id', id,
          'summary', summary,
          'status', status,
          'createdAt', created_at,
          'approvedAt', approved_at
        ) as item
        from public.team_publish_requests
        where owner_id = uid
        order by created_at desc
        limit 8
      ) recent
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.create_publish_request(p_summary text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_team uuid;
  v_summary text := regexp_replace(btrim(coalesce(p_summary, '')), '\s+', ' ', 'g');
  new_id uuid := gen_random_uuid();
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  if char_length(v_summary) < 12 or char_length(v_summary) > 800 then
    raise exception 'El borrador va de 12 a 800 caracteres. Describe el contenido educativo, sin una señal';
  end if;
  v_team := public.ensure_my_team();
  insert into public.team_publish_requests (id, team_id, owner_id, summary)
  values (new_id, v_team, uid, v_summary);
  return new_id;
end;
$$;

create or replace function public.decide_publish_request(p_id uuid, p_approve boolean, p_ack boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_status text;
begin
  if uid is null then
    raise exception 'Necesitas entrar a tu cuenta';
  end if;
  select status into v_status
  from public.team_publish_requests
  where id = p_id and owner_id = uid;
  if not found then
    raise exception 'No encontramos ese borrador';
  end if;
  if v_status <> 'pendiente' then
    raise exception 'Ese envío ya no está pendiente';
  end if;
  if p_approve and p_ack is not true then
    raise exception 'Tienes que marcar que apruebas este envío';
  end if;
  update public.team_publish_requests
    set status = case when p_approve then 'aprobado' else 'rechazado' end,
        approved_at = case when p_approve then now() else null end
    where id = p_id and owner_id = uid;
end;
$$;

-- El secreto sale solo hacia el servidor (service_role), nunca hacia el navegador.
create or replace function public.read_member_secret(p_owner uuid, p_connector text)
returns text
language plpgsql
security definer
set search_path = public, vault
as $$
declare
  v_id uuid;
  v_secret text;
begin
  if not public.is_service_role() then
    raise exception 'Solo el servidor puede leer credenciales';
  end if;
  if not public.team_connector_allowed(p_connector) then
    return null;
  end if;
  select vault_secret_id into v_id
  from public.member_credentials
  where owner_id = p_owner and connector_id = p_connector;
  if v_id is null then
    return null;
  end if;
  select decrypted_secret into v_secret
  from vault.decrypted_secrets
  where id = v_id;
  return v_secret;
end;
$$;

-- ---------------------------------------------------------------------------
-- RLS. Ni select de member_credentials para el cliente: el estado sale del RPC.
-- ---------------------------------------------------------------------------

alter table public.teams enable row level security;
alter table public.team_members_roles enable row level security;
alter table public.member_credentials enable row level security;
alter table public.team_publish_requests enable row level security;

create policy teams_owner_read on public.teams
  for select using (auth.uid() = owner_id);
create policy team_roles_owner_read on public.team_members_roles
  for select using (auth.uid() = owner_id);
create policy team_publish_owner_read on public.team_publish_requests
  for select using (auth.uid() = owner_id);

-- member_credentials no tiene política de select ni grant al cliente.

revoke all on function public.team_connector_allowed(text) from public, anon, authenticated;
revoke all on function public.team_connector_fits(text, text) from public, anon, authenticated;
revoke all on function public.ensure_my_team() from public, anon, authenticated;
revoke all on function public.set_team_role(text, text) from public, anon, authenticated;
revoke all on function public.save_member_credential(text, text) from public, anon, authenticated;
revoke all on function public.my_team_state() from public, anon, authenticated;
revoke all on function public.create_publish_request(text) from public, anon, authenticated;
revoke all on function public.decide_publish_request(uuid, boolean, boolean) from public, anon, authenticated;
revoke all on function public.read_member_secret(uuid, text) from public, anon, authenticated;

grant execute on function public.set_team_role(text, text) to authenticated;
grant execute on function public.save_member_credential(text, text) to authenticated;
grant execute on function public.my_team_state() to authenticated;
grant execute on function public.create_publish_request(text) to authenticated;
grant execute on function public.decide_publish_request(uuid, boolean, boolean) to authenticated;
grant execute on function public.read_member_secret(uuid, text) to service_role;

grant select on public.teams, public.team_members_roles, public.team_publish_requests to authenticated;
-- Sin grant de select/insert/update/delete sobre member_credentials.
