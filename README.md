# Big Man Guns

Next.js 16 (App Router, TypeScript, CSS Modules) storefront for Big Man Guns.

The art direction is **editorial luxury meets modern sporting culture** — Apple's
clarity, luxury-editorial identity, and the character of a real gear shop. Four
brand colours, three typefaces, and one rule: *let the products be visually
expressive while everything around them stays calm, structured and easy to use.*

![the rebuilt homepage](preview/site-v2-desktop-top.png)

## Where this stands

The brief is a six-phase rebuild. **Phases 1 and 2 are done** — the design system
and the core layout.

| | |
|---|---|
| ✅ Design system | Carbon / White / Signal yellow / Warm stone; Manrope display, Inter body, IBM Plex Mono micro-labels |
| ✅ Header | Contact block + primary nav + five-category rail, with a mega panel that opens on hover *and* click |
| ✅ Hero | Split 45/55 editorial: brand argument left, selectable product stage right, category rail along the bottom edge |
| ✅ Homepage | All seven sections: hero · showcase · product editorial · brand statement · education · trust · closing |
| ✅ Inner pages | `/about`, `/contact`, `/training` — built from the brief's own copy so no nav link 404s |
| ✅ Dynamic homepage | Hero film + category rows driven by one admin-editable content model (`lib/home-content.ts`) |
| ✅ Admin editor | `/admin/homepage` — edit the hero film, poster, emblem, overlay strength, slogan and buttons; and every row heading, category and count |
| ✅ Compliance | Invented ratings, review counts and "best seller" badges removed |
| ⬜ Store | Category routes, product detail pages, working search + filters, stock, enquiry flows |
| ⬜ Education content | Article templates and real guides, once there is something to publish |
| ⬜ Contact form | Currently hands off to the visitor's mail client; needs a real endpoint |
| ⬜ Missing assets | Real photography for Camping / Fishing / Collectibles, verified city/state/PIN, published opening hours |

### The hero: one film, measured darkening

A single looping studio film, the metallic emblem over it — just under the
navigation, centred, covering the white middle of the footage — then the slogan
and two calls to action. There is no slideshow: one hero, nothing to rotate.

The overlay is not taste. The film is a **white studio**: measured mean 0.97
relative luminance across the top fifth, with a pure-white pixel in every
horizontal band. With no overlay the backdrop is ~1.0 and white type on it
measures **1.0:1** — invisible, and the silver emblem washes out completely.

And because the backdrop is a *moving* film, one frame is not a measurement. The
film is paused and seeked to 0.5 / 2.5 / 5 / 7.5 / 9.5 s, and the **worst pixel
across all five frames** is what gets reported:

| element | backdrop mean | worst | measured | needs |
|---|---|---|---|---|
| emblem (silver metal) | 0.081 | 0.150 | — | reads while < 0.35 |
| slogan | 0.054 | 0.093 | **7.36:1** | 4.5 |
| Explore Store (on the emblem's gold) | 0.577 | 0.577 | **11.35:1** | 4.5 |
| Enquire for Training | 0.041 | 0.047 | **10.87:1** | 4.5 |
| film pause control | 0.088 | 0.090 | **7.50:1** | 4.5 |

Three layers do it, and all three are static:

1. `.overlay` — the flat wash: **30 %** black. Deliberately light, so the
   film's edges stay bright and the studio footage is still the thing you see.
2. `.pool` — a soft radial (66 % at the centre, faded out by 74 % width) so the
   emblem has a bed without flattening the whole frame.
3. `.vignette` — corner falloff, for cinema.

**The buttons are the emblem's own yellow.** The dominant yellow sampled out of
`Big Man Guns Metallic Emblem.png` is **#F8C000** — a purer gold than signal
yellow's #F5C842, which is what "a bit more yellow" actually is in numbers. It
is now a token, `--bmg-signal-vivid`, so the button and the logo are literally
the same yellow rather than two yellows near each other.

**Assets.** The 3.1 MB source film became a **1.29 MB** silent MP4 — the audio
track was stripped, since background video is always muted and it was 128 kb/s
of nothing — plus an 81 KB poster frame. The emblem's 1.27 MB PNG became a
**227 KB** WebP, cropped to its real alpha bbox first. Both serve at `quality={90}`.

**The film is stoppable, and never starts for reduced motion.** A looping
background film runs longer than five seconds, so WCAG 2.2.2 requires a
mechanism to stop it — that is the small Pause control, bottom right. Under
`prefers-reduced-motion` the film never starts, the poster frame becomes the
hero, and the pause control is hidden because there is nothing to pause.

### The homepage is data, not markup

Everything below the header — the hero slideshow, every offer line, and each
product row with its heading and category — comes from one `HomeContent` object
in `lib/home-content.ts`, edited at **`/admin/homepage`**.

Two things worth knowing:

- **A row that cannot fill itself is topped up, never padded with a lie.** Pick
  "Snap Caps" for a four-card row and only one exists, so the other three come
  from the rest of the inventory and each carries a `From Shooting` style tag
  showing its real category.
- **A missing price reads "Price on enquiry".** The two Big Man Guns lines have
  no price supplied, so they say so rather than inventing a number.

⚠️ **Admin edits are browser-local (localStorage), not shared.** `.env.local`
holds no Supabase credentials and `lib/supabase.ts` falls back to a placeholder
anon key, so there is no server database to persist to. The stored shape is
already what a real table would hold, so wiring it up is confined to
`lib/home-store.ts` plus a route handler.

**The retired build lives in `legacy/components/`** — the full-bleed slideshow
hero, the GTA-style radial product wheel, the category ribbon and the tabbed
product grid. They are excluded from the build and typecheck (`tsconfig.json`
excludes `legacy/`), and they are superseded by the brief, which explicitly warns
against "generic ecommerce blocks" and against a hero that rotates on a timer.

Everything below this point that describes the slideshow, the wheel or the
ribbon documents that retired build. It is kept for reference.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## The cinematic intro

Every full load opens on a cold open: film letterbox, a 9mm round flying out of
the dark, the mascot lockup, **Equipping Shooters. Educating Minds.**, a loading
bar, then a wipe into the site.

![the round on stage](preview/intro-1-bullet.png)

`components/CinematicIntro.tsx` renders on the root layout (so it covers every
route) and `components/Bullet3D.tsx` supplies the round via
`variant="intro"`. The intro is a real loading screen: it holds until the page
reports `load`, with `HARD_MS` as a ceiling.

### It is gated on the 3D round

`Bullet3D` calls `onReady` after its first rendered frame. Nothing else in the
lockup moves until that lands (or `GRACE_MS` passes), so the first thing that
moves is the cartridge — not the logo arriving on an empty frame. The gate is
`animation-play-state: paused`, which freezes the whole animation clock
including delays, so every beat keeps its spacing from the moment it opens.

The bullet's own reveal is gated separately on the canvas having drawn, so it
can never pop in halfway through its animation.

### Smoothness rules

The whole intro animates **only `opacity` and `transform`** — the two properties
the compositor can run without touching paint. Concretely, the naive versions of
these were all removed because each one repaints the full frame:

| Was | Why it stuttered | Now |
|---|---|---|
| `filter: blur()/brightness()` on the canvas layer | re-filters a viewport-sized WebGL surface **every frame** | opacity + transform only |
| `clip-path` + `blur()` on the 640px logo | repaints the whole artwork per frame | masked rise — the art translates inside an `overflow:hidden` box |
| `blur(18px)` on the flare, `blur(6px)` on the glow | two full-screen filtered layers | multi-stop gradients, no filter |
| `backdrop-filter` on the skip button | re-reads the moving canvas behind it every frame | translucent fill |
| `blur(3px)` on the bar's leading edge | repaints as the fill grows | removed |

Two other things that read as "glitchy" and are now fixed:

- **The progress bar no longer re-renders React.** It used to `setState` with the
  raw float ~60×/sec, re-rendering the whole overlay including the logo image.
  The bar width is now written straight to the DOM through a ref each frame, and
  only the whole-number readout goes through state (≈100 renders total).
- **The 3D choreography is driven off the wall clock**, not accumulated frame
  deltas, so a dropped frame can't leave it drifting behind the CSS beats that
  share the same timeline. It also pushes its time origin forward across a
  `visibilitychange` pause, so returning to the tab resumes instead of jumping.

### It was cut back on purpose

The first pass had a boot-sequence label, six rotating loading tips, a scanline
overlay, a light sweep, a pulsing glow, divider ticks across the progress bar and
a glowing bullet glyph standing in for the slogan's full stops. None of it was
wrong, exactly, and all of it made the intro read as *generated* rather than
art-directed: stacked faux-technical chrome, every element glowing, nothing
willing to be quiet.

What that cost, and what replaced it:

| Removed | Why |
|---|---|
| `BMG /// BOOT SEQUENCE` | faux-terminal label; the slashes are a stock motif |
| rotating loading tips | generic filler text that says nothing about the shop |
| scanline overlay | a CRT texture over a photographic scene |
| progress-bar divider ticks | **vertical lines** across a 2px bar — pure noise at that size |
| bar's bright leading edge | a hard **vertical line** that read as a slider handle |
| light sweep | a transition, not a shot |
| pulsing background glow | a glow that breathes on a loop is the cheapest tell |
| blooming flare | replaced by one held light behind the lockup |
| glowing bullet glyph | the sentence already has full stops — let the punctuation be the accent |
| word-by-word slogan, logo scale-up-and-blur exit | too many things moving, then a stock transition preset |

The intro is now **24 DOM elements**. The bar is a plain 2px yellow fill on a
2px track, the loading row is a label and a number, and the only yellow in the
frame is the brand accent doing accent work.

### The round is framed honestly

`fit()` computes the cartridge's size against `CAM_Z_NEAR` — the distance the
dolly *settles* at — not the distance it starts from. Computing it at the far
distance left the round 1.6× oversized once the camera arrived, which is why the
design's "42% of the frame" never matched what rendered. It now spans a
deliberate fraction of the frame **width**, so it holds its composition on a
narrow screen as well as a wide one.

The environment map is 1024×512 with a couple of tight highlights in it: metals
are lit almost entirely by what they reflect, so crisper speculars in the map are
most of the perceived quality difference in the brass.

### Timeline (measured from the gate opening)

| Beat | At |
|---|---|
| cartridge flies in, whips through ~2 turns, settles | 0 – 1.8s |
| logo wipes up into place | 1.35 – 2.5s |
| slogan words land | 0.72 – 2.16s |
| loading bar starts travelling | 2.0s |
| bar reaches 99% (holds there only if assets are still loading) | 4.2s |
| bar snaps to 100%, letterbox closes, wipe to the site | 4.5s |
| overlay unmounted | ~5.75s |

**~6s end to end.** All of the timings are the five constants at the top of
`CinematicIntro.tsx`.

### The bar never parks

Progress is driven by the clock, not by load events, so it is *always* moving
and can never sit at one number. It tops out at 99% and only completes once the
page has also reported loaded — so a slow asset reads as "99%, waiting" rather
than a bar that finished and then stalled.

### Accessibility & safety

- `prefers-reduced-motion: reduce` skips the intro entirely — an inline script
  in `layout.tsx` flags `<html data-intro="off">` *before first paint*, so there
  is no flash of the overlay to CSS-hide afterwards.
- **Skip intro** (top right) and `Esc` both bail out immediately.
- Scroll is locked while it plays and released on exit.
- The page reveal is opacity-only on purpose: a `transform` or `filter` on
  `<body>` would make it a containing block and re-anchor every `position: fixed`
  descendant — the intro overlay and the age gate — to the body box.
- No WebGL (or a failed three.js chunk)? The round simply does not appear and
  the rest of the cold open plays. Verified by running with WebGL disabled.
- Sits above the age gate (`z-index: 10000` vs `9999`), so the order is always
  intro → age gate.

### Cost

The round is procedural geometry — no models, no textures. three.js stays in a
separate chunk (`next/dynamic`, `ssr:false`) and is only pulled in once the
intro runs. The film grain is deliberately *not* `mix-blend-mode` and is inset
by 8% rather than 60%: a full-bleed blended layer over a live WebGL canvas
forces a whole-stack composite every frame.

To play it only once per tab instead of on every load, gate on `sessionStorage`
in both `CinematicIntro` and the inline script in `layout.tsx`.

## The navigation

The brand mark in the header is the Big Man Guns logo (`public/bmg-hero-logo.png`).
Under the header sits a **nine-category ribbon** — each entry is an icon cut from
the supplied artwork and opens a mega panel of grouped subcategories on hover or
keyboard focus. It is pure CSS: the panel is a DOM child of its item, so moving
the pointer down into it keeps it open. No JavaScript.

![category ribbon with an open panel](preview/nav-mega.png)

| Category | Groups | Links |
|---|---|---|
| Shooting | Airguns · Ammo & Feeding · Accessories | 18 |
| Bags & Cases | Cases · Bags · Storage | 14 |
| Clothing & Shoes | Tops · Head & Hands · Legs & Feet · Protection | 19 |
| Knives & Tools | Knives · Tools · Field Gear | 15 |
| Training | Courses · Coaching · Range & Support | 16 |
| Collectibles | Replicas · Surplus · Display | 12 |
| Fishing | Rods & Reels · Tackle · Kit | 15 |
| Camping | Shelter · Camp Kitchen · Comfort & Light | 17 |
| Sale | Clearance · Deals · Featured | 12 |

**138 subcategory links**, all authored in `lib/categories.ts`. The five categories
that have artwork double as the hero slideshow.

### Cutting the icons

The nine icons come from one black-background sheet in `Downloads/`. Because the
background is pure black, the cutter treats brightness as alpha and
un-premultiplies the colour (`rgb ÷ alpha`) before writing RGBA — so the black
drops out, the yellow/white fills stay correct and the outer glow survives. Each
icon is then framed to a square with ~14% optical padding, so the set reads at a
consistent size at the 20–27px the ribbon renders them at.

Result: nine transparent PNGs in `public/nav/`, 21–45 KB each.

### Behaviour

- Below **1320px** the labels drop and only the icons remain.
- Below **960px** the ribbon hides entirely and the mobile drawer carries all nine
  categories as `<details>` accordions — the same 138 links, no extra payload since
  the ribbon's images never load while it is `display: none`.
- The header's contact block (phone / email / address) hides below 1320px. Inter is
  wider than the condensed face it replaced, so the header needs the extra room.

![mobile drawer with a category expanded](preview/nav-mobile.png)

## The hero slideshow

The hero fills everything under the header and the ribbon: a full-bleed category
banner, then a black CTA bar **below** the artwork. Nothing is laid over the
images — the arrows and dots are the only things inside the frame.

![hero slideshow](preview/hero-slideshow.png)

**One index drives everything.** `Hero` owns the slide index and both the slideshow
and the navbar ribbon read it, so the category on screen is always the category
underlined in the navbar — they cannot drift apart.

- Auto-advances every 4.5s. It never pauses, but the countdown restarts on any
  manual change, so clicking an arrow buys a full interval before the next advance.
- **Arrows** sit mid-left and mid-right, plus a dot per slide along the bottom.
- **Go to store** and **Training consultation** sit in the CTA bar under the
  artwork, on the same black as the hero, so no banner is ever covered.
- Hovering any navbar category still opens its subcategory mega panel while the
  underline stays on the current slide.
- Honours `prefers-reduced-motion` — no autoplay, no cross-fade.

`HeroSlideshow` takes a `fullBleed` prop; without it the component still behaves as
the old 16:9 box, so the two modes share one implementation.

### Why the banners are shown whole

`object-fit: cover` cropped the artwork at *every* viewport — **13.5% off the top
and bottom at 1920×900** — and it swapped to cropping the sides on a tall screen,
so the banners' own headlines were being cut by the frame. They now use
`object-fit: contain`, with a blurred, darkened copy of the same image behind each
one to fill whatever the frame has left. Nothing is cropped at any size.

### Buttons

Square (`border-radius: 0`), centred, on a flat black bar below the artwork — so
their contrast is fixed rather than photo-dependent:

| Element | Ratio |
|---|---|
| Primary — ink on yellow | **9.39:1** |
| Ghost — white on the bar | **19.4:1** |

They are the same height to the pixel (53px at 1440, 46.8px on a phone). They
weren't at first: the ghost carries a 1px border and the primary didn't, so the
ghost rendered 2px taller and 1px higher. The primary now has a
`1px solid transparent` border to match.

Below **500px** they can no longer sit side by side — "Training consultation"
needs ~250px of its own — so they go full-width and stack, aligned to each other
and to the bar's edges rather than wrapping into a ragged pair.

### Alignment & spacing

Everything is centred on one axis and the insets are deliberately close to each
other, so the frame reads as one object rather than several:

| | at 1440×900 |
|---|---|
| hero / artwork / dots / CTA row centre | all **720** |
| arrows | vertically centred in the artwork (449.7 vs 449.7) |
| corner brackets | 32×32, insets 25.92px on all four |
| dot inset from the artwork's bottom edge | 21.6px |
| arrow inset from the sides | 23.04px |
| CTA bar padding | 24px top / 24px bottom (content optically centred) |

The scrim on the image only does atmospheric work; nothing readable depends on it.

On a phone a full-height hero would eat the whole screen, so below 768px the
artwork frame becomes 4:3 and the CTA bar sits under it.

The thumbnails are the supplied 1670×941 artwork re-encoded to 1400px JPEGs in
`public/slides/`; `next/image` serves smaller variants per viewport.

## The product wheel

Nine products sit on a weapon-wheel HUD, the way GTA V shows your guns:

1. Holsters · 2. Snap Caps · 3. Belts · 4. Air Guns · 5. CO² Guns ·
6. Weapon Cleaning Kits · 7. Speed Loaders · 8. Apparel · 9. Training & Education

**The wheel is fixed — it never rotates, and nothing orbits.** Hovering a wedge
paints it yellow (outer arc + wedge tint + yellow icon) and **the highlight stays
on the last wedge you touched** until you choose another one.

The hub shows the product name, a `03 / 09` slot counter and a one-line blurb.
The 3D cartridge sits in the same hub, behind the text.

### Controls

| Input | Effect |
|---|---|
| Hover a wedge | Highlights it and updates the hub |
| Focus (Tab) | Same as hover |
| Click / `Enter` | Follows the wedge's link |
| `←` `→` `↑` `↓` | Step through products (focus follows) |
| `Home` / `End` | First / last product |
| Scroll over the wheel | Step through products |

## Popular products

A tabbed product grid — the classic retail pattern: heading, category tabs with
live counts, a 4-up card grid, and a "view all" button.

![popular products](preview/products-tabs.png)

- **Tabs filter in place** and are repeatable: All (9) · Airguns (4) ·
  Bags & Cases (4) · Holsters & Gear (1).
- Each card carries a brand line, a two-line clamped name, a **fractional star
  bar** (a grey row with a yellow row clipped over it, so 4.8 renders as 96%),
  the price, a struck-through "was" price, and an Add to cart button that
  increments the header cart badge.
- **One image box for mixed artwork.** The sources range from 2560×2560 to
  1600×387, so every card uses a 1:1 box with `object-fit: contain` and 12%
  padding — a wide rifle shot and a square pistol shot then read at the same
  visual weight.
- Responsive: 4 columns → 3 (≤1100) → 2 (≤780) → 1 (≤480).

Products are authored in `lib/products.ts`; prices use Indian digit grouping
computed locally so the server and client always render the same string.

## The store page

The store listing used to sit on the home page. It now lives at **`/store`**, so
the home page is the slideshow, the wheel and the product grid only.

![store](preview/store-page.png)

`app/store/page.tsx` is a server component (so it can export its own metadata)
that renders the client-side `SigSauerStore` under a slim back-link bar. The
header's *Store* link, the *Shop Store* button, the hero's *Go to store* CTA and
the footer link all point at `/store`.

## The cartridge

A 9mm round built entirely from procedural geometry — no models, no textures, no
image assets. It turns slowly on its own long axis and leans with the pointer.

It is lit by a small, procedurally-drawn studio environment. Metals are lit
almost entirely by what they reflect, so a dark environment map is what makes
metal look black — that was the fix when the cartridge first read too dark.

## Theme & typography

A light theme: warm off-white surfaces, near-black ink, yellow as the single
strong accent. Tokens are named by **role**, not by colour, so a re-skin is a
one-file edit (`app/globals.css`).

| Token | Value | Role |
|---|---|---|
| `--bmg-page` | `#f4f3ef` | page background |
| `--bmg-surface` | `#ffffff` | cards, panels |
| `--bmg-surface-2/3` | `#efede7` / `#e5e2d9` | subtle fills |
| `--bmg-ink` | `#14141c` | primary text |
| `--bmg-ink-soft` | `#3c3d49` | strong secondary text |
| `--bmg-gray` | `#5f6070` | secondary text |
| `--bmg-gray-2` | `#6a6b78` | tertiary text |
| `--bmg-yellow` | `#eeaf00` | brand accent (SIG SAUER) |
| `--bmg-yellow-deep` | `#8f6800` | yellow that must pass contrast on white |
| `--bmg-line*` | `rgba(0,0,0,.075–.26)` | hairlines and dividers |

### Type

- **Inter** — `--font-body` / `--font-ui`. Every piece of text you actually read:
  body copy, nav, buttons, labels, form fields.
- **Archivo** — `--font-display`. Display headings. It replaced Bebas Neue, which
  ships a single 400 weight and is caps-only; Archivo is a variable grotesque
  (400–900), so a headline can be genuinely heavy and tightly tracked instead of
  relying on one condensed style.

Swapping either family is one block in `app/layout.tsx`.

Contrast was measured against the rendered pixels rather than assumed — see
**Verified** below.

![category wheel](preview/wheel-light.png)

## Performance

- The cartridge is `next/dynamic` + `ssr:false`, so **three.js is not in the
  initial payload** (~175 KB gz initial; three is a separate ~133 KB gz chunk).
- Named imports from `three` keep that chunk tree-shaken.
- The render loop pauses via `IntersectionObserver` and `visibilitychange`;
  device pixel ratio is capped at 2.
- The wheel is static SVG + CSS — no per-frame JavaScript, no transforms that
  move under the pointer.
- `prefers-reduced-motion` draws a single static frame and kills transitions.

## Verified

Not assumed — measured in a headless Chromium. **The hero, at every breakpoint
1920 / 1440 / 1280 / 1024 / 900 / 768 / 480 / 390:**

- the hero section fills the viewport below the header at every desktop width
- **the CTA row never overlaps the artwork** — at all nine breakpoints the primary
  button's top edge sits below the artwork area's bottom edge (e.g. 822 vs 768 at
  1440×900), and the buttons are inside the hero section, not over the image
- both buttons compute `border-radius: 0px` and, on desktop, **identical heights
  and identical top edges** (53/53 at 1440, 50.8/50.8 at 768–1280)
- on a phone they are full width and **identical width and height** (354×46.8 at
  390) rather than a wrapped, ragged pair
- every centred element shares one axis: hero, artwork, dots and CTA row all
  centre on 720 at 1440, 384 at 768, 195 at 390
- the arrows sit exactly on the artwork's vertical centre (449.7 vs 449.7 at
  1440); the four corner brackets are 32×32 with a matching 25.92px inset
- 5 slides, 5 dots, 2 arrows; the active dot computes to `rgb(238,175,0)`
- clicking *next* and clicking a dot both move the ribbon underline to the
  matching category (Shooting → Bags & Cases → Clothing & Shoes → Knives & Tools)
- **every banner reports `object-fit: contain`** (5 of 5) with a blurred `cover`
  copy behind it — nothing is cropped
- CTA contrast on the flat bar: primary **9.39:1**, ghost **19.4:1**, kicker
  **9.95:1**
- subcategory links in the open mega panel measure **13.6:1** against the rendered
  panel — they had been dark-on-dark inside a `#181820 → #ffffff` gradient
- the ribbon computes to `rgb(11,11,15)` with no gradient; the header to
  `rgb(255,255,255)` with none
- the header's contact links compute to `rgb(95,96,112)` — they had been `#ccc`,
  a dark-theme leftover that was unreadable on the light header
- `display font` resolves to Archivo, `body font` to Inter
- `/` no longer contains the store listing; `/store` returns 200 with its banner
  and both products
- zero horizontal overflow and zero console errors everywhere

**The wheel:**

- all nine hit targets equidistant from the wheel centre (spread ≤ 0.1 px)
- no overlap between adjacent hit targets; none escape the stage
- hub name, counter and blurb optically centred on the wheel
- **nothing moves on hover** — pointer jiggle over a wedge leaves every element's
  position byte-identical
- **the highlight sticks**: hover a wedge, move the pointer to the far corner,
  and the hub still reads that wedge
- **no rotation**: element positions are identical before and after hovering,
  leaving, and keyboard selection
- all nine icons report the same upright aspect ratio
- zero console errors

## Structure

```
app/
  layout.tsx        fonts (next/font) + metadata
  globals.css       design tokens, reset, focus ring
  page.tsx          renders the hero
  store/page.tsx    the standalone store listing at /store
components/
  Hero.tsx          header, brand mark, slideshow state, wheel, grid, footer
  HeroSlideshow.tsx the category slideshow (full-bleed + boxed, arrows, dots)
  CategoryBar.tsx   the nine-category ribbon + mega panels + slideshow underline
  ProductGrid.tsx   the tabbed "Popular products" grid
  ProductWheel.tsx  the radial wheel (SVG geometry + hit targets + hub)
  SigSauerStore.tsx the store listing (sidebar filters, cards, quick-view modal)
  Bullet3D.tsx      the three.js cartridge
  icons.tsx         line-art SVG icons
lib/
  categories.ts     the category / subcategory tree (9 categories, 138 links)
  products.ts       the product grid's data
styles/
  hero.module.css   all hero styling
  catbar.module.css the ribbon + mega panel styling
  slideshow.module.css the hero slideshow (both modes) + overlay
  storepage.module.css the back-link bar on /store
public/
  bmg-hero-logo.png the Big Man Guns logo (navbar mark)
  nav/*.png         the nine cut-out category icons
  slides/*.jpg      the five hero slideshow banners
  hero-range.jpg    the range photo — no longer used by the light hero, kept on disk
legacy/index.html   the original single-file version, kept for reference
```

## Not done yet

The category links throughout are anchors (`#shooting`, `#shooting-air-pistols`,
…) — there are no product-listing pages behind them yet. Cart and checkout are
still to build: the cart badge is local state and checkout opens the auth modal,
but nothing is persisted. `SigSauerStore` remains a presentational section with
local state only.