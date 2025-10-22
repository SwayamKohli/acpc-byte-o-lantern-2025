# Supabase Schema

All database tables for the Byte-O-Lantern event use the `byteo_` prefix to prevent conflicts with previous Club Events tables.

---

## 1. Extension

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
```

---

## 2. Table: `byteo_teams`

Stores registered team credentials and basic details.

```sql
CREATE TABLE public.byteo_teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id TEXT NOT NULL UNIQUE,
  team_name TEXT,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_verified BOOLEAN DEFAULT false
);
```

---

## 3. Table: `byteo_questions`

Holds all event questions grouped by round with metadata for validation and scoring.

```sql
CREATE TABLE public.byteo_questions (
  id INT PRIMARY KEY,
  round INT NOT NULL CHECK (round BETWEEN 1 AND 3),
  question_text TEXT NOT NULL,
  media_url TEXT,
  correct_answer TEXT NOT NULL,
  answer_type TEXT NOT NULL CHECK (answer_type IN ('text', 'sequence', 'path', 'array')),
  validation_rule JSONB,
  marks INT DEFAULT 10,
  penalty INT DEFAULT 2,
  order_index INT NOT NULL,
  is_active BOOLEAN DEFAULT true
);
```

---

## 4. Table: `byteo_submissions`

Tracks every submission made by each team for each question.

```sql
CREATE TABLE public.byteo_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id TEXT NOT NULL,
  question_id INT NOT NULL,
  submitted_answer TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  attempt_number INT DEFAULT 1,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 5. Table: `byteo_event_state`

Stores each team’s current round and progress through the event.

```sql
CREATE TABLE public.byteo_event_state (
  team_id TEXT PRIMARY KEY,
  current_round INT DEFAULT 1 CHECK (current_round BETWEEN 1 AND 3),
  current_question_index INT DEFAULT 0,
  event_started_at TIMESTAMPTZ,
  event_completed_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true
);
```

---

## 6. Table: `byteo_final_results`

Records the final score, time, and ranking for each team.

```sql
CREATE TABLE public.byteo_final_results (
  team_id TEXT PRIMARY KEY,
  total_score INT DEFAULT 0,
  total_time_sec INT,
  wrong_attempts INT DEFAULT 0,
  rank INT,
  completed_at TIMESTAMPTZ,
  is_disqualified BOOLEAN DEFAULT false,
  manual_score_adjustment INT DEFAULT 0
);
```

---

## 7. Table: `byteo_bonus_questions` (Optional)

Holds optional bonus questions for tie-breakers or special rounds.

```sql
CREATE TABLE public.byteo_bonus_questions (
  id INT PRIMARY KEY,
  question_text TEXT NOT NULL,
  correct_answer TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true
);
```

---

## 8. Table: `byteo_event_config`

Stores global event configuration such as start time and activation flag.

```sql
CREATE TABLE IF NOT EXISTS public.byteo_event_config (
  id INT PRIMARY KEY DEFAULT 1,
  event_start_time TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT true
);

INSERT INTO public.byteo_event_config (event_start_time)
VALUES ('2025-10-30 09:00:00 UTC')
ON CONFLICT (id) DO UPDATE SET event_start_time = EXCLUDED.event_start_time;
```

---

## Notes

* All timestamps use `TIMESTAMPTZ` for timezone safety.
* `CHECK` constraints ensure valid round numbers and answer types.
* Default values maintain consistency for event flow.
* Each `byteo_` table is isolated for easier RLS policy setup and auditing.

---

````markdown
Schema Version: Phase-5 (#45)
Last Updated: October 2025
````