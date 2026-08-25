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

The daylight ground was lightened and de-chromatised in 2.1: a full phone
screen at the original L .845 / C .035 read tinted and faintly minty rather
than like paper.

The reason to care: a neutral ground makes every coloured thing on top of it an
arrival from somewhere else. A ground inside the palette makes the whole screen
one material, which is what "natural" actually means here — not soft shapes and
pastels, which PRODUCT.md explicitly rules out, but a surface that belongs to
the same world as the marks on it.

| Role | Light | Dark | For |
|---|---|---|---|
| Ground | `#CEDBCC` | `#081A0C` | The page |
| Surface | `#DBE6D9` | `#132617` | Rows and sheets that lift off it |
| Track | `#B3C3B0` | `#1F3524` | The unfilled dial, every empty meter |
| Rule | `#C1D0BF` | `#27432D` | Hairlines |
| Ink | `#10240E` | `#E4F1E6` | Figures and headings |
| Ink 2 | `#455743` | `#92A495` | Body copy |
| Ink 3 | `#50604D` | `#839486` | Captions, units |
| Protein | `#696900` | `#D7D951` | Solid |
| Carbs | `#07552A` | `#7EAB89` | **Banded**, everywhere |
| Fat | `#00321B` | `#2D8B69` | Solid |
| Flag | `#A0311F` | `#F47D67` | Past target. Nothing else, ever |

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

### A mark and a figure are held to different floors

A series drawn as an arc is a data mark and owes 3:1 against what it sits on. The
same series set as an 11px gram figure in a food row is text, and owes 4.5:1. In
daylight one value clears both, so the text rung *is* the mark. At night it
cannot: the value that makes fat legible as text lands 1.19:1 from the carb rung,
and the band stops being ordered by lightness — which is the whole reason it
survives colour blindness.

So the dark theme splits them. `--s-pro` / `--s-car` / `--s-fat` are the marks
and keep the band; `--s-pro-text` / `--s-car-text` / `--s-fat-text` are what the
`.mc` columns use. This is the same split `--good` and `--good-text` already made.

**If you lift a dark series colour, check it against the rung above it, not just
against the surface.** That is the constraint that binds here, and it is the one
that is easy to miss because the contrast checker never mentions it.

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

## 5. Navigation

The five-tab bar is gone. Three mechanisms replace it, each doing one job.
Understanding why the bar was wrong is what keeps them from drifting back:

1. It said five things mattered equally. They do not.
2. **"Add" was not a place.** The most frequent action in the app was wearing
   a destination's clothes in a row of destinations.
3. It cost 56px on every screen, including ones you never switch from.
4. History and Body are not really separate places, they are the same data
   over a longer window.
5. It is the default, which is the opposite of a decision.

### The deck

Four surfaces — Today, History, Body, Plan — sit side by side in `#deck`, one
strip four screens wide. Moving between them moves the strip; nothing is hidden
and nothing is unmounted.

This is why the shell is fixed and each `.pane` scrolls inside itself. The page
no longer scrolls as a document, and `App._render` restores `pane.scrollTop`
rather than `window.scrollY`.

**Swipe engages only when the gesture is clearly horizontal** (`|dx| > |dy| *
1.25`, after a 10px deadzone), and is disabled while a sheet is open. The three
rules that make it actually work on a phone are below.

### The action bar

The bottom belongs to logging. One wide button is Add food; a secondary control
opens the quick actions.

**The grab handle is the rail.** Four segments show which surface you are on,
and the same element is what you pull or tap to jump. A separate position
indicator and a separate handle would have been two pieces of chrome each doing
half a job. Tapping it, or dragging it up 24px, opens the jump sheet.

### The stack

A figure opens the thing behind it. The dial is three controls, not one:

| Region | Opens |
|---|---|
| An arc | that macro — its fortnight, its target, its sources |
| The inner ring | History |
| The middle | the day in full, micronutrients included |

The hit regions are transparent shapes appended **after** everything drawn, with
`pointer-events` set to `stroke` or `fill`, and `.dial text` is
`pointer-events: none` so labels do not swallow taps meant for the region under
them. `.sr-open` is the same destination for anyone arriving by keyboard,
visible only on focus.

### Swiping, and the three things that break it

These were all real bugs found on a phone, not theory. Each has a rule.

**1. `touch-action: pan-y` on `.pane` is load-bearing.** Left at the default,
the browser claims every sideways drag on a scrollable element and the platform
takes it for its own back-swipe. Without this line the deck does not work on a
phone at all. Do not remove it, and put it on any new scrolling pane.

**2. The swipe listens on `document.body`, not on `#deck`.** The deck stops
where the action bar starts, so a listener on the deck leaves the bottom ~80px
unable to swipe — which is exactly where a thumb rests one-handed. A tap is
unaffected because the gesture only engages after 10px of sideways travel.

**3. A horizontal scroller only blocks a swipe if it can actually scroll.**
`swallowed()` checks `scrollWidth > clientWidth + 2` rather than just matching a
selector. Blocking on membership alone put dead strips across the middle of any
screen with a chart on it. `input[type=range]` is the exception and always
blocks; `.act-grab` is deliberately not in the list, because its own gesture is
vertical and the two can coexist.

### Talking to Open Food Facts

**The search endpoint sheds load.** It answers a plain 503 to roughly one
attempt in three when its backend is busy. `fetchJSON` retries a 5xx, a 429 or
a dropped connection up to three times; a 404 is not transient and is never
retried.

**Retrying is only worth having if the whole thing still ends quickly.** Three
tries at a 12-second timeout is 37 seconds before the app gives up, which feels
exactly like the failure it was meant to fix. There is a total budget of about
11 seconds across all attempts. Keep it: a refused request comes back in
milliseconds, so a real flake is still caught well inside it.

**Barcode lookup is a different endpoint** (`/api/v2/product/*.json`) and was
never affected. Say so in any failure message — it is the route that still
works.

### The day picker

**The seven-day strip is gone.** It cost a permanent row to show seven days and
could not reach the eighth. The header title is the control instead: it carries
a chevron when the surface has something behind it, and opens a fortnight with
what each day actually came to, plus a date field for anything older. On a day
that is not today, a "Today" button appears in the header to get back.

A surface offers this by returning `titleOpens` from its `header()`.

## 6. What a screen opens with

Every surface opens with **a statement and one picture**, and puts the apparatus
behind a tap. This is the rule that separates 2.2 from what came before it.

The failure it fixes: History, Body and Plan had all grown the same shape —
tiles, chart, more tiles, table — because a card was appended every time
something turned out to be worth knowing. A screen that shows six things has
decided nothing about which of them you came for.

| Surface | Opens with | Behind a tap |
|---|---|---|
| Today | The dial | The day, each macro, the insight prose |
| History | A sentence, then a month of dials | The macro split, the week rollup, training |
| Body | The partition — what you lost, fat against lean | Current figures, scans, nutritional status |
| Plan | The derivation, read down as a sum | Each step's formula, the goal editor |

**History is the dial repeated.** One per day at a fifth the size, same notch,
same rust over-run. The grid is also the range control — that is why there is no
range picker. Do not add one back; two segmented controls above the content is
what the screen looked like when it asked you to configure it before it would
tell you anything.

**Seven 44px targets do not fit a 320px screen.** Where `.mcell` cannot have the
width it takes the height: `min-height: 44px` and **no `aspect-ratio`**, because
aspect-ratio makes the width follow the height and pushes the grid off the edge.

**Body answers its question first.** The partition, not the current figures. A
number you already know is not news and does not earn the top of a screen.
`partitionPanel()` states the split and stops; it does not congratulate anyone.

**Plan is the arithmetic.** Principle one — every figure shows its working — is
the structure, not a button called "Show the maths". Each `.drow` opens the
formula behind it, and the adjustable parts are edited from the line they belong
to, so the chain stays a chain.

**Settings are not the plan.** Food database, appearance, backups, tap-to-log
and erase-everything live in `openSettings()`, reachable from Plan's gear and
from the ••• control. Do not file them back onto a screen about your calories.

## 7. Glance, then dig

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

## 8. Motion

State only. 120 / 180 / 280ms, exponential ease-out (`--e-out`, `--e-move`).

**Nothing overshoots.** A readout whose number springs past its value and settles
back reads as unreliable, which is the opposite of the product.

`.screen.active` animates *into* opacity 1 without `animation-fill-mode: both` —
with `both`, a renderer that never runs the animation pins the screen at opacity
0 and ships blank. `prefers-reduced-motion: reduce` collapses every duration,
pseudo-elements included.

## 9. Interaction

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

## 10. Surfaces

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

## 11. Copy

Set by PRODUCT.md; the parts that bind visual work:

- State what happened, not how to feel about it. No praise, no theatrical
  warnings. This is why the headline figure does not turn red when over: the
  hatched over-run and the label already say which side of the line it is.
- Every figure can show its working.
- No em dashes in new copy. No marketing register.
- Button labels are verb + object.

## 12. Shipping

`index.html` is the whole app. When it changes, **bump the build id in `sw.js`**
(`const CACHE`) and in the Plan footer, or an installed phone keeps serving the
cached copy. The version chip, the Plan footer and the cache name must agree.
The two `<meta name="theme-color">` tags and the `applyTheme()` fallback must
carry the current ground colours.

## 13. Verifying a change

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
