-- ============================================================================
-- Hezii_P Forex Academy — Supabase Database Schema & Row Level Security (RLS)
-- Paste this entire script into your Supabase SQL Editor and click "Run".
-- ============================================================================

-- 1. PROFILES (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  approved boolean not null default false,
  enrolled_courses text[] not null default array['beginner']::text[],
  referral_code text unique,
  referral_count integer not null default 0,
  affiliate_earnings_usd numeric(10, 2) not null default 0,
  created_at timestamptz not null default now()
);

-- Automatically create a profile row whenever a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone, referral_code)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    'HEZII-' || upper(substr(replace(new.id::text, '-', ''), 1, 6))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Helper function to check admin role safely
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. COURSES
create table if not exists public.courses (
  id text primary key,
  code text not null,
  title text not null,
  module_range text not null,
  lesson_range text not null,
  lesson_count integer not null default 0,
  duration text not null,
  price text not null,
  price_usd numeric(10, 2) not null default 0,
  summary text not null,
  overview text not null,
  requirements jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  modules jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 3. COURSE VIDEOS
create table if not exists public.course_videos (
  id text primary key,
  level_id text not null,
  title text not null,
  module text not null,
  duration text not null,
  instructor text not null,
  video_url text default '',
  created_at timestamptz not null default now()
);

-- 4. LESSON PROGRESS
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_number integer not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_number)
);

-- 5. BLOG POSTS
create table if not exists public.blog_posts (
  id text primary key,
  title text not null,
  category text not null,
  author text not null,
  published_date text not null,
  read_time text not null,
  excerpt text not null,
  content jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 6. EVENTS
create table if not exists public.events (
  id text primary key,
  title text not null,
  event_date text not null,
  iso_date timestamptz not null,
  location text not null,
  category text not null,
  status text not null default 'upcoming' check (status in ('upcoming', 'past')),
  price text not null default 'Free',
  price_usd numeric(10, 2) not null default 0,
  seats_total integer not null default 250,
  seats_remaining integer not null default 250,
  summary text not null,
  created_at timestamptz not null default now()
);

-- 7. GALLERY ITEMS
create table if not exists public.gallery_items (
  id text primary key,
  title text not null,
  category text not null,
  item_date text not null,
  caption text not null,
  image_url text default '',
  gradient text not null default 'from-[#062C1E] via-[#0F5239] to-[#10B981]',
  created_at timestamptz not null default now()
);

-- 8. NOTIFICATIONS
create table if not exists public.notifications (
  id text primary key,
  title text not null,
  message text not null,
  type text not null default 'announcement',
  created_at timestamptz not null default now()
);

-- 9. PAYMENTS
create table if not exists public.payments (
  id text primary key,
  user_id uuid references auth.users (id) on delete set null,
  user_name text not null,
  user_email text not null,
  item_title text not null,
  category text not null,
  amount_usd numeric(10, 2) not null,
  method text not null,
  status text not null default 'Confirmed' check (status in ('Confirmed', 'Pending')),
  reference text not null,
  created_at timestamptz not null default now()
);

-- 10. EVENT TICKETS (QR Attendance)
create table if not exists public.event_tickets (
  id text primary key,
  event_id text not null,
  event_title text not null,
  event_date text not null,
  event_location text not null,
  user_id uuid references auth.users (id) on delete set null,
  attendee_name text not null,
  attendee_email text not null,
  qr_payload text not null,
  checked_in boolean not null default false,
  issued_at timestamptz not null default now()
);

-- 11. CERTIFICATES (Public Verification Registry)
create table if not exists public.certificates (
  id text primary key,
  student_name text not null,
  course_title text not null,
  issue_date text not null,
  grade text not null,
  status text not null default 'Verified' check (status in ('Verified', 'Revoked')),
  created_at timestamptz not null default now()
);

-- 12. CONTACT MESSAGES & NEWSLETTER SUBSCRIBERS
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.course_videos enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.blog_posts enable row level security;
alter table public.events enable row level security;
alter table public.gallery_items enable row level security;
alter table public.notifications enable row level security;
alter table public.payments enable row level security;
alter table public.event_tickets enable row level security;
alter table public.certificates enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public read policies for catalog & public content
create policy "Public read courses" on public.courses for select using (true);
create policy "Public read course_videos" on public.course_videos for select using (true);
create policy "Public read blog_posts" on public.blog_posts for select using (true);
create policy "Public read events" on public.events for select using (true);
create policy "Public read gallery_items" on public.gallery_items for select using (true);
create policy "Public read notifications" on public.notifications for select using (true);
create policy "Public read certificates" on public.certificates for select using (true);

-- Profiles policies
create policy "Users view own profile or admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Users update own profile or admin" on public.profiles
  for update using (auth.uid() = id or public.is_admin());

-- Lesson progress policies
create policy "Users manage own progress" on public.lesson_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Payments & Tickets policies (allow checkout & viewing own records)
create policy "Insert payments" on public.payments for insert with check (true);
create policy "Read own payments or admin" on public.payments
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Admin update payments" on public.payments
  for update using (public.is_admin());

create policy "Insert tickets" on public.event_tickets for insert with check (true);
create policy "Read own tickets or admin" on public.event_tickets
  for select using (auth.uid() = user_id or public.is_admin());

-- Contact & Newsletter public insert
create policy "Public insert contact_messages" on public.contact_messages
  for insert with check (true);
create policy "Admin read contact_messages" on public.contact_messages
  for select using (public.is_admin());

create policy "Public insert newsletter" on public.newsletter_subscribers
  for insert with check (true);

-- Admin write policies for content tables
create policy "Admin manage courses" on public.courses
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage videos" on public.course_videos
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage blog" on public.blog_posts
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage events" on public.events
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage gallery" on public.gallery_items
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage notifications" on public.notifications
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage certificates" on public.certificates
  for all using (public.is_admin()) with check (public.is_admin());
