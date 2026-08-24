# Product

## Register

product

## Users

One user: the person who owns the phone. A South African gym-goer who exports
Technogym bioimpedance scans and wants targets sized to their own lean mass and
measured BMR rather than a generic calculator.

Context of use is physical and hurried: a phone held one-handed, mid-session in
a gym, sometimes in poor light; or standing at a kitchen counter weighing food.
Sessions are short and repetitive — log a meal, log a set, glance at the number,
put the phone away. The app is opened many times a day for seconds at a time.

The job: know what to eat today, log it with the fewest taps, and see honestly
whether the last two weeks moved the body in the intended direction.

## Product Purpose

A self-contained macro and training tracker that derives its targets from the
user's own measurements. It ingests Technogym exports (BIA scans, resting
metabolic rate, session records), carries 243 offline-verified foods weighted
toward South African staples, decodes food barcodes and gym QR stickers on
device, and adapts calorie targets against measured weight trend rather than a
formula.

No account, no backend, no build step. All data lives in IndexedDB on the phone.
The only network calls are Open Food Facts lookups and Google Fonts.

Success: the user logs consistently for months because logging is faster than
not logging, and trusts the number on the Today screen because they can trace
where every figure came from.

## Brand Personality

An instrument, warmed slightly for daily use. Precise, unsentimental,
source-cited — every figure carries its provenance. It states what it measured
and what it concluded, and does not congratulate anyone.

Three words: measured, candid, unhurried.

The warmth comes from prose that reads like a knowledgeable person talking
("Fat down, lean mass essentially held", "this is the point to change something
rather than wait") and from brass as the single non-data accent. Not from
softer shapes, pastels, or encouragement.

Emotional goal: trust. The user should feel they are reading a readout, not
being coached.

## Anti-references

- **MyFitnessPal / Lose It.** Ad slots, upsells, streak badges, gamification,
  celebratory confetti. Caliper never rewards the user for using it.
- **Generic SaaS dashboard.** Identical card grids, gradient hero metrics,
  purple-blue accents, glassmorphic panels, rounded-everything.
- **Wellness-app softness.** Pastel gradients, blobby illustrations, emoji,
  friendly rounded display type, encouraging copy.

## Design Principles

1. **Every figure shows its working.** Sources, formulas and provenance are one
   tap away, never hidden. The app earns trust by being auditable.
2. **Colour belongs to data.** Protein, carbs, fat and status own the palette.
   Brass marks things you can press. Nothing is coloured for decoration.
3. **Numbers are typeset, not styled.** Tabular monospace everywhere a value can
   change, so digits do not jitter between renders.
4. **Fast beats complete.** The quickest route to a logged item wins over the
   most thorough one. "Straight back to" over scanning; scanning over searching.
5. **State what happened, not how to feel about it.** Insight copy reports the
   partition and the trend. It does not encourage, warn theatrically, or praise.

## Accessibility & Inclusion

Single sighted user, touch-only, no assistive technology in use. The binding
requirements are therefore **legibility and hit area**, not semantics:

- Text contrast ≥ 4.5:1 in both themes, at the real sizes used (much of the
  chrome is 10–13px).
- Data marks (meter fills, chart series, chips) ≥ 3:1 against their surface.
- Touch targets ≥ 44×44 px — the app is used one-handed, sometimes with chalky
  or sweaty hands.
- Pinch-zoom must not be blocked; small figures get zoomed in poor light.
- `prefers-reduced-motion` respected (already implemented).

Screen-reader and keyboard findings are recorded but treated as P3 unless the
app is ever shared. They are listed separately in audit reports so the bar can
be raised later without re-auditing.
