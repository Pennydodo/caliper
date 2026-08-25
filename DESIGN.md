# DESIGN.md

The design language Caliper is built from, and the reasoning that fixes each
part in place. Read this before changing anything visual. Most of what looks
like an arbitrary number here is load-bearing, and several of the rules exist
because the obvious alternative was tried and failed.

Register: **product**. Design serves the task. The user is mid-session in a gym
holding the phone one-handed, or standing at a counter with a scale. The
interface should disappear into logging and reading.

---

## 1. Moss drench

**The ground is a rung of the band, not a neutral the band sits on.**

This is the decision everything else follows from. The page is moss; so are the
surfaces, the hairlines, and the unfilled part of every meter and the dial. They
are the same colour a step or two apart. In daylight the ground is the palest
rung; at night it is the deepest. It does not become white, and it does not
become black.

The reason to care: a neutral ground makes every coloured thing on top of it an
arrival from somewhere else. A ground inside the palette makes the whole screen
one material, which is what "natural" actually means here — not soft shapes and
pastels, which PRODUCT.md explicitly rules out, but a surface that belongs to
the same world as the marks on it.

| Role | Light | Dark | For |
|---|---|---|---|
| Ground | `#BED3C0` | `#092414` | The page |
| Surface | `#CBDCCC` | `#10301C` | Rows and sheets that lift off it |
| Track | `#A3BCA6` | `#1A3D28` | The unfilled dial, every empty meter |
| Rule | `#AFC6B2` | `#1E4229` | Hairlines |
| Ink | `#051C0A` | `#E7F4E9` | Figures and headings |
| Ink 2 | `#3D5342` | `#93A896` | Body copy |
| Ink 3 | `#465A4A` | `#869C8A` | Captions, units |
| Protein | `#677700` | `#CAE05A` | Solid |
| Carbs | `#07552A` | `#71B584` | **Banded**, everywhere |
| Fat | `#002F17` | `#2E8867` | Solid |
| Flag | `#A1321F` | `#FC7D65` | Past target. Nothing else, ever |

### Why this palette and not a nicer-looking one

Earlier drafts were evenly spaced triads at matched chroma — one warm, one gold,
one cool. That is what an algorithm produces, and it reads as generated. **Nature
is analogous, not triadic**: a narrow band of related hues separated by lightness
and dulling, with at most one thing shouting. The three macro colours are three
rungs of one green band, ordered by lightness, with uneven chroma so one can be
vivid while two are dulled.

This is also *safer* for colour blindness, not riskier. The band separates on
lightness, and lightness is the one channel colour blindness leaves alone. A
triad leans on hue, which is the part that disappears.

### Rust is the only interruption

`--flag` means one thing: **past the notch**. It is not used for delete, for
errors, for emphasis, or for a second kind of warning. `--good` and `--warning`
still exist as token names so call sites did not all have to change, but they
now point at neutral ink and at the flag respectively. In-range is neutral
because the app reports what happened rather than congratulating anyone for it.

## 2. The dial

One reading, read without words. Three arcs sized by the energy each macro
contributed, running clockwise from the top.

- **The notch sits at 288°**, four fifths of the way round, leaving the last
  fifth as open lane. Going over is therefore *travel past a marked line*, not
  "the bar is full" — which is what an under-target bar at 100% looked like too.
- **The over-run is drawn in rust**, and only the over-run.
- **One inner ring: the seven-day average**, on the same scale. Today outside it
  means heavier than usual, inside means lighter.
- **The centre opens the day in full.** Each arc opens that macro.

**Do not put a ring per day inside the dial.** It was tried, twice — with tracks
and without. Six rings turn the middle into a bullseye and swallow the figure.
One ring works. This is the single most likely thing to be "improved" back into
a mistake.

**Do not let the dial exceed ~216px.** At full width it pushes the meals list
off the screen, and logging is the fastest action in the app; it must not need a
scroll to reach.

## 3. Banding: colour is not the only channel

Carbohydrate is drawn **banded** wherever it appears — in the dial, in its
swatch, in a meter fill, in an allocation bar, in a bar chart, in a stacked
chart, in a legend. Colour and texture both say which macro it is, so neither
has to work alone, and the mark is recognisable without reading a key.

Carbs was chosen because it is the macro that moves with training days.

Two implementations, same mark:
- **On an arc** (`dialBanded`), the gaps are drawn as short arcs so they follow
  the curve. Pitch is scaled by radius so the band spacing stays even.
- **On a flat fill** (`.banded`), a repeating gradient in the ground colour
  running across the bar.

Both paint the gaps in `var(--bg)`, so the banding is the ground showing
through — which is only coherent because the ground is in the palette.

## 4. Typography

One family: **IBM Plex**, self-hosted, and the variable file carries a **100–700
weight axis** that the app declared as `400 600` for years without using. That
range is where the scale contrast comes from, and it costs nothing.

The rule that keeps figures coherent:

- **A figure that is the point of its block is set in the sans at a light
  weight** — the dial's centre (200), `.big-fig` in sheets (200), `.stat-val`
  (300), the workout clock. Always `tabular-nums`.
- **A figure inside a table, a list row or a meter stays in the mono**, where
  lining up matters more than presence.

`div.eyebrow` is a **heading** — sentence case, 13px, ink. `span.eyebrow` is a
**label on a thing** — small uppercase. The markup drew this distinction by
accident long before it was styled; do not collapse the two back together.

Section heads are sentence-case headings on a rule (`.sec-head`, `.card-head`),
never small uppercase kickers.

## 5. Glance, then dig

The main screen answers the question with one picture. Everything else is one
tap away, not one scroll away.

What moved off Today and where it went:

| Was on Today | Now |
|---|---|
| Four micronutrient meters | Behind the centre of the dial |
| "What is left" paragraph | Implied by the dial; detail in the macro sheet |
| Three insight boxes | One openable line (`openInsights`) |
| Macro meters with tracks | Three rows, each opening that macro |

The rule: **nothing is explained in text that could be explained by touching
it.** History and Body follow the same order — the picture first, the summary
figures after it.

## 6. Motion

State only. 120 / 180 / 280ms, exponential ease-out (`--e-out`, `--e-move`).

**Nothing overshoots.** A readout whose number springs past its value and settles
back reads as unreliable, which is the opposite of the product.

`.screen.active` animates *into* opacity 1 without `animation-fill-mode: both` —
with `both`, a renderer that never runs the animation pins the screen at opacity
0 and ships blank. `prefers-reduced-motion: reduce` collapses every duration,
pseudo-elements included.

## 7. Interaction

- **44px minimum, always.** Where density needs a smaller visual box, an
  invisible 44px target is centred on it via the `::before` pattern. A control
  padded that way must not also sit inside a row that already carries the
  target — `.trow > .switch::before` is cancelled for exactly this reason.
- **The whole row is the control.** A settings row toggles from anywhere along
  it. This is used one-handed with chalk on the user's hands.
- **Every control announces what it is.** `appearance: none` on a `<select>`
  without a replacement chevron is a bug, not a style. Range inputs get an
  explicit track and thumb padded to 44px.
- Horizontal scroll is a legitimate answer for a strip that cannot fit
  (`.jump`, `.datestrip`, `.chiprow`, `.seg`).
- Stacking order is named (`--z-sticky` … `--z-toast`). Never a bare 999.

## 8. Surfaces

Three roles, not interchangeable:

- `.card` — a plate that lifts off the ground. The workhorse.
- `.reading` — a figure that is the point of its screen, without a dial around
  it. Same typographic voice.
- bare — prose, notes, section bodies, which need no container.

**Nested cards are always wrong.** `.card .card` strips the inner chrome rather
than drawing a box in a box. A stat band inside a card drops its border and
keeps only its rules.

The dark instrument plate from v1.11 is **gone**. In Moss drench the ground is
already a rung of the band, so a plate on top of it would be a second ground
fighting the first.

## 9. Copy

Set by PRODUCT.md; the parts that bind visual work:

- State what happened, not how to feel about it. No praise, no theatrical
  warnings. This is why the headline figure does not turn red when over: the
  hatched over-run and the label already say which side of the line it is.
- Every figure can show its working.
- No em dashes in new copy. No marketing register.
- Button labels are verb + object.

## 10. Shipping

`index.html` is the whole app. When it changes, **bump the build id in `sw.js`**
(`const CACHE`) and in the Plan footer, or an installed phone keeps serving the
cached copy. The version chip, the Plan footer and the cache name must agree.
The two `<meta name="theme-color">` tags and the `applyTheme()` fallback must
carry the current ground colours.

## 11. Verifying a change

The harness renders the app against seeded IndexedDB data and reads back
computed styles. Re-check after any visual change:

1. Contrast, composited through alpha and backdrop-filter, at real sizes, both
   themes, 320 / 393 / 430px. Bar: 4.5:1 text, 3:1 data marks. Current: zero
   failures.
2. Interactive boxes under 44px, accounting for the `::before` pattern.
3. Anything extending past the viewport that is not inside a scroll container.
4. Console and page errors while navigating every screen.
5. The active screen still visible under `prefers-reduced-motion: reduce`.
6. Logging a food end to end still works.
