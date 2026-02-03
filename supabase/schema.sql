-- Core schema for single-tenant website
-- One website = one Supabase project

create table if not exists public.site_config (
    id uuid primary key default gen_random_uuid(),
    brand_name text not null,
    logo text,
    slogan text,
    tagline text,
    primary_color text,
    secondary_color text,
    hotline text,
    email text,
    address text,
    social_links jsonb default '[]'::jsonb,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

create table if not exists public.categories (
    id uuid primary key default gen_random_uuid(),
    slug text unique not null,
    name text not null,
    description text,
    image_url text,
    sort_order integer default 0,
    seo jsonb default '{}'::jsonb,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

create table if not exists public.products (
    id uuid primary key default gen_random_uuid(),
    slug text unique not null,
    name text not null,
    category_id uuid references public.categories(id) on delete set null,
    price numeric not null,
    gallery jsonb default '[]'::jsonb,
    benefits jsonb default '[]'::jsonb,
    description text,
    nutrition text,
    usage text,
    seo jsonb default '{}'::jsonb,
    status text default 'in_stock',
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

create table if not exists public.pages (
    id uuid primary key default gen_random_uuid(),
    slug text unique not null,
    blocks jsonb default '[]'::jsonb,
    seo jsonb default '{}'::jsonb,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

create table if not exists public.policies (
    id uuid primary key default gen_random_uuid(),
    type text not null,
    content text,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- Ensure missing columns are added when tables already exist
alter table if exists public.site_config
    add column if not exists logo text,
    add column if not exists slogan text,
    add column if not exists tagline text,
    add column if not exists primary_color text,
    add column if not exists secondary_color text,
    add column if not exists hotline text,
    add column if not exists email text,
    add column if not exists address text,
    add column if not exists social_links jsonb default '[]'::jsonb;

alter table if exists public.categories
    add column if not exists description text,
    add column if not exists image_url text,
    add column if not exists sort_order integer default 0,
    add column if not exists seo jsonb default '{}'::jsonb;

alter table if exists public.products
    add column if not exists category_id uuid references public.categories(id) on delete set null,
    add column if not exists gallery jsonb default '[]'::jsonb,
    add column if not exists benefits jsonb default '[]'::jsonb,
    add column if not exists description text,
    add column if not exists nutrition text,
    add column if not exists usage text,
    add column if not exists seo jsonb default '{}'::jsonb,
    add column if not exists status text default 'in_stock';

alter table if exists public.pages
    add column if not exists blocks jsonb default '[]'::jsonb,
    add column if not exists seo jsonb default '{}'::jsonb;

alter table if exists public.policies
    add column if not exists content text;

create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists policies_type_idx on public.policies(type);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists site_config_updated_at on public.site_config;
create trigger site_config_updated_at
before update on public.site_config
for each row execute procedure public.set_updated_at();

drop trigger if exists categories_updated_at on public.categories;
create trigger categories_updated_at
before update on public.categories
for each row execute procedure public.set_updated_at();

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at
before update on public.products
for each row execute procedure public.set_updated_at();

drop trigger if exists pages_updated_at on public.pages;
create trigger pages_updated_at
before update on public.pages
for each row execute procedure public.set_updated_at();

drop trigger if exists policies_updated_at on public.policies;
create trigger policies_updated_at
before update on public.policies
for each row execute procedure public.set_updated_at();
