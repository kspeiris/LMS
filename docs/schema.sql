-- Legacy PostgreSQL schema (no longer used)

create table departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  department_id uuid references departments(id)
);

create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  role text not null check (role in ('admin', 'instructor', 'learner', 'manager')),
  status text not null default 'active',
  password_hash text not null,
  department_id uuid references departments(id),
  manager_id uuid references users(id),
  created_at timestamptz not null default now()
);

create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  status text not null default 'draft',
  created_by uuid references users(id),
  created_at timestamptz not null default now()
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  title text not null,
  content text,
  sort_order int not null default 0
);

create table enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  status text not null default 'active',
  due_date date,
  enrolled_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  title text not null,
  pass_mark int not null default 70
);

create table quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references quizzes(id) on delete cascade,
  prompt text not null,
  options jsonb not null,
  correct_index int not null
);

create table quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references quizzes(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  score int not null,
  passed boolean not null,
  attempted_at timestamptz not null default now()
);

create table progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  percent_complete int not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  score int,
  issued_at timestamptz not null default now(),
  expires_at timestamptz
);

create table compliance_rules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  role text,
  department_id uuid references departments(id),
  due_days int default 30
);

create table badges (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text
);

create table user_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  badge_id uuid not null references badges(id) on delete cascade,
  awarded_at timestamptz not null default now()
);

create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  created_at timestamptz not null default now()
);
