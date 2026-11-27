-- Painel de agendamentos: terapeutas, clientes, agendamentos e equipe.
-- Rodar no Supabase em SQL Editor (ou `supabase db push`).

create extension if not exists btree_gist;

-- ---------------------------------------------------------------------------
-- Terapeutas
-- ---------------------------------------------------------------------------
create table public.therapists (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  aliases text[] not null default '{}',
  role_pt text not null default 'Massoterapeuta',
  role_en text not null default 'Massage therapist',
  bio_pt text[] not null default '{}',
  bio_en text[] not null default '{}',
  techniques_pt text[] not null default '{}',
  techniques_en text[] not null default '{}',
  photo_url text,
  work_photo_url text,
  instagram_url text,
  instagram_handle text,
  -- Agenda do Google compartilhada como livre/ocupado (opcional).
  calendar_id text,
  deposit_url text,
  deposit_amount numeric(10, 2),
  session_minutes integer not null default 60 check (session_minutes between 15 and 480),
  -- Chave = dia da semana (0 = domingo). null = sem atendimento.
  working_hours jsonb not null default '{
    "0": null,
    "1": ["09:00", "19:00"],
    "2": ["09:00", "19:00"],
    "3": ["09:00", "19:00"],
    "4": ["09:00", "19:00"],
    "5": ["09:00", "19:00"],
    "6": ["09:00", "14:00"]
  }'::jsonb,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Clientes
-- ---------------------------------------------------------------------------
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  -- Sempre em minusculas (o Worker e o painel normalizam), para o upsert por e-mail.
  email text unique check (email = lower(email)),
  phone text,
  source text,
  plan text not null default 'avulso' check (plan in ('avulso', 'mensal')),
  -- Observacoes internas. Nao registrar dado de saude.
  notes text,
  locale text not null default 'pt',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index clients_name_idx on public.clients using gin (to_tsvector('simple', name));

-- ---------------------------------------------------------------------------
-- Agendamentos
-- ---------------------------------------------------------------------------
-- requested       pedido fora da agenda, aguarda aprovacao
-- pending_deposit horario reservado, aguardando o sinal
-- confirmed       sinal pago
-- completed       atendimento realizado
-- cancelled       cancelado
-- no_show         nao compareceu
-- expired         reserva vencida sem pagamento do sinal
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete restrict,
  therapist_id uuid not null references public.therapists (id) on delete restrict,
  status text not null default 'requested'
    check (status in ('requested', 'pending_deposit', 'confirmed', 'completed', 'cancelled', 'no_show', 'expired')),
  source text not null default 'admin' check (source in ('site_slot', 'site_request', 'admin')),
  starts_at timestamptz,
  ends_at timestamptz,
  requested_date date,
  requested_period text,
  message text,
  deposit_amount numeric(10, 2),
  deposit_paid_at timestamptz,
  -- Reserva do site sem sinal pago vence aqui. null = nao vence.
  hold_expires_at timestamptz,
  price numeric(10, 2),
  internal_notes text,
  locale text not null default 'pt',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or ends_at > starts_at),
  check (status in ('requested', 'cancelled', 'expired') or starts_at is not null),
  -- Dois agendamentos ativos nunca ocupam o mesmo horario do mesmo terapeuta.
  constraint bookings_no_overlap exclude using gist (
    therapist_id with =,
    tstzrange(starts_at, ends_at) with &&
  ) where (status in ('pending_deposit', 'confirmed') and starts_at is not null)
);

create index bookings_therapist_starts_idx on public.bookings (therapist_id, starts_at);
create index bookings_status_idx on public.bookings (status);
create index bookings_client_idx on public.bookings (client_id);

-- ---------------------------------------------------------------------------
-- Equipe (quem entra no painel)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  -- pending: cadastrado, sem acesso ate um admin liberar.
  role text not null default 'pending' check (role in ('admin', 'therapist', 'pending')),
  therapist_id uuid references public.therapists (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- updated_at automatico
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger therapists_touch before update on public.therapists
  for each row execute function public.touch_updated_at();
create trigger clients_touch before update on public.clients
  for each row execute function public.touch_updated_at();
create trigger bookings_touch before update on public.bookings
  for each row execute function public.touch_updated_at();

-- Todo usuario novo do Supabase Auth ganha um perfil sem acesso.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Funcoes usadas nas regras de acesso
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.current_therapist_id()
returns uuid language sql stable security definer set search_path = public as $$
  select therapist_id from public.profiles where id = auth.uid() and role = 'therapist';
$$;

create or replace function public.has_panel_access()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'therapist'));
$$;

-- ---------------------------------------------------------------------------
-- Regras de acesso (RLS)
-- ---------------------------------------------------------------------------
alter table public.therapists enable row level security;
alter table public.clients enable row level security;
alter table public.bookings enable row level security;
alter table public.profiles enable row level security;

-- Terapeutas: o site (anonimo) le so os ativos e so as colunas publicas,
-- para gerar as paginas no build. A agenda do Google nao sai daqui.
revoke select on public.therapists from anon;
grant select (
  id, slug, name, aliases, role_pt, role_en, bio_pt, bio_en, techniques_pt, techniques_en,
  photo_url, work_photo_url, instagram_url, instagram_handle, deposit_url, active, sort_order
) on public.therapists to anon;

create policy "site le terapeutas ativos" on public.therapists
  for select to anon using (active);
create policy "equipe le terapeutas" on public.therapists
  for select to authenticated using (public.has_panel_access());
create policy "admin gerencia terapeutas" on public.therapists
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Clientes: admin ve todos; terapeuta ve quem ja agendou com ele.
create policy "admin gerencia clientes" on public.clients
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "terapeuta le seus clientes" on public.clients
  for select to authenticated using (
    exists (
      select 1 from public.bookings b
      where b.client_id = clients.id and b.therapist_id = public.current_therapist_id()
    )
  );

-- Agendamentos: admin ve todos; terapeuta ve e atualiza os seus.
create policy "admin gerencia agendamentos" on public.bookings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "terapeuta le seus agendamentos" on public.bookings
  for select to authenticated using (therapist_id = public.current_therapist_id());
create policy "terapeuta atualiza seus agendamentos" on public.bookings
  for update to authenticated
  using (therapist_id = public.current_therapist_id())
  with check (therapist_id = public.current_therapist_id());

-- Equipe: cada um ve o proprio perfil; admin ve e edita todos.
create policy "le o proprio perfil" on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_admin());
create policy "admin edita perfis" on public.profiles
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Fotos dos terapeutas (Storage)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('terapeutas', 'terapeutas', true)
on conflict (id) do nothing;

create policy "admin envia fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'terapeutas' and public.is_admin());
create policy "admin troca fotos" on storage.objects
  for update to authenticated using (bucket_id = 'terapeutas' and public.is_admin());
create policy "admin apaga fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'terapeutas' and public.is_admin());

-- ---------------------------------------------------------------------------
-- Terapeutas atuais
-- ---------------------------------------------------------------------------
insert into public.therapists
  (slug, name, aliases, role_pt, role_en, bio_pt, bio_en, techniques_pt, techniques_en, photo_url, work_photo_url, instagram_url, instagram_handle, sort_order)
values
  (
    'renato', 'Renato Pires', array['Renato'],
    'Massoterapeuta e fundador', 'Massage therapist and founder',
    array[
      'Sou carioca, tenho 37 anos e sou massoterapeuta em Ipanema.',
      'Criei meu próprio método de massagem unindo Lomi Lomi, Deep Tissue e Thai Massage. Depois, passei a ensinar esse método em cursos.',
      'Fiz diversas formações internacionais em massagem na Tailândia. Também participei de competições internacionais de massagem e subi ao pódio duas vezes.',
      'Mesmo depois de mais de 10 mil horas de prática, todas as minhas sessões começam da mesma forma: escutando você.'
    ],
    array[
      'I am from Rio, I am 37, and I work as a massage therapist in Ipanema.',
      'I created my own massage method combining Lomi Lomi, deep tissue and Thai massage. Later, I began teaching that method in courses.',
      'I trained internationally in Thailand and competed in international massage competitions, reaching the podium twice.',
      'Even after more than 10,000 hours of practice, every session still starts the same way: by listening to you.'
    ],
    array['Lomi Malie Reset', 'Aloha Sabai Experience', 'Therapeutic Power Flow', 'Deep Tissue', 'Thai Massage'],
    array['Lomi Malie Reset', 'Aloha Sabai Experience', 'Therapeutic Power Flow', 'Deep tissue', 'Thai massage'],
    '/images/terapeutas/renato.jpg', '/images/terapeutas/renato-atendimento.jpg',
    'https://instagram.com/renatomassagem', '@renatomassagem', 1
  ),
  (
    'myrian', 'Myrian Lemos', array['Myrian', 'Miriam', 'Myriam', 'Mirian'],
    'Massoterapeuta desde 2003', 'Massage therapist since 2003',
    array[
      'Myrian trabalha com uma abordagem acolhedora e cuidadosa, unindo técnicas relaxantes e terapêuticas com pressão de leve a moderada.',
      'Ao longo de mais de 20 anos de experiência, especializou-se em Shiatsu, Deep Tissue e Thai Massage, aprofundando seu trabalho com profissionais como Sebastian Valla e Renato Pires.',
      'Também atuou em clínica de reprodução humana, levando a massagem como forma de relaxamento e acolhimento em momentos de maior sensibilidade.',
      'Para Myrian, o toque é uma forma de cuidado. Seu trabalho busca proporcionar mais leveza, relaxamento e bem-estar ao corpo.',
      'Fora da sala de massagem, gosta de pedalar e estar próxima à natureza e às montanhas do Alto da Boa Vista.'
    ],
    array[
      'Myrian works with a warm, attentive approach, combining relaxing and therapeutic techniques with light to moderate pressure.',
      'Over more than 20 years of experience, she has specialised in Shiatsu, Deep Tissue and Thai Massage, deepening her work with practitioners such as Sebastian Valla and Renato Pires.',
      'She has also worked at a fertility clinic, bringing massage as a source of relaxation and comfort at especially sensitive moments.',
      'For Myrian, touch is a form of care. Her work aims to bring more lightness, relaxation and wellbeing to the body.',
      'Outside the massage room, she enjoys cycling and being close to nature and the mountains of Alto da Boa Vista.'
    ],
    array['Shiatsu', 'Deep Tissue', 'Thai Massage'],
    array['Shiatsu', 'Deep tissue', 'Thai massage'],
    '/images/terapeutas/myrian.jpg', '/images/terapeutas/myrian-atendimento.jpg',
    null, null, 2
  );

-- Depois de criar o seu usuario em Authentication > Users, libere o acesso de admin:
--   update public.profiles set role = 'admin' where email = 'seu@email.com';
