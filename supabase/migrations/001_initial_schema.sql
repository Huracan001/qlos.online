-- QLOS initial schema, RLS, storage, and city seed

create extension if not exists "pgcrypto";

-- Cities
create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  city_id uuid not null references public.cities(id) on delete restrict,
  age integer not null check (age >= 18 and age <= 99),
  height text not null,
  languages text[] not null default '{}',
  price numeric(12, 2) not null default 0,
  availability text not null default 'available'
    check (availability in ('available', 'busy', 'unavailable')),
  featured boolean not null default false,
  cover_image text,
  gallery text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_city_id_idx on public.products(city_id);
create index if not exists products_featured_idx on public.products(featured);

-- Quote requests
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  city text not null,
  days text not null check (days in ('1','2','3','4','5','6','7','more_than_7')),
  customer_name text not null,
  whatsapp text not null,
  comments text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists quote_requests_status_idx on public.quote_requests(status);
create index if not exists quote_requests_created_at_idx on public.quote_requests(created_at desc);

-- Admin users (maps to auth.users)
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

-- Helper: is admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users au where au.id = auth.uid()
  );
$$;

-- Seed cities
insert into public.cities (name, slug) values
  ('Cochabamba', 'cochabamba'),
  ('La Paz', 'la-paz'),
  ('Santa Cruz', 'santa-cruz'),
  ('Oruro', 'oruro'),
  ('Sucre', 'sucre'),
  ('Tarija', 'tarija'),
  ('Potosí', 'potosi'),
  ('Beni', 'beni'),
  ('Pando', 'pando')
on conflict (name) do nothing;

-- RLS
alter table public.cities enable row level security;
alter table public.products enable row level security;
alter table public.quote_requests enable row level security;
alter table public.admin_users enable row level security;

-- Cities policies
create policy "cities_public_read"
  on public.cities for select
  using (true);

create policy "cities_admin_all"
  on public.cities for all
  using (public.is_admin())
  with check (public.is_admin());

-- Products policies
create policy "products_public_read"
  on public.products for select
  using (true);

create policy "products_admin_insert"
  on public.products for insert
  with check (public.is_admin());

create policy "products_admin_update"
  on public.products for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "products_admin_delete"
  on public.products for delete
  using (public.is_admin());

-- Quote requests
create policy "quote_requests_public_insert"
  on public.quote_requests for insert
  with check (true);

create policy "quote_requests_admin_select"
  on public.quote_requests for select
  using (public.is_admin());

create policy "quote_requests_admin_update"
  on public.quote_requests for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "quote_requests_admin_delete"
  on public.quote_requests for delete
  using (public.is_admin());

-- Admin users: admins can read themselves / list
create policy "admin_users_self_or_admin_read"
  on public.admin_users for select
  using (auth.uid() = id or public.is_admin());

-- Storage bucket
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

create policy "product_images_public_read"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "product_images_admin_insert"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and public.is_admin());

create policy "product_images_admin_update"
  on storage.objects for update
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());

create policy "product_images_admin_delete"
  on storage.objects for delete
  using (bucket_id = 'product-images' and public.is_admin());
