# Caliper — version history

The version is shown on the Plan screen and in the Home Screen label, so you can
always tell which build a phone is running.

## 2.0 — audit and hardening
No new features. A fine-tooth-comb pass with a new audit tool
(`tools/audit_app.js`) that checks contrast, touch targets, semantics,
overflow at four widths, dead code, performance under a year of data, every
sheet, and deliberately hostile input. Nineteen findings, all closed.

**Serious**
- The caption colour failed WCAG in light mode — 3.23:1 against the page
  ground, where 4.5:1 is the bar. The whole secondary ink ramp was re-derived
  and now clears it on every surface it sits on.
- **Show the maths crashed** for anyone without body composition on file. It
  now explains what is missing and offers the import.
- The Plan screen scrolled sideways at 320px.
- Five settings toggles had no accessible name — invisible to a screen reader.
- One mistyped entry could drag the adaptive engine's target with it. Days
  outside a plausible range are now excluded from the calculation, and the
  app refuses an entry over 10 000 kcal or 5 kg with a reason.

**Also fixed**
- Every control now clears a 40px tap target. Settings rows are the control,
  so the switch stays at platform size while the row takes the tap.
- A settings switch was a `<button>` inside a `<button>` — invalid HTML.
- An import that recognises nothing now says so instead of reporting success.
- Destructive text got its own token; at 3.67:1 the status red was too dim on
  the dark ground.
- Long nutrient rows overflowed their card.
- "Running short on vitamin d" — nutrient names are no longer lowercased.
- A stray hyphen where a minus sign belonged.
- Dead code and unused CSS removed; smallest type lifted off 10px.

## 1.9 — supplements, ready meals and retailer items
- **USN Hyperbolic Mass gH** from the published panel, with scoop, 3-scoop and
  full 300 g serving sizes.
- **Woolworths items verified from their own panels**: Crumbed Chicken Strips,
  Crunchy Nacho Chicken Breast Strips, Chicken Pie, Mini Quiche Lorraine.
- 27 more prepared, frozen, snack and dessert items — samosas (veg and meat),
  spring rolls, chicken kiev, crumbed hake, meatballs, lasagne, cottage pie,
  butter chicken, macaroni cheese, frozen pizza, oven chips, stir-fry veg,
  frozen berries, cheesecake, chocolate mousse, brownie, carrot cake, ice cream,
  flavoured yoghurt, nachos, pretzels, trail mix, rice cakes, dried mango and a
  hummus snack pack.
- Branded bundled items now carry a warning that recipes get reformulated, and
  point you at scanning the pack instead.
- 290 foods, all reconciling.

## 1.8 — the scanner fix, and nutrition past the macros
- **Fixed a real scanner bug.** A code printed to the edge of its sticker has no
  quiet zone, and two of the three corner patterns were being lost. The margin
  has to be added to the greyscale *before* thresholding, not to the bitmap
  after — doing it the wrong way round looks identical and does nothing.
- The decoder now tries five passes per frame: as-is, with a quiet zone added,
  half-scale, and both polarities for white-on-dark labels.
- Machine scanning accepts a plain barcode as well, in case the label carries one.
- Live frames are read at higher resolution (760 px, was 520).
- **Scanner check**: photograph a code that will not read and the app reports what
  it saw — contrast, how many corner squares it found, module size — so a failure
  is diagnosable instead of silent.
- **Nutrient status**: 15 vitamins and minerals estimated over a 7/14/30-day
  window, with shortfalls called out. Every food carries a composition class and
  the profile for that family; the app is explicit that these are estimates.
- **Protein quality**: leucine and essential amino acids per day and per meal,
  against the ~2.5 g leucine threshold that actually triggers the response.
  Amino-acid profiles are stable per protein source, so these are confident.
- South African fortification of maize meal and wheat flour is reflected — pap
  and bread carry vitamin A, B vitamins, folic acid, iron and zinc here.
- Live heart rate shelved; the watch import stays.

## 1.7 — live heart rate
- **Relay route**: pair your strap or watch to an app that already holds Bluetooth
  permission (Pulsoid), paste its access token once, and Caliper subscribes to the
  live reading over an ordinary web connection. This works inside the app on your
  Home Screen — which is what the Bluetooth workarounds cannot do.
- **Direct Bluetooth** where the browser allows it (Bluefy on iOS, Chrome
  elsewhere) — standard Heart Rate Service, any monitor, no account. The button
  only appears where it can actually work.
- Live BPM, zone and running energy on the workout screen, with a sparkline.
- When heart rate is measured, it **sets** the session's energy instead of METs:
  Keytel evaluated per sample and integrated over time.
- Heart-rate zones from your measured maximum, or Tanaka (208 − 0.7 × age).
- Dropouts are not counted as effort — a gap over 30 seconds contributes nothing.
- Average, peak, time-in-zone and a downsampled trace stored with the session.

## 1.6 — heart rate, watches, and nutrition in depth
- Version number now sits in the top bar on every screen.
- **Watch import**: .TCX (Garmin, Polar, Wahoo, Coros, Suunto), .GPX with
  heart-rate extensions, and the Apple Health export — workouts, resting heart
  rate, HRV, VO₂max, weight and body fat.
- Where a workout carries heart rate but no energy figure, energy is derived
  with the Keytel equation from heart rate, mass, age and VO₂max.
- Resting heart-rate trend on Body, read against your own earlier baseline —
  a rise while dieting is the clearest cheap signal of under-recovery.
- **Nutrition in depth** from Today: protein density, energy density, fibre and
  sodium per 1000 kcal, saturated and sugar share of energy, ultra-processed
  share, and micronutrients where the data genuinely exists.
- **Per-meal protein distribution** against the ~0.4 g/kg threshold — the
  closest thing to an absorption metric that food logging honestly supports.
- **Nutritional status** on Body: phase angle and extracellular-water share from
  your bioimpedance scans, framed as a trend against your own history.
- Charts now refuse non-finite coordinates rather than rendering broken marks.

## 1.5 — takeaway, retailer brands, versioning
- Version number now carried in the app name, the Plan screen and the file name.
- 15 takeaway items: fried chicken by the piece and as a two-piece-with-chips
  meal, wings, nuggets, beef and crumbed-chicken burgers, slap chips, hash brown,
  fried breakfast, thick milkshake, soft-serve, sundae — plus two brand-verified
  entries (McDonald's Big Mac, KFC Streetwise Two Piece).
- Creating a food offers South African shop and takeaway brands as one-tap chips,
  so a product that fails to scan takes seconds to add.
- A missed barcode now leads straight into adding it off the pack.
- 258 foods, all reconciling.

## 1.4 — the South African food table
- Bundled table expanded to 243 foods with local staples throughout.
- Every food carries its source, shown when you pick a portion.
- `tools/audit_foods.py` added and wired into the build as a gate: stated energy
  is reconciled against each food's own macros, plus structural checks.
- Corrections from cross-referencing: droëwors, maize meal, rusks, broccoli,
  vetkoek. Boerewors split into three fat levels.
- Product search defaults to South Africa and widens worldwide by itself.
- South African barcodes (GS1 600/601) recognised.

## 1.3 — scanning that works in a real gym
- Take a photo instead: hands the shot to the native camera and decodes the still.
- Straight back to: your regular machines, one tap, no scanning.
- Tap to log: iOS Shortcuts + NFC route, with the storage-isolation caveat.

## 1.2 — the workout tracker
- Scan a machine's QR sticker, log sets, finish; energy feeds the macro engine.
- QR reader written from scratch — no libraries, nothing leaves the phone.
- Rest timer, last-session numbers pre-filled, estimated 1RM and volume over time.
- Manual logs overlapping a Technogym record are never counted twice.

## 1.1 — hosting fixes
- Removes any bar a host injects into the page.
- The page is fetched network-first, so re-uploads land immediately.

## 1.0 — first build
- Technogym import, adaptive macro engine, barcode scanning, body-composition
  history, meal history, the maths laid out step by step.
