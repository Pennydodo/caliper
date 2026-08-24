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

## Logging a workout

The **+** button in the middle of the tab bar now offers **Start a workout**.

1. **Scan the machine.** Point the camera at the QR sticker. The first time
   Caliper sees a code it asks what the machine is; from then on that sticker
   goes straight to the right exercise, with your last session's reps and weight
   already filled in.
2. **Log your sets.** Reps and weight, one tap. A rest timer starts on its own
   and buzzes when it is up.
3. **Finish.** Caliper works out the energy cost from the exercise's MET value,
   your working time and your measured body mass — and feeds it into the same
   engine your Technogym records feed.

If the live preview struggles — dim gym, scuffed sticker, awkward angle — tap
**Take a photo instead**. That hands the shot to the phone's own camera, which
does a proper focus and exposure pass, and Caliper decodes the still. It reads in
conditions the video stream will not. The same button is on the food barcode
scanner.

Faster still: inside a workout, **Straight back to** lists the machines you
actually use, most recent first. One tap, no scanning at all — for a gym where
you run the same eight stations, this is the quickest route there is.

No sticker on a machine? Type its number or name instead. Caliper treats whatever
you type as that machine's identity and it behaves identically from then on.

## The food database

Caliper carries **243 foods** that need no lookup, no barcode and no signal —
whole foods plus South African staples: pap and krummelpap, samp, umngqusho,
maltabella, brown loaf, dombolo, boerewors at three fat levels, droëwors,
biltong lean and medium, snoek, kingklip, oxtail, tripe, chakalaka, morogo,
mango atchar, amasi, melktert, malva pudding, koeksisters, vetkoek, kota,
gatsby, braaibroodjie, sosaties, mopane worms, and the drinks that go with them.

**Every figure carries its source**, shown when you pick a portion:

| Source | Meaning |
|---|---|
| South African product nutrition panel | Transcribed from a retail pack sold here |
| FatSecret South Africa | Their South African generic entry |
| USDA composition data | US Department of Agriculture reference tables |
| Computed from a standard recipe | Built up from verified ingredients |
| Estimated from a close compositional match | Inferred from a near-identical food |

Every row is checked by `tools/audit_foods.py`, which the build runs and refuses
to bundle past. It reconciles stated energy against the food's own macros
(Atwater factors, with a fibre allowance and an alcohol path for drinks) and
enforces the constraints a real food obeys — saturated fat cannot exceed total
fat, sugar cannot exceed carbohydrate, and so on. All 243 rows reconcile.

Branded products deliberately stay out of the bundled table. They have barcodes,
their formulations change, and Open Food Facts covers them — pinning a brand's
2026 recipe into the app would age badly.

## NFC and Bluetooth

Safari cannot read NFC or Bluetooth. Apple has never shipped Web NFC or Web
Bluetooth and has formally opposed both, so no web app on an iPhone can talk to
the tags or the radios in your gym's machines. That is a platform limit, not
something Caliper can work around.

There is one route that gets close. iOS **Shortcuts** can trigger an automation
from an NFC tag, and it identifies a tag by its hardware ID rather than its
contents — so the read-only tags already on the machines work without writing
anything to them. Plan → **Tap to log** generates the link and the exact steps.

Test one machine before setting up the rest. If the tap opens Caliper from its
Home Screen icon, you are set. If it opens **Safari** instead, stop: iOS keeps
Safari and installed web apps in completely separate storage, so anything logged
in the Safari copy would never reach your real log. Use *Straight back to*
instead, which needs no scanning and no setup.

Turn on **Adjust for today's actual session** in Plan and the day you finish a
workout, that day's calorie target moves to match what you actually did. Leave it
off and the session joins the rolling average instead, which keeps targets steadier.

If you log a workout here and later import a Technogym export covering the same
session, Caliper flags the overlap and leaves the manual copy out of the energy
total — the sets are kept, but nothing is counted twice.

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

## Checking it yourself

Two tools ship with the source:

- `python3 build.py` — builds `dist/`, and refuses to if any bundled food fails
  the energy and structural audit.
- `node tools/audit_app.js` — the design and robustness audit: WCAG contrast on
  every token pair in both themes, touch targets, accessible names, sideways
  overflow at 320/375/402/430px, duplicate ids, dead code and CSS, render time
  under a year of logged data, every sheet opened and closed, and deliberately
  malformed import files.

## Your data

Everything stays on the device: food log, body scans, training records, targets,
saved foods and recipes. There is no account and no backend. The only network
calls Caliper makes are to Open Food Facts when you search for or scan a
packaged product, and to Google Fonts for the typefaces.

Plan → **Export backup** writes a single JSON file with everything in it. Keep
one before changing phones; **Restore backup** reads it back.
