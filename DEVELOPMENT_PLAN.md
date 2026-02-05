Development Plan — Corrected Order (Step-by-step)

Goal: Implement features in the order that minimizes coupling and enables incremental releases.

1) Habit creation concept (MVP)
- Deliverables:
  - DB: `Habit` model fields (id, userId, title, category, color, icon, createdAt, deleted)
  - UI: `Add Habit` form (title, repeat type, time, reminders toggle)
  - API: `POST /habits`, `GET /habits`, `PUT /habits/:id`, `DELETE /habits/:id`
- Notes: Keep schedule flexible (daily/weekly/custom) but saved as a recurrence rule string for later parsing.

2) Daily completion tracking (single status per day)
- Deliverables:
  - DB: `HabitLog` model (habitId, userId, date (YYYY-MM-DD), status: done/not_done/skipped, timeRecorded, method, revisionId)
  - API: `POST /logs` (create/update), `GET /logs?start=&end=&habitId=`
  - UX: tappable checkbox on `Home` to toggle status; optimistic update + Undo toast (5s)
- Rules enforced: Exactly one `HabitLog` per habit+date; default = not_done when no record exists.

3) View history / Calendar
- Deliverables:
  - UI: `CalendarGrid` with dots (completed/skipped/missed), day modal showing that day's `HabitLog` entries
  - API/UI: `GET /logs` endpoint supports range queries; support `includeRevisions=true` when requested
- Notes: Allow tap -> day details -> edit (see rules about editing older than 7 days confirmation).

4) Progress calculation
- Deliverables:
  - Backend: aggregation endpoints for ranges (e.g., `GET /stats?start=&end=`) returning completion% and streaks
  - UI: `Progress` screen with toggles for 7/30/90-day, main percentage card, small charts (bar/line)
- Implementation details: compute using `HabitLog` records, treat `skipped` as not done for completion% but show separately in UI.

5) Revisions & audit logs (supporting edits)
- Deliverables:
  - DB/Collection: `Revisions` (revisionId, habitLogId, previousStatus, newStatus, userId, timestamp, source)
  - API: server appends revisions on every `POST /logs` update; `GET /logs` can include `revisions` optionally
- UX: Show "Edited" badge for days with revisions and provide a small history view for a day.

6) Reminders (MVP)
- Deliverables:
  - Fields: `reminderEnabled`, `reminderTime`, `timezone`
  - Local notifications implementation on client
- Future: multi-reminders, snooze, smart windows — scope for later versions.

7) Conflict resolution & multi-device sync
- Deliverables:
  - Last-write-wins by default with visible note; lightweight conflict UI when server detects divergent edits
  - Server stores revisions so auditability is preserved

Mapping to repository (suggested files to modify)
- `models/` : add `HabitLog` and `Revision` models alongside existing `Habit.js` and `HabitLog.js` if present.
- `routes/` : add/update `logs.js` endpoints and `stats.js` aggregation endpoints.
- `controllers/` : implement `logController.js` methods to create/update logs and append revisions.
- `public/js/` : update `api.js` and `app.js` to support toggling, undo toast, calendar view, and progress UI.

Immediate next steps I can take now
- Implement `HabitLog` model + `POST /logs` + basic controller (server-side) and unit test.
- Or scaffold the `Add Habit` UI and wire it to `POST /habits`.

Files created earlier: `DESIGN_SCREENS.md`, `RULES.md`.

If you want, I can start with the `HabitLog` backend (logs API + revision append) — pick one and I'll implement it next.