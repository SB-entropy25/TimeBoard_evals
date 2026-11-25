# Timeboard

A single-page time tracker for exam prep: run a session clock, get a check-in every 30 minutes while it runs and every 15 minutes when it doesn't, and see where the day went.

## Features
- **Session clock**: pick an activity (Study, PYQs, Revision, Break, Phone/Social, Sleep…), add details, start/switch/stop.
- **30-min reminders** while the clock runs: still going / got distracted / switched / stop (with "how many minutes ago" corrections).
- **15-min check-ins** when no clock is running: log what you were doing, or start the clock backdated.
- Desktop notifications, chime, and a flashing tab title.
- Daily focus ring vs. goal, focus ratio, longest focus block, distraction and untracked time.
- 24h timeline, breakdown by activity, last-7-days chart, editable log, CSV/JSON export, exam countdown.
- **Cloud sync** to Supabase with a simple username/password login (row-level security; data also cached locally for offline use).

## Setup (cloud sync)
Copy `config.example.js` to `config.js` and fill in your Supabase project URL and anon key. `config.js` is git-ignored, so your keys never get committed. Without it the app still works, saving only in the browser.

## Deploy (Vercel)
In Vercel → Project → Settings → Environment Variables, add:
- `SUPABASE_URL` = `https://<project-ref>.supabase.co`
- `SUPABASE_PUBLISHABLE_KEY` = the `sb_publishable_...` key (never a secret key; the build refuses one)

`vercel.json` runs `build-config.js`, which writes `config.js` into the build output, so the key stays out of git. Redeploy after changing the variables.

## Run locally
Double-click `Start Timeboard.bat` (needs Python), or:

```
python -m http.server 8765 --bind 127.0.0.1
```

then open http://localhost:8765. Keep the tab open (pin it) so reminders fire.

Shortcuts: `S` start/stop · `L` log a check-in.
