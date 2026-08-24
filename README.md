# Caliper — getting it onto your iPhone

Caliper is a self-contained web app. There is no build step, no npm, no account
and no server of your own to run. You put six files on any static host, open the
URL in Safari, and add it to your Home Screen.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The entire app — UI, macro engine, food database, barcode decoder. One file. |
| `sw.js` | Service worker. Caches the app so it opens with no signal. |
| `manifest.webmanifest` | Makes it installable as a standalone app rather than a web page. |
| `icon-180/192/512.png` | Home-screen icons. |

## Putting it online (about three minutes)

Barcode scanning and food lookups need a real `https://` origin — Safari will not
open the camera from a file on disk. Any of these work and all are free:

**GitHub Pages** — the most durable option.

1. Create a new repository, e.g. `caliper`.
2. Upload every file in this folder to the root of the repository.
3. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. Wait about a minute. Your app is at `https://<your-username>.github.io/caliper/`.

**Netlify Drop** — the fastest option: go to `app.netlify.com/drop` and drag this
folder onto the page. You get a URL immediately.

**Cloudflare Pages / Vercel** — same idea; upload the folder as a static site.

## Installing it on the iPhone

1. Open the URL in **Safari** (not Chrome — only Safari can install to the Home Screen).
2. Tap the Share button, then **Add to Home Screen**.
3. Open it from the icon. It runs full screen with no browser chrome.

The first time you scan a barcode, iOS asks for camera permission. Allow it —
frames are decoded on the phone and thrown away; only the barcode number is ever
sent anywhere.

## First run

1. Export your data from the Technogym app (profile → export/download your data).
   Technogym emails you a `.zip`. Save it into Files on your phone.
2. Open Caliper → **Import Technogym export** → pick that `.zip` as it is. No
   unzipping, no renaming.
3. Choose a goal. Your targets are already sized to your own lean mass, your
   scan's measured BMR and your real training load.

Re-import a newer export whenever you do a new body scan — only new records are
added, nothing is duplicated, and nothing you have logged is touched.

## Updating the app later

Replace `index.html` (and `sw.js`, which carries a new cache name each build) on
your host. The app picks up the new version the next time it is opened online.
Your data lives in the phone's own database and is not affected.

## If your host puts its own bar on the page

Some hosts inject a floating bar or drawer into pages they serve. Caliper removes
anything it did not create itself, so it should never cover the tab bar. If one
still shows up:

- **Netlify Drop:** claim the site (log in at `app.netlify.com`) — unclaimed drops
  are treated as temporary.
- **Deploy-preview URLs:** the Netlify Drawer appears only on preview and branch
  URLs. Use the plain production address, `https://<your-site>.netlify.app`.
- **Per-site switch:** Project configuration → Build & deploy → Continuous
  Deployment → Collaboration tools → Configure → turn the Netlify Drawer off.

If the bar is at the very bottom and holds a web address, it is Safari's own
toolbar rather than the host's. Add to Home Screen and it disappears.

## Your data

Everything stays on the device: food log, body scans, training records, targets,
saved foods and recipes. There is no account and no backend. The only network
calls Caliper makes are to Open Food Facts when you search for or scan a
packaged product, and to Google Fonts for the typefaces.

Plan → **Export backup** writes a single JSON file with everything in it. Keep
one before changing phones; **Restore backup** reads it back.
