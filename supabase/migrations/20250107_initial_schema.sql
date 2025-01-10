-- Initial Schema Migration for AI Chat Application
-- This migration sets up the core database structure for a secure, multi-user chat application
-- with support for AI-assisted conversations.

-- Enable Supabase Authentication and Row Level Security (RLS)
-- Note: The auth.users table is automatically created and managed by Supabase

-- Enable authentication and RLS
-- Note: auth.users table is automatically created by Supabase

-- Users Table
-- Stores extended user profile information, linked to Supabase auth.users
-- Contains: basic profile info, avatar, and audit timestamps
create table public.users (
  id uuid references auth.users on delete cascade not null primary key,  -- Links to Supabase auth user
  email text not null unique,                                           -- User's email address
  full_name text,                                                       -- Optional full name
  avatar_url text,                                                      -- Optional avatar image URL
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Ensures email follows standard format
  constraint email_validation check (email ~* '^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$')
);

-- Chats Table
-- Represents individual chat sessions between users and the AI
-- Each chat can contain multiple messages
create table public.chats (
  id uuid default gen_random_uuid() primary key not null,               -- Unique chat identifier
  user_id uuid references public.users(id) on delete cascade not null,  -- Owner of the chat
  title text not null default 'New Chat',                              -- Chat title, defaults to 'New Chat'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Messages Table
-- Stores individual messages within a chat
-- Includes both user inputs and AI responses
create table public.messages (
  id uuid default gen_random_uuid() primary key not null,               -- Unique message identifier
  chat_id uuid references public.chats(id) on delete cascade not null,  -- Associated chat
  role text not null check (role in ('user', 'assistant')),            -- Message sender type
  content text not null,                                               -- Message content
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  tokens_used integer                                                   -- Tracks token usage for AI responses
);

-- Security Configuration
-- Enable Row Level Security (RLS) on all tables
-- This ensures data access is controlled at the row level

-- Enable Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.chats enable row level security;
alter table public.messages enable row level security;

-- Row Level Security Policies
-- These policies define who can perform what actions on which rows

-- Users Table Policies
create policy "Users can view own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

-- Chats Table Policies
-- Ensures users can only access their own chats
create policy "Users can view own chats"
  on public.chats for select
  using (auth.uid() = user_id);

create policy "Users can insert own chats"
  on public.chats for insert
  with check (auth.uid() = user_id);

create policy "Users can update own chats"
  on public.chats for update
  using (auth.uid() = user_id);

create policy "Users can delete own chats"
  on public.chats for delete
  using (auth.uid() = user_id);

-- Messages Table Policies
-- Ensures users can only access messages from their own chats
create policy "Users can view messages from own chats"
  on public.messages for select
  using (
    exists (
      select 1 from public.chats
      where chats.id = messages.chat_id
      and chats.user_id = auth.uid()
    )
  );

create policy "Users can insert messages to own chats"
  on public.messages for insert
  with check (
    exists (
      select 1 from public.chats
      where chats.id = messages.chat_id
      and chats.user_id = auth.uid()
    )
  );

create policy "Users can update messages in own chats"
  on public.messages for update
  using (
    exists (
      select 1 from public.chats
      where chats.id = messages.chat_id
      and chats.user_id = auth.uid()
    )
  );

-- Database Functions
-- Automatically update the updated_at timestamp when records are modified
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security definer
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- Triggers for Automatic Timestamp Updates
-- Automatically updates updated_at when records are modified
create trigger handle_updated_at
  before update on public.users
  for each row
  execute function public.handle_updated_at();

create trigger handle_updated_at
  before update on public.chats
  for each row
  execute function public.handle_updated_at();

create trigger handle_updated_at
  before update on public.messages
  for each row
  execute function public.handle_updated_at();

-- Performance Optimization
-- Indexes for frequently queried columns to improve query performance
create index chats_user_id_idx on public.chats(user_id);      -- Optimize queries filtering by user_id
create index messages_chat_id_idx on public.messages(chat_id); -- Optimize queries filtering by chat_id
create index users_email_idx on public.users(email);          -- Optimize email lookups
