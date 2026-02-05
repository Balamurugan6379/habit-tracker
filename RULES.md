App Rules — Status, Editing, and Reminders

1) Status model — Single status per habit per day
- Rule: Each habit has exactly one daily record (a `HabitLog`) keyed by `habitId` + `date`.
- Allowed statuses: `done` or `not_done` (default if no log exists) and optional metadata (`timeRecorded`, `method` e.g., manual/notification).
- Rationale: Prevents conflicting states and keeps the data model simple for analytics (completion% and streaks).

2) Marking behavior (UX rules)
- Tapping a habit on the Home list toggles `done` / `not_done`.
- Provide an immediate toast with Undo for 5 seconds after changes (optimistic UI + undo).
- Provide a `Skip` action that marks the habit as intentionally skipped; `skip` counts as not done for completion% but is visually distinct.

3) Editing past days — policy
- Decision: Allow edits at any time, but keep a full audit trail.
  - Each `HabitLog` change creates a new revision entry with `previousStatus`, `newStatus`, `userId`, and `timestamp`.
  - UI shows an "Edited" badge on days that were changed and an option to view history (recent revisions).
- Soft constraints (UX): Surface a confirmation when editing a day older than 7 days to avoid accidental retroactive changes.
- Rationale: Users need the ability to correct mistakes, but analytics must remain trustworthy — audit logs preserve integrity.

4) Conflict resolution & syncing
- If device/DB conflict occurs (e.g., offline edits), show a lightweight conflict resolution modal listing both versions and let the user choose which to keep; default to `lastWriteWins` with a visible note.
- Server should apply changes as explicit revisions so analytics can reconstruct sequences.

5) Reminders — MVP vs advanced
- MVP (recommended): Support a single daily reminder per habit (time-of-day) with enable/disable and local notifications.
  - Simple fields: `reminderEnabled: boolean`, `reminderTime: HH:MM`, `timezone`.
- Advanced (later): Multiple reminders per habit, snooze options, recurring patterns (e.g., every Mon/Wed/Fri), smart scheduling (windowed reminders), and per-device preferences.
- Rationale: Basic reminders cover the common cases while keeping initial scope small.

6) Edge cases & additional rules
- Deleting a habit: prompt user; on confirm, mark habit `deleted=true` and keep `HabitLog` records for export and historical charts unless user selects "delete logs".
- Timezone handling: store dates in UTC and a date-localized field for the user's timezone to correctly map calendar days.
- Multiple devices: keep server as source-of-truth; client sync merges via revisions and shows conflicts when necessary.
- Export/Immutability: When exporting data for research or snapshot reports, include the revision history to show any retroactive edits.

7) Implementation notes (DB and API)
- DB model suggestion for `HabitLog`:
  - `habitId`, `userId`, `date` (YYYY-MM-DD), `status` (`done`/`not_done`/`skipped`), `timeRecorded`, `method`, `revisionId`.
- Revisions table/collection:
  - `revisionId`, `habitLogId`, `previousStatus`, `newStatus`, `userId`, `timestamp`, `source` (web/mobile/cron).
- API endpoints:
  - `POST /logs` — create or update `HabitLog` (server appends a revision).
  - `GET /logs?start=YYYY-MM-DD&end=YYYY-MM-DD` — return logs with optional `includeRevisions=true`.

8) UX copy and microcopy suggestions
- When editing old days: "You're updating a past entry — this will be recorded in history. Continue?"
- Undo toast: "Marked done — Undo"
- Conflict modal: "We found a conflicting change for this day. Choose which version to keep."

9) Summary (one-liners)
- One daily status per habit (done / not done). No multi-status ambiguity.
- Users may edit past days; edits are audited and visible in history.
- Add simple reminders in MVP; expand reminders later.

If you'd like, I can now:
- Implement the revision model and API endpoints in the repo, or
- Add UI copy and modal mockups for the editing/undo/conflict flows.
