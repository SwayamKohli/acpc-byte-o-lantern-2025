# Byte-o-Lantern: Halloween Hack ‘n Solve

A Halloween-inspired coding adventure by **Amity Competitive Programming Club (ACPC)**.  
Teams solve themed logic puzzles in a spooky, interactive UI — no full code submission required!

> **Participation certificates for all**  
>**Winners get trophies & goodies**  
---

## Local Development

### Prerequisites
- Node.js v18+
- npm
- Supabase account (use existing “Club Events” project)

### Setup
1. Clone repo:
   ```bash
   git clone https://github.com/acpc/byte-o-lantern-2025.git 
   cd byte-o-lantern-2025
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env.local`:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_public_key
   ```
4. Run dev server:
   ```bash
   npm run dev
   ```

---

## Supabase Schema (`byteo_*` tables)

| Table | Purpose |
|------|--------|
| `byteo_teams` | Team credentials (team_id, password_hash) |
| `byteo_questions` | 11 puzzles (5 R1, 3 R2, 3 R3) |
| `byteo_submissions` | All answer attempts |
| `byteo_event_state` | Per-team progress & timer |
| `byteo_final_results` | Final scores, ranks, admin overrides |
| `byteo_bonus_questions` | Post-event trivia |
| `byteo_maintenance` | Toggle event pause |
| `byteo_event_config` | Event start time |

> 🔐 All writes via `SECURITY DEFINER` RPCs. RLS enabled.

---

## Admin Guide

### Access Admin Panel
- Log in with **admin team ID** (e.g., `ADMIN-001`)
- Visit `/admin/questions`, `/admin/teams`, `/admin/results`

### Add Questions
1. Go to `/admin/questions`
2. Fill: `id`, `round`, `order_index`, `question_text`, `correct_answer`, `answer_type`
3. Set `is_active = true`

### Manage Teams
- Add teams manually → auto-generated password shown once
- Mark as `is_verified`

### Post-Event Scoring
1. After event ends, run in Supabase SQL Editor:
   ```sql
   SELECT public.compute_final_results();
   ```
2. View/edit results at `/admin/results`
3. Public leaderboard: `yoursite.pages.dev/leaderboard`

---

## Deployment

- Hosted on **Cloudflare Pages**  
- Auto-deploys from `main` branch  
- Preview deployments for PRs  
- Custom domain optional

---

## Event Details (from Luma)

- **Date**: 30th October 2025  
- **Team Size**: Exactly 2  
- **Registration**: Free (closes 28 Oct, 12 AM IST for outsiders)  
- **Rounds**:  
  1. Spot the Curse  
  2. Spell Sequence  
  3. Ghost Path  

Organised by **ACPC**, Department of IT, ASET, Amity University Noida.
Made by **Swayam Kohli**