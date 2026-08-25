# DESIGN.md

The visual system Caliper is built from, and the reasoning that fixes each part
of it in place. Read this before changing anything visual; most of what looks
like an arbitrary number here is load-bearing.

Register: **product**. Design serves the task. The user is mid-session in a gym
holding the phone one-handed, or standing at a counter with a scale. The
interface should disappear into logging and reading. Familiarity is a feature;
novelty is a cost.

---

## 1. The surface system

The single most important rule in this codebase: **there are four surface roles
and they are not interchangeable.** Before 1.11 everything was `.card` — the
energy readout, the meters, the settings rows, the tables, the notes — so a
screen with six boxes on it had no way to say which one mattered.

| Role | Class | What it is | Where |
|---|---|---|---|
| Instrument | `.panel` | The live reading. **One per screen, at most.** | Today's energy, the workout clock |
| Plate | `.card` | Paper. Groups related figures. The workhorse. | Meters, tables, settings groups |
| Recess | `.well`, `.insight` | Set into a plate. Secondary detail, prose. | Notes, insight copy |
| Bare | — | No container at all. | Section bodies, captions |

**`.panel` is dark in both themes.** This is deliberate and is the one thing
most likely to be "fixed" by mistake. A readout that inverts with the room is a
card; an instrument has its own ground. In the light theme it is a dark plate on
paper; in the dark theme it is recessed *below* the card layer (`#0E1514`
against a `#131A19` card) with a brighter bezel, because at one point it was
made lighter than the cards and immediately stopped reading as the instrument.

`.panel` re-points the neutral ramp (`--ink`, `--line`, `--surface-3`) and the
series colours at its own values, so `.meter`, `.chip`, `.alloc` and the rest
work on it unchanged. Do not write `.panel .meter` overrides; add a token.

**Nested cards are always wrong.** `.card .card` strips the inner chrome rather
than drawing a box in a box, and a stat band inside a card drops its border and
keeps only its rules. If you find yourself needing a card inside a card, the
inner thing wants to be a `.well` or nothing.

## 2. Sectioning

Section labels are **sentence-case headings on a rule** (`.sec-head`,
`.card-head`), not uppercase eyebrows.

The old build used an 11px uppercase tracked eyebrow eight to twelve times per
screen as its entire hierarchy device, which meant "Over budget" and "Snacks"
were typeset identically. Every one of those strings was already sentence case
in the source — `text-transform: uppercase` was doing all the shouting — so the
grammar changed in one CSS rule with no call sites touched.

`.eyebrow` still exists and is still uppercase, but only as **a label on a
thing**: a table column, a meal bucket, a field, a tab. Never as a heading above
a section. If you are about to put an eyebrow above a block of content, you want
`.sec-head` or `.card-head`.

## 3. Colour

Strategy: **Restrained.** Tinted green-graphite neutrals, colour reserved for
data, one accent.

- **Colour belongs to data.** Protein blue, carbs orange, fat green. These three
  are validated for all-pairs separation under normal vision and the common CVD
  types, in both themes, and again on the dark panel (which uses the brighter
  set). Never borrow a series colour for something that is not that series —
  total intake is drawn in `--ink-3` precisely because blue already means
  protein in the chart below it.
- **Brass (`--accent`) marks things you can press.** That is its only job. It is
  on primary buttons, the selected choice, the active tab, the "logged" dot. It
  is *not* on notes, insights or panels you cannot tap. The one deliberate
  exception is the hairline along the top edge of `.panel`, which marks the live
  instrument.
- **Status colour is a status, not a brand.** `--good` / `--warning` /
  `--critical` are hue anchors held constant across themes; the `-text` and
  `-mark` variants are themed because a label needs 4.5:1 and a swatch needs
  3:1 against grounds that invert.
- **The headline figure never turns red.** Over-budget is told by the hatched
  over-run, the tick and the label. Principle 5 in PRODUCT.md rules out telling
  the user how to feel about a number, and a 56px red digit is exactly that.

### Contrast is verified, not eyeballed

Every text node is checked at its real size against its *composited* background
(alpha and backdrop-filter resolved up the ancestor chain), on all four screens,
in both themes, at 320 / 393 / 430px. The bar is 4.5:1 for body, 3:1 for large
text, 3:1 for data marks. Current state: zero failures. Re-run the audit after
any colour change rather than trusting a swatch.

## 4. Typography

One family: **IBM Plex**, self-hosted, three cuts.

- **Sans** — everything by default.
- **Condensed 600** — the page title, and uppercase labels (`.eyebrow`, table
  headers, tab bar). Nothing else.
- **Mono, tabular** — **every value that can change.** This is principle 3 and
  it is not decorative: without `font-variant-numeric: tabular-nums` the digits
  reflow between renders and the eye reads it as instability. Any new number
  goes in `.num` or a mono class.

Fixed rem scale, not fluid. The one clamp is the hero figure. Product UI is
viewed at a consistent size and a heading that shrinks in a narrow column looks
worse, not more responsive.

Where a changing figure sits next to text, it gets a **fixed-width column**
(`.meter .val .rest`, `.mc`, `.frow-kcal`) so the layout does not shift as the
number does.

## 5. Data display

- **A bar pinned to a target beats a bar pinned to itself.** Meters and the
  allocation scale put the target at 80% of the track with a tick on it; the
  remaining 20% is a hatched overflow lane. This is why: dividing by
  `max(target, actual)` — what the old build did — drew a full bar for a good
  day and a full bar for a 3 100 kcal day, and made two days impossible to
  compare. An over-run of a quarter of the target fills the lane and pins there.
- **Over and under are told apart by shape, not only by hue.** The hatch and the
  tick survive a colour-blind reader and a phone in sunlight.
- **A list of identical rows is a failure of the list, not of the data.**
  History's day list and Body's reading list both had a repeated caption in
  every row. Rows should carry the thing that differs: distance from target,
  step from the previous reading.
- Shared column widths (`--mc-w`, `--kcal-w`) live on `:root`, so the same food
  lines up in the search results and in the day's log. They were once scoped to
  `.frow` and the log's figures ran into each other.

## 6. Motion

State only. 120 / 180 / 280ms, exponential ease-out (`--e-out`, `--e-move`).

**Nothing overshoots.** No bounce, no elastic, no spring past the resting value.
A readout whose number springs past and settles back reads as unreliable, which
is the opposite of the entire product.

- Transitions convey a state change (fill, toggle, fold, selection) or a press.
- No orchestrated load sequences. The app opens into a task.
- **Reveals enhance an already-visible default.** `.screen.active` animates
  *into* opacity 1 without `animation-fill-mode: both`, because with `both` a
  renderer that never runs the animation — a background tab, a headless capture
  — pins the screen at opacity 0 and ships blank.
- `prefers-reduced-motion: reduce` collapses every duration, including on
  pseudo-elements, and disables smooth scrolling.

## 7. Interaction

- **44px minimum, always.** Where the instrument density needs a smaller visual
  box, an invisible 44px target is centred on it (`.btn.sm`, `.chip`, `.switch`
  all use the `::before` pattern). A control that is padded out this way must
  not also sit inside a row that already carries the target, or the two overlap:
  `.trow > .switch::before` is cancelled for exactly this reason.
- **The whole row is the control.** A settings row toggles from anywhere along
  it, not only from the switch at the far end. This app is used one-handed with
  chalk on the user's hands.
- **Every control announces what it is.** `appearance: none` on a `<select>`
  without a replacement chevron is a bug, not a style — it makes a dropdown
  indistinguishable from a text field. Range inputs get an explicit track and
  thumb and are padded to 44px.
- **Horizontal scroll is a legitimate answer** for a strip that cannot fit
  (`.jump`, `.datestrip`, `.chiprow`, `.seg`), and is preferable to letting a
  control run off the edge of a 320px screen.
- Stacking order is named (`--z-sticky` … `--z-toast`). Never write a bare 999.

## 8. Copy

Set by PRODUCT.md; the parts that bind visual work:

- State what happened, not how to feel about it. No praise, no theatrical
  warnings, no streaks or badges.
- Every figure can show its working. "Show the numbers" and "Show the maths"
  are load-bearing, not decoration.
- No em dashes in new copy. No marketing register.
- Button labels are verb + object: "Save weigh-in", "Add to log", "Erase all
  data".

## 9. Shipping

`index.html` is the whole app. When it changes, **bump the build id in `sw.js`**
(`const CACHE`) and in the Plan footer, or an installed phone keeps serving the
cached copy and never sees the change. The version chip in the top bar, the Plan
footer and the service worker cache name must agree.

## 10. Verifying a change

The harness used for 1.11 renders the app against seeded IndexedDB data and
reads back computed styles. Any visual change should be re-checked for:

1. Contrast, composited, at real sizes, both themes, 320 / 393 / 430px.
2. Interactive boxes under 44px (accounting for the `::before` pattern).
3. Anything extending past the viewport that is not inside a scroll container.
4. Console and page errors while navigating every screen.
5. The active screen still visible with `prefers-reduced-motion: reduce`.
