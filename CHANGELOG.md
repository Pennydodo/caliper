# Caliper — version history

The version is shown on the Plan screen and in the Home Screen label, so you can
always tell which build a phone is running.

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
