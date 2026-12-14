# Apple Shortcuts — JARVIS integration plan

Create these manually in the Shortcuts app. Names are exact so they can be used consistently.

## Shortcut 1: JARVIS – Add Reminder
1. Add action: Ask for Input (Text), prompt: “What should I remind you about?”
2. Add action: Add New Reminder; set Title to Provided Input.
3. Optional: add Ask for Input for a due date and set the reminder date.
4. Add action: Show Notification, text: “Reminder added.”
5. Rename shortcut exactly: `JARVIS – Add Reminder`.

## Shortcut 2: JARVIS – Today's Schedule
1. Find Calendar Events where Start Date is today.
2. Sort by Start Date.
3. Use Repeat with Each to collect event titles and times.
4. Show Result with the schedule.
5. Rename exactly: `JARVIS – Today's Schedule`.

## Shortcut 3: JARVIS – Open Legal Workspace
1. Add Open App and select the app or file location you use for legal work.
2. Rename exactly: `JARVIS – Open Legal Workspace`.

## Shortcut 4: JARVIS – Daily Briefing
1. Run `JARVIS – Today's Schedule`.
2. Find Reminders due today.
3. Display the combined results.
4. Rename exactly: `JARVIS – Daily Briefing`.

These shortcuts are separate from the web prototype at this stage. The next integration step is to use supported Shortcuts URL/actions or a native wrapper, with user confirmation for consequential actions.
