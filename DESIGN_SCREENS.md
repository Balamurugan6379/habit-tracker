App Screens — Design and Wireframes

1) Home (Today)
- Purpose: Show today's habits and quick controls to mark complete, snooze, or skip.
- Key elements: date header, progress ring, habit list (name, time, streak, checkbox), FAB to add habit, quick filters (all/today/due).

ASCII wireframe:
[Header] Today • Tue, Jan 31         (progress 65%)
-------------------------------------------------
• Morning Run        7:00 AM   [ ]   3d streak
  - Repeat: Daily • Duration: 30m
• Read (30m)         8:00 AM   [x]   5d streak
• Meditate           9:00 AM   [ ]   1d streak
-------------------------------------------------
[ + Add Habit ]   [Calendar]   [Progress]


2) Add Habit
- Purpose: Create or edit a habit with schedule and reminders.
- Key elements: title input, category, frequency (daily/weekly/custom), time(s), reminder toggle, duration/target, color/icon, save/cancel.

ASCII wireframe:
[Add Habit]
Title: ______________________
Category: [Health v]
Repeat: [Daily v]  Time: [07:00 AM]
Reminders: (o) On   [ + Add reminder ]
Target: 30 minutes / 5x week
[ Save ]   [ Cancel ]


3) History / Calendar View
- Purpose: See past completions, missed days, and drill into logs.
- Key elements: month calendar with colored dots, weekly list, filter by habit, export CSV, tap day to see logs.

ASCII wireframe:
[< Jan 2026 >]
Sun Mon Tue Wed Thu Fri Sat
   1   2   3  4•  5  6•  7
  8•  9 10 11•12 13 14

Legend: • = completed, x = missed
[Selected day details]
- Morning Run: Completed 07:03
- Meditate: Missed


4) Progress (Stats)
- Purpose: Visualize adherence and streaks with charts and percentage summaries.
- Key elements: 7/30/90-day toggle, completion % (big), streak card, bar chart (week), line chart (month), habit breakdown.

ASCII wireframe:
[Progress — 30 days]
Completion 72%   (big)
Streak: 12 days
[ Bar chart of weekly completion ]
Top Habits: Run 85% | Read 60% | Meditate 40%


5) Habit Detail
- Purpose: Show a single habit's settings, history, and edit options.
- Key elements: header with icon/color, stats (completion %, streak), upcoming schedule, edit/delete buttons, historical log list.


6) Onboarding / Auth Screens
- Purpose: Signup, login, and initial setup to import habits or pick template routines.
- Key elements: simple steps: create account, pick categories, enable notifications.


Navigation & Notes
- Primary nav: bottom tab bar with `Home`, `Calendar`, `Progress`, `Settings`.
- Floating Action Button on `Home` to add a habit.
- Habit toggle on list directly marks completion (optimistic UI + undo toast).
- Calendar tap opens day modal; habit tap opens `Habit Detail`.

Exported file: see [DESIGN_SCREENS.md](DESIGN_SCREENS.md#L1) for this document.

Next steps
- Convert wireframes to Figma or PNG mockups.
- Break screens into components: `HabitCard`, `ProgressRing`, `CalendarGrid`, `AddHabitForm`.
- I can generate React/vanilla HTML prototypes for the main screens if you want.
