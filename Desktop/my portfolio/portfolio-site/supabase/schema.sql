create table if not exists portfolio_content (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  content jsonb not null
);

comment on table portfolio_content is 'Stores portfolio content for the public website and optional admin dashboard.';
