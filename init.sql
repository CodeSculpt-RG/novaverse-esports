create extension if not exists "pgcrypto";

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  game text not null,
  status text not null check (status in ('upcoming', 'live', 'completed', 'cancelled')),
  prize_pool text,
  total_slots text,
  event_date timestamptz,
  event_type text,
  description text,
  note text,
  image_url text,
  registration_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  cover_image_url text,
  category text,
  author text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  logo_url text,
  website_url text,
  description text,
  category text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text,
  full_description text,
  included_items text[] not null default '{}',
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text,
  image_url text,
  expertise text[] not null default '{}',
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_events_updated_at on public.events;
create trigger set_events_updated_at before update on public.events for each row execute function public.set_updated_at();

drop trigger if exists set_blogs_updated_at on public.blogs;
create trigger set_blogs_updated_at before update on public.blogs for each row execute function public.set_updated_at();

drop trigger if exists set_partners_updated_at on public.partners;
create trigger set_partners_updated_at before update on public.partners for each row execute function public.set_updated_at();

drop trigger if exists set_services_updated_at on public.services;
create trigger set_services_updated_at before update on public.services for each row execute function public.set_updated_at();

drop trigger if exists set_team_members_updated_at on public.team_members;
create trigger set_team_members_updated_at before update on public.team_members for each row execute function public.set_updated_at();

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();

alter table public.events enable row level security;
alter table public.blogs enable row level security;
alter table public.partners enable row level security;
alter table public.services enable row level security;
alter table public.team_members enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "Public can read published events" on public.events;
create policy "Public can read published events" on public.events for select to anon, authenticated using (is_published = true);

drop policy if exists "Public can read published blogs" on public.blogs;
create policy "Public can read published blogs" on public.blogs for select to anon, authenticated using (is_published = true);

drop policy if exists "Public can read published partners" on public.partners;
create policy "Public can read published partners" on public.partners for select to anon, authenticated using (is_published = true);

drop policy if exists "Public can read published services" on public.services;
create policy "Public can read published services" on public.services for select to anon, authenticated using (is_published = true);

drop policy if exists "Public can read published team members" on public.team_members;
create policy "Public can read published team members" on public.team_members for select to anon, authenticated using (is_published = true);

drop policy if exists "Public can read settings" on public.site_settings;
create policy "Public can read settings" on public.site_settings for select to anon, authenticated using (true);

insert into public.events (title, slug, game, status, prize_pool, total_slots, event_date, event_type, is_featured, is_published) values
('NovaVerse Legends Arena', 'novaverse-legends-arena', 'BGMI', 'completed', '₹10,000', '250', '2025-02-01', 'Online', true, true),
('Cricket Elite Ultimate Cup', 'cricket-elite-ultimate-cup', 'WCC3', 'completed', '₹5,000', '20', '2025-05-01', 'Online', true, true),
('NovaVerse Weekly Wars', 'novaverse-weekly-wars', 'BGMI', 'completed', '₹5,000', '120', '2025-10-01', 'Online', true, true)
on conflict (slug) do nothing;

insert into public.services (title, slug, short_description, full_description, included_items, display_order, is_published) values
('Curate IP''s', 'curate-ips', 'Build original esports properties, tournament formats, and content franchises.', 'We specialize in creating and nurturing unique esports intellectual properties that resonate with gaming audiences.', array['Tournament Series Creation','Brand Identity Development','Content Franchise Building','Audience Growth Strategies'], 1, true),
('Brand Activation', 'brand-activation', 'Launch authentic gaming campaigns for esports audiences.', 'Transform your brand presence within gaming culture through immersive campaigns and community engagement.', array['In-Game Integrations','Live Event Activations','Influencer Collaborations','Community Campaigns'], 2, true),
('White Label Production', 'white-label-production', 'Deliver professional esports experiences under your own brand identity.', 'NovaVerse provides complete white-label tournament and broadcast production.', array['Full Broadcast Production','Tournament Management','Technical Infrastructure','Event Execution'], 3, true)
on conflict (slug) do nothing;
