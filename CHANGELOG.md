# Caliper — version history

The version is shown in the corner of the top bar and on the Plan screen, so you
can always tell which build a phone is running. It is deliberately not part of
the Home Screen label.

## 3.0 — Kauai, and the rusks that thought they were milk

**144 Kauai rows**, and the Ouma range rebuilt from verified figures. The table
holds **10,783 foods**. The version steps to 3.0 because the row format gained
something: a food can now carry more than one barcode.

### Kauai

The smoothies at both sizes, the wraps, quesadillas and burritos, the poke
bowls, salads, breakfasts, juices, the McCafé-equivalent coffee range, protein
bars, biltong sticks and the whey. From the FatSecret South Africa brand
database, which quotes most of them against a stated volume or weight, so the
serving on the row is the cup or the wrap you actually order rather than a
figure worked back from a density.

One row had to be repaired: an iced cappuccino of 74 kcal listed with **308 g
of protein**. A macro that on its own supplies more energy than the whole
serving holds is a misplaced decimal point, and shifting it back one place at
a time — 308 to 30.8 to 3.08 — is the only repair that can be justified.
Anything else would be inventing a number.

Trace nutrients are derived per class as usual, but the class that supplies
them is now chosen separately from the composition class. Those answer
different questions: a chicken wrap carries poultry's micronutrients, but its
fibre and sugar follow the wrap. Using the poultry row gave the wrap 6.5 g of
fibre per 100 g, because the Woolworths poultry products that ratio was
measured over carry almost no carbohydrate and it is unstable there.

### Ouma

The reported problem was real. **Ouma Muesli Rusks read 18.9 g of protein** —
8.9 with a 1 in front of it — and because energy is computed from the macros,
the calories were wrong too. Around it were five more faults in the same range:
condensed milk rusks measured **per 100 millilitres**, two rows with every
trace nutrient at zero, one name reading "Buttermilk Rusk - Ouma - Ouma", and
two rusks with no brand on them at all.

The whole range is now rebuilt from the FatSecret South Africa panels, with the
trace nutrients kept from the pack panels that were already sound and rescaled
where the macros beside them moved. Eight rows: buttermilk, chunky buttermilk,
muesli, condensed milk, plain, choc chip, three seed and wholewheat seed.

Corrections like these now live in a file of their own, spliced ahead of every
import. A hand-verified row retires the import it replaces — by name, and by
every barcode it claims — so fixing a figure no longer means finding and
editing whatever the crawler happened to produce.

### One food, several barcodes

Ouma's buttermilk rusks appear under three barcodes, one per pack size, and
the old format allowed one code per row. The choice was to invent three
different names or to leave two packs unscannable. Neither is good, so the
fourteenth field now takes a semicolon-separated list and every code in it
finds the row. The first is still the food's own identity, so nothing else in
the app had to change.

### Two classifiers reading the label instead of the food

**A buttermilk rusk is a rusk.** The dairy rules were tested before the baked
goods, so the entire rusk aisle came back as milk — carrying milk's
micronutrients, and measured in millilitres, because the liquid test was a
pure name match. Rusks are now caught before dairy, and a food only counts as
liquid if its composition class agrees that it is one.

**A protein powder is a protein powder whatever it is flavoured with.** Read
flavour-first, "Isocore Vanilla Ice Cream" was a dessert, "Clear Whey Isolate
Mango Pear" was fruit, and a strawberry milk whey was a dairy — 222 rows
carrying the micronutrients of the flavour rather than of the protein.

That one is not fixable by adding words to a list, because the products do not
reliably say "whey" in their names. It is fixed by reading the composition
instead: no ordinary food reaches 55 g of protein per 100 g, only isolates,
gelatin and dried egg white do, and those belong in one class anyway. So the
figure decides it, which no amount of flavour naming can defeat. Fifty-one rows
moved to where they belong; what remains above the old threshold are protein
bars and drinking chocolate, which really do carry that much protein.

### Also

Kauai joins Woolworths, McDonald's and Roman's in the branded-row ranking rule,
so a Kauai wrap sits below the whole food it shares a word with until the query
names the brand.

## 2.9 — Roman's Pizza

**151 rows**, covering the pizza range at every size and on both bases, plus
the pizza pies, lasagnes, salads and garlic bread. The table now holds
**10,639 foods**.

### Where it came from

Roman's publishes nutritional guides, but their site is a single-page app that
builds the menu from an API at runtime, so there is nothing in the page to
read. Two databases carry the same published figures in a form that can be:

- **Carb Manager**, 134 items. Whole-pizza panels quoting *total* and *net*
  carbohydrate, so fibre falls out of the difference and is real rather than
  estimated. Their pages link to ten siblings from the same brand, which makes
  the catalogue a connected graph — walking it from one seed reached every
  item and stopped when the queue emptied, which is what tells you the set is
  complete rather than merely large.
- **FatSecret South Africa**, the remainder. Fewer items, but quoted per slice
  and per 100 g, which is how the food is actually eaten.

Sugar, saturated fat and sodium are published by neither, so they come from
ratios measured across 40 real pizza panels in Open Food Facts.

### A pizza is logged by the slice

A large Roman's pizza comes cut into eight, so every large row carries a slice
serving alongside the whole pizza. The eight is not assumed: Four in One large
is 1,908 kcal whole in one source and 239 kcal a slice in the other, which is
eight to within a rounding error.

Getting the weights right took a second attempt. The first version derived a
weight from a fixed energy density, which is exactly backwards — every pizza
came out at 255 kcal per 100 g, and large slices ranged from 76 g to 99 g
depending on the toppings. Every large pizza off the same line weighs about the
same; what varies between a Hawaiian and a Fetaroni is how dense the toppings
are. So the weight is fixed per size and the density falls out of it, anchored
on two measurements rather than a guess: FatSecret weighs a small Pepperoni
Deluxe at 222 g, and Hawaiian appears in both sources at once — 235 kcal per
100 g and 1,651 kcal for a large — which puts a large at just over 700 g.
Slices are now a consistent 88 g and the density varies from 221 to 288
kcal per 100 g across the range, which is the shape the data should have.

### Three things the sources got wrong

**A pizza was read as its toppings.** The classifier tested topping words
before it tested for a pizza, so "Chicken 'n Mayo Bacon Large Traditional Base"
came back as a sauce and "BBQ Spare Rib & Mushroom" as a chicken portion —
both with the wrong composition class behind their micronutrients. Anything on
a named base is a pizza whatever is on top of it, and that is tested first now.

**A salad that was not a salad.** FatSecret lists Chef Salad twice: 95 kcal per
100 g, and a "1 meal (200 g)" of 762 kcal with 58 g of protein. Where a food is
quoted against more than one basis, the per-100 g one is taken — it is the
least ambiguous and the one that survives a data-entry slip.

**Two misspelled duplicates.** "Pizzza" and a "Chicken" that had lost its first
letter, both duplicating a correctly spelled row. Repaired, then deduped, so
they do not ship as second copies of a pizza that is already there.

A row called simply "Pizza" — no kind, no size, no base — is dropped rather
than shipped. It cannot be logged with any confidence and it would have sat at
the top of every search for the word.

### Also

The branded-row rule in search now covers Roman's alongside Woolworths and
McDonald's, so a pizza sits below the whole food it shares a word with unless
the query names the brand. "Chicken" still finds chicken breast; "Hawaiian" and
"Fetaroni" go straight to the pizza, because nothing else is called that.

### What is not here

The Mega Deals and other bundles. They are combinations of things already in
the table rather than foods in their own right, and nobody eats four pizzas as
one entry. Drinks are the ordinary bottled range, already covered.

## 2.8 — the things a daily user pays for

Seven changes, none of them about the food table. They came out of asking what
this app actually costs someone who opens it eight times a day, and what it
risks losing.

### The database was evictable and nobody had asked

`navigator.storage.persist()` was never called. That is not a small omission:
everything Caliper is for — months of entries, every scan, every food you
corrected — lives in IndexedDB and nowhere else, and by default that storage is
the kind a browser reclaims. Safari clears it after roughly a week of not
opening the site; Chrome clears it under storage pressure. Neither asks first,
and neither tells you afterwards.

Persistence is now requested at every launch, because the answer changes — it
is granted freely once a site is installed to the Home Screen. Whatever the
browser says is reported in Plan rather than assumed, including when it says
no, along with what to do about it.

The backup that already existed was manual, un-nudged, and kept no record of
itself, so the failure mode was silent and total. Exporting one now records
when, and Plan states the age of the last one in plain terms — *"Last backup 47
days ago"*, emphasised once it is over a month. It is a readout, not a nag.

### It made you retype what you ate yesterday

Principle 4 says the quickest route to a logged item wins. There was no route
at all to *the same thing again*: no way to repeat a meal, no way to copy a day.

Every meal heading now carries a repeat control, and the Meals heading a *Copy a
day*. Both list the last fortnight of days that have something in them, with
what was in them and what it came to. A repeat copies the logged entries rather
than looking the foods up again, which means it reproduces what you actually
ate — the weights you used, the figures at the time — instead of whatever the
table says about those foods today.

### It made you retype the portion, too

`bumpUse` has always recorded that you used a food and when. It now also
records what you weighed out, and the portion sheet opens on that instead of on
whatever serving happens to be first in the list. If you eat 150 g of chicken
breast, the app stops asking every time, and says which figure it opened on so
the pre-fill is never silent.

The quantity is always derived from the remembered weight, including when the
serving it was logged by has since gone — otherwise the sheet opens claiming
"1 × breast" above a gram figure that is not one breast.

### You could not correct a bundled figure

*Correct these values* appeared only for products looked up online and foods you
made yourself. Which was defensible when the bundled table was 288 curated rows
and is not now that it is five thousand packs somebody else photographed — the
first design principle is that a figure you can see is a figure you can audit,
and spotting a wrong bundled figure and being unable to fix it contradicts it.

Any row can be corrected now. Correcting a bundled one forks it into a food of
your own, which then shadows the original in search; the row itself is left
alone for everything else. The fork carries the composition class across, so a
corrected food keeps its micronutrient estimates instead of falling back to the
mixed-meal default.

### Four things on a plate meant four trips through the picker

The portion sheet gained a second way out — *Add and keep going* — which logs
the item and puts the search back in front of you. *Add to log* still ends the
whole flow, so logging one thing costs exactly what it did.

### It could not tell you what fits what is left

Today knows how many calories and how much protein remain. A new **Fits** tab
turns that into a list: foods ranked by protein per calorie, filtered to those
whose ordinary serving still fits inside what is left. Not a recommendation and
not encouragement — a sorted list, which is as far as this app's register goes.

It had to be rebuilt once. The first version drew on the whole table and was
useless: a list sorted by protein per calorie is precisely the list that
promotes a mistyped protein figure to the top, and it came back led by a salt
grinder recorded as 100 g of protein per 100 g, a vinegar at 30 g, and a
multivitamin. Ranking by an extremum maximises exposure to bad data.

So it draws on a smaller and truer pool: the hand-written reference rows, plus
everything you have logged at least once and therefore already vetted, plus
your own foods. Two sanity limits sit behind that — nothing carries more
protein than an isolate, and protein cannot supply more energy than the food
contains. What comes back now is whey, tuna, turkey breast, hake, egg white and
the game cuts, which is the right answer.

### Sixteen groups of everything

With ten thousand rows, "cheese" returns a wall of packaged cheese. Search now
has group chips — Meat, Fish, Dairy, Grain and the rest — that narrow the pool
*before* it is scored rather than after it is capped, because trimming a list
that is already capped at sixty leaves you with four cheeses instead of the
sixty you asked for.

### Also

A word that is the start or end of a longer word you typed now counts as a
match in the typo pass, so `mieliepap` finds pap and `chickenpox` would find
chicken. Only the two ends count: allowing a match anywhere inside means
"strawberry" contains "raw", and then every raw food answers a search for
strawberries.

And the version is stated in one place at last. It was written into the markup
and again into the settings footer, and the footer had been reading 2.3 for four
releases — the sort of drift only a single source actually prevents. Both now
come from `APP_VERSION`.

## 2.7 — typing it wrong, and tapping the wrong thing

Two ways the food picker punished ordinary mistakes.

### It could not find what you could not spell

Search compared the query to the food name letter for letter. That works right
up until the name has an accent in it, and this table is now full of them:
droëwors, jalapeño, crème fraîche, pâté. Nobody types the accent, so those rows
were effectively unreachable — the app held the food and would not admit it.

Both sides of every comparison are now folded to their base letters before
anything is compared. The mechanism is Unicode NFD, which splits a letter from
its accent so the accent can be dropped; the handful of letters that carry no
separable mark — ø, ß, æ and their kind — are spelled out by hand instead.
`droewors` finds Droëwors, `jalapeno` finds Jalapeño, `creme fraiche` finds
Crème Fraîche. So does typing the accent, as before.

### It could not find what you nearly spelled

Folding does nothing for a plain slip of the finger, and a search that returns
nothing tells you nothing — you cannot tell a missing food from a mistyped one.

There is now a second pass that allows for a typo. It runs **only when the
literal search has already come up with fewer than five results**, so a query
that works costs exactly what it did before; a query that does not now gets a
second chance rather than an empty list. Each word of what you typed has to
land within a bounded edit distance of some word of the name, and the score
falls with every edit needed, so a repaired match can never outrank one that
needed no repair.

`boerwors` finds Boerewors. `chikcen` finds chicken. `avacado` finds Avocado,
`brocoli` Broccoli, `spagetti` Spaghetti, `bilton` Biltong, `kudo` Kudu.

The distance is computed inside a diagonal band only as wide as the budget
allows, and abandoned the moment a row's best cell exceeds it, which keeps the
fallback near 20 ms across ten thousand rows — and it sits behind the same
45 ms debounce as everything else.

The first version of it was too generous and had to be tightened. It let a
query word match if either word was a prefix of the other, which sounds
harmless until you meet a product called "B-well Canola Mayo": that name breaks
into a fragment `b`, every query starts with some letter, and so `boerwors`
returned mayonnaise. Fragments of two letters or fewer are now dropped rather
than matched against, and a query word that short has to match outright — every
edit to a two-letter word makes a different word, not a typo of the same one.

### Mis-tapping a row cost you the search

Picking a food closed the picker and opened the portion sheet in its place. Tap
the wrong row — easy, in a list of sixty — and there was no way back. The × put
you on the day, and you started the whole thing again, retyping what you had
just typed.

The portion sheet now opens **on top of** the picker rather than replacing it,
and carries a back arrow. Going back reveals the search exactly as you left it:
same query, same results, same scroll position, because it was never torn down.

The ways out mean different things, which is the point:

- **Back** closes the portion sheet only. You are in the search again.
- **×, tapping the backdrop, or Escape** dismisses the whole add-food flow, which
  is what they have always meant.
- **Add to log** closes both, as before.

The scanner already stacked on the picker this way, so the visual behaviour is
nothing new — it is the food rows and *New food* that were closing the sheet out
from under you. Both now stack, and so does *Correct these values*, which
previously dropped you out of the flow after fixing a label.

`openSheet` grew an optional `onBack`; a sheet without one looks and behaves
exactly as it did, so nothing else in the app changed.

## 2.6 — the scanner stops needing the internet

The barcode scanner worked. What it could *find* did not: `lookupBarcode`
checked the products you had already scanned, then went to Open Food Facts,
and that was the whole search. The bundled table — 3,194 foods after 2.5 —
carried no barcodes at all, so it could never answer a scan. Every first scan
of a product was a network round trip, and offline it was nothing at all.

The table now holds **10,488 foods, of which 5,027 carry the barcode off the
pack**. A scan checks them before it reaches for the network, so most scans in
a South African shop now resolve instantly, and they resolve with the phone in
aeroplane mode.

### Which products

Three pulls from Open Food Facts, in order of how likely a scan is to hit them:

- **Every product whose barcode begins 600 or 601.** Those are the GS1 prefixes
  issued to South African companies, so the pack was registered here — this is
  the set a trolley in Pretoria is actually made of.
- **Every product tagged as sold in South Africa**, which catches imports that
  carry a foreign prefix but are stocked here.
- **Named brands off local shelves**, kept only where the entry is SA-tagged or
  SA-registered — with one deliberate exception. Indomie's two-minute noodles
  are everywhere here and carry Indonesian and Nigerian barcodes, so nothing in
  the first two rules would have found them. They are in by name.

The brand pull needed that filter. Searching Open Food Facts for "Shoprite"
returns a European chain of the same name, "Kikkoman" returns 291 products
sold nowhere near here, and shipping those would have been padding.

### Game meat

Forty-eight rows, since it is a real part of eating here and the table had one
line of ostrich. Kudu, springbok, impala, blesbok, gemsbok, eland, wildebeest,
hartebeest, waterbuck, duiker, zebra, warthog and bushpig, raw and grilled;
Cape buffalo, bison, elk, wild boar, hare and crocodile; guinea fowl, pheasant,
quail, wild duck and goose; and what the meat actually gets turned into — kudu
and springbok biltong, game droëwors, venison salami, game boerewors, venison
sosaties, potjie and pie.

Where the USDA covers the species — antelope, deer, bison, elk, boar, buffalo,
the game birds — the row is marked `usda` and carries its figures. The southern
African species are marked `est`, derived from the antelope baseline, because
that is honestly what they are: game muscle is remarkably consistent at roughly
22 g of protein and 2 g of fat per 100 g, and pretending to a precision nobody
published would be worse than saying so.

### Two ways the imported data was wrong

**Barcodes that were not barcodes.** Sixty-five entries carried codes of five,
six, seven, nine, ten or eleven digits. No scanner will ever produce those, so
they were a row that could never match. The code is kept only at a real EAN or
UPC length; the product stays searchable without one.

**Fibre larger than the carbohydrate it is part of**, on 207 rows. South African
and European labels declare carbohydrate *excluding* fibre while this table —
look at the oats row, 66 g of carbohydrate of which 10.6 g fibre — follows the
convention where it is included. Rows entered under the other convention came
through with more fibre than carbohydrate. Fibre is clamped to the carbohydrate
beside it.

A third check was added while looking: no protein, no carbohydrate and no fat
means no food energy, so a salt grinder claiming 40 kcal is a typo. Drink is the
exception, where ethanol carries the energy and no macro column ever records it,
so anything reading as alcohol keeps its figure.

### The bug that ate cheddar

Worth writing down because it destroyed data and the first fix did not go far
enough. The splice that merges imported rows into the table resolved a name
clash in favour of the *incoming* row. That is right for the five branded lines
2.5 replaced on purpose. It is badly wrong for a generic one: an entry called
"Cheddar cheese" is one photographed pack, while the row already there is the
USDA reference figure for cheddar. Twenty-four hand-written rows were overwritten
before it was caught — cheddar dropped from 404 kcal to 186, a peach became
196 kcal and 20 g of fat, an orange picked up 2,400 mg of sodium, and olive oil
acquired 8 g of carbohydrate.

The rule is inverted: the hand-written rows always win, and an import that
collides with one is dropped. Twenty-four are now skipped on every run. The
splice also rebuilds that spine from the pristine backup each time rather than
from the file it is editing, so the same mistake cannot accumulate silently and
a damaged file repairs itself on the next run.

### Keeping search usable at thirty-six times the size

Two changes, because a table this size is no longer free to scan.

The searchable string for each food is built once and cached against the name
it came from, along with its brand token and whether it is a packed product —
work that used to be redone for every food on every keystroke. That roughly
halved the cost.

Then the local search was given a 45 ms debounce. It had been running
synchronously on every `input` event, which was invisible against 290 rows and
is not against 10,488. Forty-five milliseconds sits below the gap between
keystrokes in a burst of typing, so a fast typist now pays for one search
rather than eight, and still sees results land as they stop.

Parsing the table is now the other cost worth naming: ten thousand rows and
their barcode index take about 90 ms on a laptop and several times that on a
phone. That used to happen the first time you searched, which put the pause
directly in front of the first thing you typed. It now runs on an idle callback
once Today has painted, so by the time the food sheet opens the table is
already standing by.

The ranking rule from 2.5 was widened to match: a row carrying a barcode is a
packed product, and it sits below the whole food it is made of unless the query
names its brand — which, for a packed product, is the word its name starts
with. "Chicken" finds chicken breast. "Indomie" finds Indomie.

## 2.5 — the shelves you actually buy from

The bundled table was 288 foods: whole ingredients and South African staples,
the things a recipe is made of. That is the right spine for a food database and
the wrong answer to "I had a Big Mac". Two of the places most likely to feed a
Pretoria student — the Woolworths shelf and the McDonald's counter — were
represented by five rows between them, so the common case fell through to an
online lookup that Open Food Facts often could not answer for South Africa.

The table now holds **3,194 foods**. The additions are the McDonald's South
Africa menu and the Woolworths South Africa range, and they work with the
network off, which is the point of bundling them.

### Where the numbers came from

Nothing here was invented to fill a column. Every row carries the same `src`
flag the app already shows when you pick a portion, and the flags mean what
they say:

- **2,129 rows marked `fs`** — energy and the three macros as published in the
  FatSecret South Africa database. That is the McDonald's SA menu (145 items,
  including the ones that only exist here: the Boerie range, McFeast, the SA
  Breakfast, Stoney, creme soda, V-cut wedges, the Low GI sandwiches) and the
  Woolworths range.
- **608 rows marked `panel`** — Woolworths products read straight off a pack
  panel, via Open Food Facts. These are the best rows in the set: real fibre,
  sugar, saturated fat and sodium rather than derived ones.
- **215 rows marked `est`** — menu items the McDonald's SA site lists with a
  calorie figure and nothing else. The calories are theirs; the split into
  protein, carbohydrate and fat is the measured split of the nearest item that
  does have one.

FatSecret publishes four numbers and stops, so fibre, sugars, saturated fat and
sodium had to come from somewhere for those rows. They are not guesses dressed
up as data: for McDonald's they are the medians of 118 real McDonald's nutrition
panels, and for Woolworths the medians of the 608 real Woolworths panels above,
both taken per composition class. A Woolworths cheddar's saturated fat is
derived from what Woolworths cheeses actually declare.

### Repairing the source data rather than trusting it

Crowd-entered nutrition data is wrong in specific, detectable ways, and it was
worth catching them rather than passing them through.

The common failure is a kilojoule figure typed into the kilocalorie field —
South African packs lead with kJ, so a product reads 303 kcal per 100 g when it
means 303 kJ, which is 72. The check is arithmetic: energy has to be makeable
from the macros standing next to it. Where a declared figure and 4·protein +
4·carb + 9·fat disagreed by more than a quarter, the macros were kept and the
energy recomputed, because the macros are the part that was read off the label.
That reconciliation ran on every imported row, so a food's calories and its
macros can no longer tell you two different stories — 167 Woolworths rows were
repaired that way, and a further 33 McDonald's ones.

Serving weights got the same treatment from the other end. A serving weight is
always an assumption; the per-serving macros are the measured part. Where an
assumed weight implied an energy density no food of that kind can have —
McDonald's fries landing at 412 kcal per 100 g, which is denser than the oil
they are fried in — the weight is what gave way, pulled back to the edge of a
plausible band while the macros stayed untouched. Logging a regular fries still
gives you the figure McDonald's publishes; the per-100 g column now also makes
sense.

Rows that could not be repaired were dropped rather than shipped: 41 Woolworths
entries with no usable macros at all, 5 with no name, and a handful whose
numbers stayed impossible after every check.

### Searching a table twenty times larger

Adding 1,893 branded rows to a 288-row table breaks search by flooding it.
Typing "chicken" should not return a hundred Woolworths chicken products before
it reaches chicken breast.

A branded row now carries a ranking penalty that lifts only when the query
actually names its brand. "Chicken breast" finds the ingredient; "Woolworths
chicken" finds the products; "Big Mac" finds the Big Mac, because an exact-ish
name match still outscores everything. Search over 3,194 rows measures under
5 ms, so the linear scan stays.

### A parser that swallowed its own comments

`parseCoreFoods` split the bundled table on newlines and treated every line as
a food. That was fine while the table was one unbroken block, and stopped being
fine the moment it had a section marker in it: the comment parsed into a food
named `/* --- brand ranges --- */` with `NaN` for every nutrient, and it would
have shown up in search.

Blank lines and comment lines are skipped now. The line's index in the raw
table is still what becomes its id, rather than its index among the survivors —
a food's id is written into every entry you have logged against it, so it must
not shift when a line is added above it.

## 2.4 — what an audit found

Nothing here was reported by using the app. All of it came out of a pass that
measured the thing against its own written rules — PRODUCT.md's contrast and
hit-area floors, DESIGN.md's palette — and found the places where the code had
drifted from them.

### The camera kept running

Closing a scanner with the × left the camera on.

`openSheet` bound the close button to `api.close` *before* the sheet's body was
built. Both scanners replace `api.close` with a version that stops the camera
first, and that replacement never reached the button, which was still holding
the original function. Tapping the backdrop or pressing Escape read the
property at call time and worked correctly; the × — the obvious way to close a
sheet on a phone — did not. The video track stayed live, the camera indicator
stayed lit, and nothing released it short of reloading.

The button is bound to a thunk now, so every route out of a sheet runs the same
close. A `sheetclose` listener sat beside the override as a backstop; nothing
in the file ever dispatched that event, so it had never once fired. It is gone
rather than fixed — a dead safety net is worse than none, because the next
reader assumes the cleanup is covered.

### The icon was still the old build

The app icon and the manifest were a design generation behind: brass on
graphite, and a cool grey `#ECEFEE` for the splash. Moss drench replaced both
in 2.0 and neither followed, because neither is visible from inside a running
app. The mark itself was fine and is unchanged — it has been recoloured pixel
for pixel into the current accent on the current ground, and the manifest now
carries the daylight ground.

The service worker serves everything but the page cache-first, so the cache key
moves with this version. Without that the old icons would have stayed on an
installed phone permanently.

### Colour that missed its own floor

- **The fat rung failed in the dark.** `--s-fat` read 2.84:1 against its own
  track, under the 3:1 this app holds data marks to. It has moved the smallest
  step that clears it. It could not move further: at the value that would make
  it legible as text it lands 1.19:1 from the carb rung, and the band stops
  being ordered by lightness — which is the entire reason it survives colour
  blindness.
- **So the series got a text rung.** A gram figure in a food row is text and
  owes 4.5:1; an arc is a mark and owes 3:1. One value could not do both at
  night. `--s-pro-text` / `--s-car-text` / `--s-fat-text` split the two, the
  way `--good` and `--good-text` already did.
- **Nothing in the ink ramp was legible on `--surface-3`.** Chips, the
  segmented control and the version chip all sat between 3.6:1 and 4.2:1.
  `--surface-3` is also `--track`, which DESIGN.md fixes, so the ink moved
  instead of the bed. Both states of a segmented button are now `--ink`; the
  raised pill and a weight step carry the selection, which is work colour
  should not have been doing anyway.
- **`--ink-4` is a shade, not an ink rung**, and it was setting the placeholder
  dash in the readings table at 3.30:1.
- **The partition bar wore two macro colours backwards.** Body fat was drawn in
  the protein colour and lean mass in the fat colour — very nearly the
  opposite of what each swatch means everywhere else in the app, on the one
  screen that carries the central claim. Swapped, the mapping states something
  true: fat mass wears fat's colour, lean mass wears the colour of the macro
  that builds it, and they are the best-separated pair in the band.

### Measurements that had drifted

- `--act-h` said 74px. The action bar is 81. Every bottom clearance in the app
  is derived from that token, so all of them were seven pixels optimistic.
- The sheet capped at `92vh` while the shell is sized in `100dvh`. Installed,
  the two agree; in Safari before install they do not, and a full sheet put its
  bottom action under the browser's own chrome.
- The rail at the bottom of the action bar — which is both the position
  indicator and the way you jump between surfaces — was a 20px tap target
  against the 44px this app commits to. It draws at 20px still, because four
  4px pips is what reads as a handle, but it now takes the same invisible 44px
  box that `.btn.sm`, `.chip` and `.switch` have always had.

### Hairlines you could not see

`.topbar.stuck` reveals a border when a surface is scrolled. The border was
`--line`, which is 1.12:1 against the ground — the state changed and nothing
about the screen did. It is `--line-strong` now. Both dark hairline rungs also
moved up a step: at `#1C3020` a divider inside a list was 1.13:1 against the
surface it sat on, and a hairline nobody can see is not a hairline.

### Smaller

- The two Body charts carried `role="img"` with no label. The Today dial had
  always named itself; the line, bar and stacked charts now do the same, from
  their own data. The 31 day-dials in the month grid are marked decorative,
  since the cell button around each already announces the day and its total.
- Four `z-index` literals bypassed the named scale that exists to prevent
  exactly that. The tooltip keeps its own local value, which was never chrome.
- A failed sub-resource request in the service worker fell back to the app's
  HTML, so a font that missed came back as a document. It fails as a font now.

## 2.3 — the three bugs

### Swiping between surfaces

Two separate faults, both real, and together they explain why Plan in
particular felt like a dead end.

- **The panes never told the browser whose gesture it was.** Their
  `touch-action` was left at the default, so on a real phone the platform
  claimed every sideways drag on a scrollable element — and near the left edge
  it hands it to its own back-swipe. The panes now declare `touch-action:
  pan-y`: vertical is the browser's, horizontal is the app's. This is the fix
  that makes swiping work at all on a phone.
- **The bottom eighty pixels could not swipe.** The listener was on the deck,
  and the deck stops where the action bar starts. That band is exactly where a
  thumb rests on a phone held in one hand. The listener is on the shell now, so
  the whole screen swipes. A tap is unaffected, because the gesture only
  engages after ten pixels of sideways travel.
- **Charts were blocking swipes they had no need to block.** Anything that
  might scroll sideways was excluded outright, which put dead strips across the
  middle of Body and History even when the chart had nothing to scroll. The
  check now asks whether the thing can actually scroll right now.
- A horizontal trackpad gesture moves the deck too, so the app is navigable
  when it is opened on a desktop.

Verified by swiping back and forward from every surface at four thumb heights,
including on the action bar itself.

### History could expand but not collapse

"Show five more weeks" had no opposite. Five taps in you were looking at half a
year with no way back except leaving the screen. There is a **Show less** beside
it now, the pair only appears when it has somewhere to go, and a line underneath
says how far back you are looking.

### Open Food Facts searches that went nowhere

Not the app and not your connection: Open Food Facts sheds search requests when
its backend is busy and answers with a plain 503, roughly one attempt in three
at the time of writing. **A single failure ended the search**, which is why it
looked as though the service was not answering at all. It was answering, just
not every time.

- A 5xx, a 429 or a dropped connection is transient by definition, so the
  search now **asks again** — up to three times, with a short growing pause. A
  404 is not transient and is never retried.
- **The whole attempt is on a budget.** Three tries at the old twelve-second
  timeout would have been thirty-seven seconds before the app admitted defeat,
  which feels exactly like the failure it was meant to fix. Each attempt now
  gets what is left of about eleven seconds, and once that is gone there are no
  more attempts. A refused request comes back in milliseconds, so a genuine
  flake is still caught well inside the budget.
- If it is taking a while, it **says so** rather than sitting silent.
- The query asks for twenty rows instead of twenty-four. It is a picker you
  scroll a few rows of, on a service that is already shedding load.
- When it truly cannot be reached the message now says what still works:
  scanning a barcode uses a different endpoint and was never affected.

Checked against a stand-in server failing the way the real one does — one flake,
two flakes, permanent failure, and a dropped connection — and then against the
live service.

## 2.2 — History, Body and Plan

The three screens that never got the treatment Today did. Every figure and
every feature is still here; what changed is what each screen opens with.

### The fault they shared

Put side by side, all three had the same shape: tiles, then a chart, then more
tiles, then a table. They were built by accretion — every time something turned
out to be worth knowing, a card was added to the bottom and nothing was ever
taken away. That is not ugliness, it is indecision. A screen that shows you six
things has decided nothing about which of them you came for.

### History is a month of dials

- **One small dial per day**, the same instrument as Today at a fifth the size,
  with the same notch and the same rust over-run. A heavy run is visible as a
  run and weekends separate themselves without a label.
- **Both segmented controls are gone.** Food-or-training and the range picker
  used to sit above everything, so the screen asked you to configure it before
  it would tell you anything. The grid is the range now, and training is a mark
  on the days you trained. More weeks load on request rather than from a picker.
- **It opens with a sentence.** "Twenty-one days logged of thirty-five. You went
  past the notch on twenty-one of them."
- The macro-split chart, the week rollup and the training log became three
  doors rather than three more things to scroll past.

### Body opens with the partition

On a cut the question is not how much you lost but **what** you lost. That was
answered in card five of eight, behind four figures you already knew. It is the
reading now: the figure, a sentence naming the split, and one bar showing fat
against lean. The four current figures moved below the trend chart, where a
number you already know belongs.

### Plan is the arithmetic

- **The screen is the derivation.** Lean mass → resting rate → living →
  training → maintenance → your goal → today's target, read down as a sum with
  the operators in their own column. Every line opens the formula behind it and
  where the figure came from.
- Design principle one is that every figure shows its working. That used to
  mean a button at the bottom called "Show the maths". It is the structure now.
- **The goal is edited from the line it belongs to**, so the adjustable part of
  the chain sits inside the chain.

### Settings left Plan

Food database, tap-to-log, your details, backups, appearance and erase-everything
were filed alongside the arithmetic that sets your calories. They are not the
same kind of thing. They are a Settings sheet now, reachable from the gear on
Plan or from the ••• control. Plan holds the plan.

### Smaller things

- Seven 44px targets do not fit a 320px screen — that is arithmetic. Where the
  grid cannot have the width it takes the height instead, so a day stays a 44px
  target and only narrows.
- Plan stopped folding its sections. Folding earned its place when there were
  nine; with two, a jump index is more chrome than the thing it indexes.

Checked as before, plus a pass over all three rebuilt screens: the grid, its
cells, its doors and its paging; the partition and its split; every derivation
step, the goal editor, and that the settings sheet actually contains the
settings. No text below its contrast requirement, nothing interactive under
44px, no console errors, and logging a food still works.

## 2.1 — the tab bar is gone

Navigation, rebuilt. Every screen and every feature is still here; what changed
is how you move between them and what is permanently on the screen while you do.

### Why the old bar had to go

Five destinations of equal weight, one of which was not a destination at all.
You open Today dozens of times a day and Plan a few times a year, and the bar
gave them the same size and the same distance from your thumb. **Add** was the
most frequent action in the app wearing a destination's clothes in a row of
destinations. And it cost 56 px on every screen, including the ones you never
switch away from.

### What replaces it

- **The deck.** Today, History, Body and Plan sit side by side as one strip four
  screens wide, and you swipe between them. Nothing is hidden and nothing is
  unmounted; moving between surfaces moves the strip. The swipe only engages
  when the gesture is clearly sideways, and never when it started on a chart, a
  chip row or a slider, so nothing that scrolls horizontally has to fight it.
- **The action bar.** The bottom of the screen belongs to the thing you actually
  do. One wide button, thumb height, is Add food.
- **The handle is the rail.** Four segments above that button show which surface
  you are on, and the same element is what you tap or pull up to jump between
  them. A position indicator and a grab handle would have been two pieces of
  chrome each doing half a job.
- **The dial is three controls.** An arc opens that macro. The inner ring opens
  History. The middle opens the day in full. A figure opens the thing behind it,
  which is the rule the rest of the app already followed.

### The date strip is gone

It cost a permanent row under the header to show seven days, and it could not
reach the eighth. **The title is the control now** — it carries a chevron, and
tapping it opens a fortnight with what each day actually came to, a mark on the
days you trained, and a date field for anything older. On a day that is not
today, a "Today" button appears in the header to get back.

### Also

- The daylight background is lighter and less saturated. A full phone screen at
  the old value read tinted and faintly minty rather than like paper. The night
  ground went deeper and calmer to match. Every dependent rung moved with it.
- The page no longer scrolls as a document. The shell is fixed and each surface
  scrolls inside itself, which is what makes a horizontal deck possible at all.

Checked as before: every surface rendered in both themes at 320, 393 and 430 px
with computed colours and box sizes read back, plus a run through the new
navigation — swipe both ways, a vertical drag that must *not* switch surface,
the pull-up, the day picker, all three dial regions, and logging a food end to
end. No text falls below its contrast requirement and nothing interactive is
under 44 px.

## 2.0 — Moss drench

A complete visual rebuild. Every figure, every food and every calculation is
exactly where it was; nothing about what the app knows has changed. What changed
is what it looks like, and how much of it you have to read.

### The day is a picture now

- **Today opens with a dial.** Three arcs sized by the energy each macro
  contributed, a notch at four fifths of the way round marking your target, and
  the last fifth left open so going over reads as travel past a line rather than
  as a full bar. You can read the day without reading a word.
- **One inner ring is your last seven days**, on the same scale. Today outside
  it means heavier than usual; inside means lighter. A ring per day was tried
  and thrown away — six rings turn the middle into a bullseye and swallow the
  figure.
- **The screen lost most of its words.** The four micronutrient meters, the
  paragraph about what is left, and the three insight boxes are all still in the
  app; they are one tap away instead of one scroll away. Tapping the middle of
  the dial opens the day in full. Tapping an arc opens that macro — its
  fortnight, why its target is what it is, and the foods that actually made it up.
- **History and Body open with their picture too**, not with four summary tiles
  you had to read before you could look.

### Moss drench

- **The ground is part of the palette.** The page, the surfaces, the hairlines
  and the unfilled part of every meter are all the same moss, a step apart — the
  palest rung in daylight, the deepest at night. It is not white and it is not
  black in either theme.
- **The three macros are three rungs of one green band**, ordered by lightness.
  Earlier attempts were evenly spaced triads, which is what an algorithm makes
  rather than what looking at something makes. It is also safer: the band
  separates on lightness, and lightness is the one thing colour blindness leaves
  alone.
- **Rust means exactly one thing: past target.** It appears nowhere else — not
  on delete, not on errors, not for emphasis.
- **Brass is gone.** What you can press is the deepest rung of the band in
  daylight and the brightest at night, so the colour that means "tap this" is
  inside the palette rather than imported into it.

### Carbohydrate is banded

Colour is not the only channel available. Carbs is drawn with fine banding
running across it — in the dial, in its swatch, in a meter, in an allocation bar,
in every chart and in the legend. Colour and texture both say which macro it is,
so neither has to carry it alone, and the mark is recognisable without reading a
key. The gaps are painted in the ground colour, which only works because the
ground is in the palette.

### Type

The Plex file in this folder has carried a **100 to 700 weight axis** since the
day it was added, and the app declared 400 to 600. Opening that up is where the
scale contrast comes from and it added no bytes. A figure that is the point of
its block is now set in the sans at a light weight; a figure inside a table or a
list row stays in the mono, where lining up matters more than presence.

Section labels became sentence-case headings on a rule. The markup had always
distinguished a heading from a label — one was written as a div, the other as a
span — so the two could finally be typeset differently in one rule instead of at
thirty call sites.

### Smaller things

- The weight trend on Body was drawn in the protein colour, so the loudest line
  on that screen was wearing the mark that means protein everywhere else. Scale
  weight is ink now.
- Total intake in History was drawn in a macro colour for the same reason. Also
  ink.
- A destructive button used white text on the flag colour, which is a light
  coral in the dark theme and was unreadable on it.
- The two theme-colour tags and the status-bar fallback carry the new grounds,
  so the notch area matches the page in both themes.

Checked the same way as before: every screen rendered in both themes at 320, 393
and 430px, with computed colours and box sizes read back. No text falls below
its contrast requirement, nothing interactive is under 44px, and logging a food
end to end still works.

## 1.11 — the readout stops looking like a card

A structural pass over how the app is put together. Every figure, every food and
every calculation is exactly where it was in 1.10; what changed is which things
look important and which things look alike.

- **There is an instrument now.** Every screen used to be six white rounded
  boxes stacked on grey — the energy readout, the meters, the micros, the log
  and the notes all drawn in the same container, so nothing on the screen could
  say it mattered more than anything else. The day's reading, and the workout
  clock, now sit on a dark plate that is the one instrument on their screen.
  Everything else is paper around it.
- **Sections have headings instead of shouting.** Section labels were 11px
  uppercase with wide tracking, used eight to twelve times a screen, which made
  the day's verdict and an empty snack bucket look identical. They are now
  ordinary sentence-case headings on a rule. The wording did not change; it was
  already written that way in the source.
- **Going over a target looks different from filling it.** An under-target bar
  at 100% and an over-target bar looked the same — both simply full. The target
  now sits at four fifths of the track with a tick on it, and an over-run
  crosses that line into a hatched lane. The remaining figure has its own
  column, so it stops moving as the digits change width.
- **The energy bar can be compared between days.** It divided by whichever of
  target or intake was larger, so a 3 100 kcal day and a 2 000 kcal day both
  drew a full bar. It is now pinned to the target, and each segment states its
  own energy underneath.
- **The food list reads down instead of across.** Energy — the number you are
  actually choosing on — was 12px grey inside a run-on subtitle, while the
  macros were one string that shifted sideways on every row. Protein, carbs, fat
  and energy are now four fixed columns that line up down the whole list, in
  the search results and in the day's log alike.
- **Plan is navigable.** It was one 4 400px scroll, so reaching your height
  meant passing the entire engine explainer. It is now nine folding sections
  with an index across the top, and it remembers what you left open.
- **Dropdowns look like dropdowns.** Every select in the app had its native
  control stripped off with nothing put back, so choosing your country or your
  RMR source looked exactly like a text box. They have a chevron now.
- **A settings row is tappable across its whole width**, not only on the switch
  at the far end of it.
- **Twelve rows of "Full body-composition scan"** were the one thing every
  reading had in common, so it is said once. Each reading now shows the step
  from the reading before it, which is what a reading log is for.
- **Thirty rows of "373 g protein · 296 g carbs · 158 g fat"** in History are
  now a deviation ledger: each day plots its distance from that day's own
  target against a shared zero line, so a heavy run is visible as a run.
- **Brass means you can press it.** The app's own principle, applied: notes and
  insights were painted brass despite doing nothing when tapped. They are plain
  recesses now, and colour on a note means a status rather than a brand.
- **Total intake is no longer drawn in the protein blue** it shares with the
  chart directly below it.
- **The weight trend chart** is a quarter taller. It is the most consequential
  chart in the app and it was the smallest.
- **Smaller things.** The "logged today" dot vanished against the selected day
  in the dark theme (1.87:1) and no longer does. The rate control ran off the
  edge of a 320px screen. The carb-shift slider was a 16px tap target against a
  44px commitment. Over-budget stopped turning the headline figure red: the app
  reports which side of the line you are on, it does not tell you how to feel
  about it.

Checked the same way as 1.10 — by rendering every screen in both themes at 320,
393 and 430px and reading back computed colours and box sizes. No text falls
below its contrast requirement and nothing interactive is under 44px.

## 1.10 — legibility, hit area, and no more calling out for fonts

A pass over how the app reads and how it takes a tap, rather than what it can do.
Nothing was added and nothing was removed; every figure and every food is where
it was in 1.9.

- **Secondary text is readable in daylight now.** The grey that carries portions,
  sources, dates and every form label sat at 3.2:1 against a white card in the
  light theme, well under the 4.5:1 that small text needs. It has been darkened
  in light and lightened in dark. Every piece of text in the app now measures at
  least 4.6:1 against what is actually behind it, in both themes, on every
  screen — checked by rendering the app and reading back the computed colours
  rather than by eye.
- **Placeholders** were at 2.5:1, which made them decoration. They now carry the
  same weight as the text they stand in for.
- **The macro meters are visible.** Fat and carbs were at 2.4:1 and 2.7:1
  against their own track — the two fills you check most were the two hardest to
  see. Both have been darkened for the light theme and re-checked for
  colour-blind separation; the dark theme was already fine and is untouched.
- **Everything you can tap is at least 44 px.** The delete-a-set button was
  31x26. Segmented controls, small buttons, filter chips and the settings
  switches were all between 26 and 38 px tall. The visual density is unchanged:
  each control now carries an invisible 44 px target centred on it.
- **Pinch-zoom works.** The page was locked at scale 1, which is exactly the
  wrong thing to do to an app full of 10 px figures.
- **Text follows your phone's text-size setting.** The whole type scale was in
  fixed pixels, so making text bigger in iOS or the browser did nothing at all.
  It is in rem now, and the layout was checked at 200% for overflow.
- **The typefaces ship with the app.** IBM Plex used to be fetched from Google on
  first paint, which meant a cold start on a bad signal waited on somebody else's
  server before drawing anything — awkward for an app that claims to open with no
  signal. The four faces are now served from your own host and cached with the
  shell. Caliper's only remaining network call is the Open Food Facts lookup you
  ask for.
- **Charts scrub without stalling.** The tooltip measured the chart's geometry on
  every single pointer event and rebuilt its markup each time. It now measures
  once per gesture and paints once per frame.
- **Callouts lost their left stripe** in favour of a full hairline border and a
  square radius.
- **Form labels are sentence case.** Field labels and section labels were sharing
  one 11 px uppercase treatment, which flattened the difference between a heading
  and something you are about to type into.
- The rest timer no longer floats on top of an open sheet.
- Choosing Light or Dark by hand now moves the status-bar colour with it, instead
  of leaving it to follow the phone's setting.
- The Home Screen label is **Caliper**, not "Caliper 1.10" — the build number
  stays in the corner of the top bar and on the Plan screen, where it was useful,
  and out of the app's name, where it was not.
- Scanner: the frame buffer is only reallocated when the frame size actually
  changes, and the screen no longer rebuilds itself two or three times in one
  frame when several things update at once. Scroll position survives a rebuild.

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
