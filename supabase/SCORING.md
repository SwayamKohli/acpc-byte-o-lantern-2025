# ByteO Final Scoring & Ranking

This document defines the post-event scoring function and how to execute it after all teams have completed the event.

---

## Overview

The final scoring function (`compute_final_results()`) aggregates team performance data from:

- `byteo_submissions`
- `byteo_event_state`
- `byteo_final_results`

It computes ranks based on:
- **Accuracy:** Number of correctly answered questions  
- **Speed:** Total time taken to complete the event  
- **Survivability:** Fewer wrong attempts earn better rankings  

All computed results are written into the `byteo_final_results` table.

---

## How to Use After Event

1. **Wait for all teams to finish**  
   Ensure no active submissions or ongoing rounds remain.

2. **Run the scoring function**  
   In your Supabase SQL Editor, execute:

   ```sql
   SELECT public.compute_final_results();
   ```

3. **Check results**
   Computed data will appear in:

   ```sql
   SELECT * FROM public.byteo_final_results;
   ```

4. **Frontend leaderboard**
   Once verified, the frontend can safely display the `/leaderboard` view.
   Row Level Security (RLS) allows **public read** access to `byteo_final_results`.

---

## Notes

* If you re-run the function, it will **recalculate** ranks and update existing records.
* Ensure the `manual_score_adjustment` column is respected for admin overrides.
* Timestamps and scores are automatically normalized for fair comparison.
* The function will disqualify teams marked with `is_disqualified = true`.

---


**Related Issue:** #49
**Last Updated:** October 2025