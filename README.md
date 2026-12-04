# Muskan & Mohak — Royal Wedding Invitation

A cinematic, scroll-driven Indian wedding invitation built with **Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Framer Motion · Lenis**.

Every illustration (temple, doors, peacocks, couple, garlands, bells, diyas, Ganesha, palace, garden, mandap…) is hand-built SVG — no heavy image downloads, crisp on every screen, and it all animates.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Node 18.18+ (20+ recommended).

## Edit everything in one place

**`src/config/wedding.ts`** holds the names, parents, Sanskrit lines, wedding date/time (drives the countdown), every event, the love-story chapters, venue + map location, music, RSVP settings and SEO text. No component needs touching.

- **Photos:** drop images into `public/images/` and point each `story[].image` at them (jpg/png/webp). Portrait 4:5 looks best. Set `venue.image` to show a real venue photo instead of the illustrated palace.
- **Music:** add `public/audio/wedding.mp3` (a track you're allowed to use). Music starts when the guest taps *Enter the Celebration*; the floating button toggles it. If the file is missing, the button hides itself.
- **Map:** set `venue.mapQuery` (a place name/address) or exact `lat`/`lng`. The embedded map and *Get Directions* button both use it — no API key required.

## RSVP storage

Copy `.env.example` to `.env.local`. The API (`/api/rsvp`) validates input, rate-limits per IP, has a honeypot for bots and neutralises spreadsheet formula injection. Pick a store:

| Provider | When | Setup |
|---|---|---|
| `file` | Local development (default) | Nothing. Writes `data/rsvps.json`. **Not for Vercel** (read-only disk). |
| `supabase` | Production (recommended) | Set `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` and run the SQL below. |
| `webhook` | Want a Google Sheet | Set `RSVP_WEBHOOK_URL` to an Apps Script web app (below). |

**Supabase SQL**

```sql
create table public.rsvps (
  id uuid primary key,
  name text not null check (char_length(name) between 2 and 80),
  guests int not null check (guests between 0 and 20),
  attending boolean not null,
  message text default '' check (char_length(message) <= 500),
  created_at timestamptz not null default now()
);
alter table public.rsvps enable row level security;
-- No policies: only the server (service-role key) can read/write.
```

**Google Sheets (Apps Script → Deploy → Web app, access: Anyone)**

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (secret && d.secret !== secret) return ContentService.createTextOutput('forbidden');
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([d.created_at, d.name, d.attending ? 'Yes' : 'No', d.guests, d.message]);
  return ContentService.createTextOutput('ok');
}
```

**Reading responses:** set `RSVP_ADMIN_TOKEN` (16+ chars), then

```bash
curl -H "Authorization: Bearer $RSVP_ADMIN_TOKEN" https://your-site/api/rsvp
```

returns totals (responses, attending, head-count) plus every response.

## What's inside

| Section | Highlights |
|---|---|
| Opening | Sandstone gateway, 3D maroon-and-gold doors with a glowing seam, garlands + swinging bells, Ganesh invocation, magnetic glowing button → doors swing open, light floods out, camera dollies through, music fades in |
| Hero | Layered temple painting (sky, sun rays, drifting clouds, hills, temple, flower trees, walkway diyas, couple, peacocks, garlands) with scroll depth + mouse parallax; temple rises in with a mask reveal; names write themselves |
| Invitation | Pinned on tall screens — scrolling "writes" the parchment card line by line between peacock-topped pillars |
| Love story | Golden thread draws down the timeline, jharokha-framed photos reveal through masks, tap a photo for a shared-element lightbox (← → Esc) |
| Celebrations | Four themed cards (emerald Mehendi, sunshine Haldi, blush Sangeet, grand maroon Wedding) with 3D tilt, cursor glow and illustrations |
| Countdown | Arch window opening onto a palace garden; flip-in digits inside spinning mandalas |
| Venue | Illustrated palace with reflection pool (or your photo), lazy-loaded sepia map, Get Directions |
| RSVP | Invitation-line form, animated guest stepper, Accept/Decline, wax-seal confirmation |
| Finale | Word-by-word quote, self-drawing heart with blooming flowers, temple at dusk with a row of diyas |

Ambient: one lightweight canvas of falling rose petals + rising golden motes (density scales to screen, pauses in background tabs). Everything respects `prefers-reduced-motion`.

## Notes

- `robots` is set to `noindex` (a private invitation). Change it in `src/app/layout.tsx` if you want it indexed.
- Set `NEXT_PUBLIC_SITE_URL` so WhatsApp/Instagram link previews pick up the generated Open Graph card.
