# Laplace Research: identity concepts

Status: **for review**. Nothing on this branch changes the live site. Concepts live under `/redesign/`, are marked `noindex, nofollow`, and link to the existing pages for everything past the homepage.

| | |
|---|---|
| Review hub | `/redesign/` |
| Concept I, The Demon | `/redesign/demon/` |
| Concept II, Ephemeris (recommended) | `/redesign/ephemeris/` |
| Concept III, The Present Line | `/redesign/present/` |
| Screenshots | `/redesign/shots/` |

The first round (Frontier, Atelier, Engine) was set aside because it read like other AI-company sites. This round starts from material only Laplace has: Pierre-Simon Laplace's own writing and problems, the triangle mark, the model names and the published results.

---

## 1. The three concepts

### Concept I: The Demon (`/redesign/demon/`)
**Idea.** In 1814 Laplace imagined an intellect that knew every force and position, "for it, nothing would be uncertain". He wrote it in an essay about probability, the mathematics for everyone who is not that intellect. Laplace Research builds the next best thing: models whose uncertainty can be checked.

**Signature graphic.** Thousands of bodies follow one deterministic, divergence-free field. Outside the lens they are drawn as soft blurs (where each probably is). Inside a lens that follows the cursor (or drifts on its own on touch screens), they are sharp points with coordinates and their exact future paths.

**Page.**
- Hero: the field and the lens.
- Passage: the 1814 quotation lights up word by word as you scroll.
- "Four fragments": each model family is one thing the demon would know: what to look at (Oracle), which records are real (Signet), when to change its mind (Conviction), how sure to be (Tarot-Draw). Each has its own lens animation.
- "A copy is not a second look": the Playground sensor case as a ring meter.
- Then programs, evidence, open source, collaboration, log and footer.

**Identity.** Void black, bone ink, one orange for the act of observing. Wide-tracked mono wordmark, outline type for the uncertain half of a headline. The lens (ring, ticks, orange arc) is the reusable motif.

### Concept II: Ephemeris (`/redesign/ephemeris/`)
**Idea.** Laplace's other great work was celestial mechanics: predicting the sky. The logo is a triangle. The six Oracle models are named Vega, Altair, Deneb, Lyra, Aquila and Cygnus: the three stars of the Summer Triangle and their constellations.

**Signature graphic.** The hero is a real star chart (J2000 positions, stereographic projection, east to the left) of Lyra, Aquila and Cygnus over the Milky Way. Constellation lines draw in, then the Summer Triangle draws in gold. Hovering a star shows its catalogue position and its Oracle namesake.

**Page.**
- "Six stars, one horizon": the Oracle result as a sky. The horizon is the prior-only baseline (−0.21697), and every model sits below it, which is the honest result drawn as a picture. An ephemeris table repeats the values.
- "Four bodies": an orrery with the four families on their own orbits around the mark, with release dates as epochs.
- "The sunrise problem": Laplace's own example. Drag from 0 to 1,826,213 mornings and watch (n+1)/(n+2) and the dawn change. "Count a copy of the record" leaves n unchanged, the same distinction Signet is trained on.
- Then bearings (programs), readings (results), open sky, observing log and a footer with a small star plate.

**Identity.** Night navy-black, starlight ink, one gold for the triangle and the horizon. Thin display Inter, mono coordinates. Every family can get its own plate (a constellation-style figure), so the system scales to model pages.

### Concept III: The Present Line (`/redesign/present/`)
**Idea.** Everything is a forecast until it happens. Scrolling is time.

**Signature graphic.** A fixed orange "now" line with a live clock. A single path runs down the page. Above the line it is drawn as one solid line (it has happened). Below it is a fan of sampled futures with 50/80/95% bands. Text below the line is rendered uncertain (ghosted, offset and blurred) and resolves as it crosses the line. Section labels carry a forecast ("p = 0.86") that flips to "resolved" when you reach them.

**Page.**
- Hero line: "Everything is a forecast until it happens."
- Resolved: the four releases as resolved events.
- Your turn: five forecasts on fair dice and cards, each resolved on commit and scored with the Brier score, the same rule used for Tarot-Draw.
- Then open questions (programs with status), results, open source, collaboration, the past (log) and footer.

**Identity.** Paper white, ink black, one orange line. Heavy, tight Inter. The now line and fan are the reusable motif, and they suit timelines (agenda, changelog, research archive) naturally.

---

## 2. Recommendation

**Build the identity on Ephemeris, and borrow the Present Line's now-line for timelines.**

1. **It is the only concept that ties the mark, the names and the man together.** The triangle logo, the Summer Triangle, the Oracle names and Laplace's celestial mechanics are one story. Nobody else can tell it.
2. **It scales.** Star plates give each family a figure; ephemeris tables are a natural format for dense reference pages; the horizon chart is a reusable way to show a baseline. A light "day" variant (paper, ink, gold) can carry legal and documentation pages.
3. **It is institutional without being editorial.** It reads like an observatory, a serious scientific instrument, rather than a magazine or a developer-tool startup.
4. **Borrow, don't blend.** The Present Line's fan and now line work as the component for `/agenda/` and the research archive. The Demon is the boldest single page; its quotation and lens could become the `/about/` page.

Risks to decide on:
- The Oracle-name link must be confirmed as intentional before it appears in launch copy (see the claims ledger).
- Astronomy can drift toward "space company". Keeping the forecasting copy and real results on every screen prevents that.

---

## 3. Design system (Ephemeris, recommended)

### Typography
- **Inter** (self-hosted variable) for everything. Display at weight 200–250, large and tight (164 → 64px, −0.045em); headings 74 → 36px at 250; body 16–18px at 400.
- **Geist Mono** for coordinates, epochs, values, tables and labels (11–13px, +0.12–0.18em uppercase for labels).
- **Newsreader** retires.

### Colour
| Token | Night (story) | Day (reference, proposed) |
|---|---|---|
| `--bg` | `#04060f` | `#f6f4ee` |
| `--deep` | `#070b1c` | `#ffffff` |
| `--ink` | `#efe9dc` | `#0d1020` |
| `--dim` | `#8b91a7` | `#5d6275` |
| `--line` | `rgba(160,175,220,.16)` | `rgba(13,16,32,.12)` |
| `--gold` (triangle, horizon, focus) | `#f3c26b` | `#a8741a` |
| `--navy` (brand mark on light) | `#02338a` | `#02338a` |

Family accents: Oracle gold `#f3c26b`, Signet ice `#9fd3ff`, Conviction ember `#ff8a5c`, Tarot-Draw lilac `#c7b8ff`.

### Components
- Bar (transparent → solid on scroll).
- Star plate (chart canvas plus key and source note).
- Horizon chart (SVG, baseline as horizon).
- Ephemeris table.
- Orrery.
- Body list (epoch, name, two readings).
- Bearings grid.
- Readings row.
- Observing log.
- Footer with mini plate, legal entity, NVIDIA membership and disclaimer.

### Motion
- Lines draw in once; stars twinkle at low amplitude; the orrery turns slowly.
- The pointer gives a few pixels of parallax and hover readouts.
- Nothing moves text.
- All loops pause off-screen and in hidden tabs. Reduced motion draws one complete still frame and repaints it on resize.

The other two concepts' tokens are in their stylesheets (`demon/demon.css`, `present/present.css`) and share the same structure.

---

## 4. Accessibility

- **Structure:** every concept has a skip link, landmarks, and visible focus rings in each theme's accent (orange or gold). The first round's testing found low-contrast rings, so the rings now use explicit colours.
- **Mobile menu:** sets `aria-expanded`, closes on Escape and returns focus.
- **Canvases** are `aria-hidden`, and their meaning is restated in text: the hero notes, the plate key, and the ephemeris table that repeats the horizon chart. The horizon chart is SVG with `<title>`/`<desc>` holding every value.
- **Demos** use real buttons, radios and range inputs, and results announce through `aria-live`. The sunrise slider has presets for keyboard users.
- **Present Line:**
  - Uncertainty styling is removed on hover and `:focus-within`, and entirely under `prefers-reduced-motion`.
  - Text is never blurred above the now line.
  - Ghosting is capped so text below the line stays legible.
  - This still needs a dedicated readability check if that concept is chosen.
- **Reduced motion:** loops stop. The Demon passage shows the full quotation; the Ephemeris chart draws complete.
- **No-JS:** all content and links are static HTML.

## 5. Performance

- **Weight:** no frameworks and no third-party requests. Fonts are the two existing self-hosted files.
- **The Demon:**
  - 2,800 bodies (1,300 on phones) drawn as sprites into an offscreen trail buffer.
  - Future paths are computed only for bodies inside the lens.
  - Device pixel ratio is capped at 2.
- **Ephemeris:**
  - The Milky Way and background stars are painted once per size into an offscreen canvas.
  - Each frame only composites that layer and redraws the 24 named stars.
- **The Present Line:** redraws only on scroll and resize, through `requestAnimationFrame`, with no continuous loop.
- **All concepts:** loops pause off-screen and in hidden tabs.

## 6. Rollout plan

**Phase 0: decide.**
1. Pick a concept.
2. Confirm the Oracle-name story.
3. Decide on the day theme for reference pages.

**Phase 1: foundation (about 1 session).**
- Tokens and shell replace `site.css`, keeping the class hooks articles and model pages use.
- Move `lab.js` to `/assets/js/`.
- Ship the homepage.
- Validate with `tools/memberships.py --check`, a link check and Lighthouse.

**Phase 2: model families.**
- `/models/` becomes ephemeris tables.
- `/oracle/`, `/signet/`, `/convictionbench/` and `/tarot-draw/` get their own plate in place of stock photos. Article bodies keep their readable measure.

**Phase 3: research and timelines.** `/research/` and `/agenda/` use the now-line and fan for chronology and status.

**Phase 4: institution and legal.**
- `/about/`, `/collaborate/`, `/safety/` and `/brand/` move over; `/brand/` documents the new system.
- Legal pages and `404.html` use the day theme.

**Phase 5: assets.** Regenerate Open Graph and social images. `tools/og/`, `social/` and the Quarto system-card exports stay untouched until then.

Each phase ships on its own branch with desktop and mobile screenshots, and nothing reaches production before approval.

---

## 7. Preservation

The following are unchanged, and every concept keeps them:
- All URLs, metadata, JSON-LD, the feed, the sitemap and `llms.txt`.
- The legal entity line, the NVIDIA Inception membership and the disclaimer.
- Release dates, licenses and every published figure.
- Status labels (Released / Not yet published).

## 8. Claims ledger

Every figure in the concepts, with its source:

- **15 open-weight models, 4 families:** `/models/`.
- **Oracle:**
  - Six adapters on Inkling 2 Mini, LoRA r16, Apache-2.0, released 2026-12-01.
  - Held-out rewards: Lyra −0.24938, Vega −0.23291, Aquila −0.26338, Altair −0.23034, Cygnus −0.25811, Deneb −0.26787.
  - Prior-only baseline −0.21697, above every model.
  - Sources: `/models/`, `/research/`.
- **Signet:**
  - Signet-9B 97.8% / 97.9%, Signet-4B 98.5% / 98.1%, Signet-2B 79.6% / 86.3% (held-out accuracy / forged-record resistance).
  - Base values derived from the published deltas: 4B accuracy 60.6%, forged resistance 12.8%.
  - Apache-2.0, released 2026-11-24.
  - Sources: `/models/`, `/signet/`.
- **Conviction:**
  - Anchor 58.0% / 53.1%, Vector 64.4% / 31.5%, Meridian 56.0% / 57.8%.
  - Base Qwen3-1.7B 42.4% / 34.0%.
  - Released 2026-11-10; ConvictionBench published 2026-11-19 with 26,478 episodes.
  - Sources: `/models/`, `/research/`.
- **Tarot-Draw:**
  - Dev Brier 1.7B 0.1803, 4B 0.1684, 8B 0.1674 (n = 3,000).
  - 81,870 questions, CC BY-NC 4.0.
  - Source: `/models/`.
- **Thinking mode:** +10 to 34 points accuracy, and every model worse at rejecting a pasted record. Source: `/`, `/research/`.
- **Playground:**
  - Sensors are 80% accurate, prior 50%.
  - Exact posterior 80% after A, 80% after A and B with copied wiring, 94.1% with independent sensors.
  - Oracle Aquila recorded 90.5% in the fixed-history test.
  - Source: `/playground/oracle/`.
- **Research directions and statuses:** `/agenda/`.
- **Collaboration pathways:** `/collaborate/`.
- **Legal entity:** `/privacy/`.
- **NVIDIA Inception:** `assets/affiliations/memberships.json`.
- **Laplace quotation:** *A Philosophical Essay on Probabilities* (1814), Truscott and Emory translation (1902), public domain.
- **Sunrise problem:** Laplace's rule of succession, (n+1)/(n+2), with his figure of 5,000 years = 1,826,213 days, from the same essay.
- **Star positions:** J2000 right ascension and declination for the named stars of Lyra, Aquila and Cygnus (rounded catalogue values). Background stars and the Milky Way band are illustrative and labelled as such.
- **Oracle names:** Vega, Altair and Deneb are the Summer Triangle; Lyra, Aquila and Cygnus are their constellations. This is stated as a fact about the names, not as the reason they were chosen. **Confirm the intent before using it in launch copy.**
- **Calibration game:** exact probabilities for fair dice and a full deck (1/6, 1/2, 15/36, 671/1296, 16/52). Outcomes use `Math.random`.

## 9. Open decisions
1. **Concept.** Ephemeris, as recommended, or another, or Ephemeris with pieces of the others?
2. **Oracle names.** Can we say the Oracle models were named for the Summer Triangle?
3. **Theme.** Is a light day theme acceptable for reference and legal pages?
4. **Wordmark.** Keep "Laplace Research" in the bar, or use "Laplace" alone, as the Demon does?

---

# Appendix

## A1. Reference research

#### Method

All 40 sites (13 primary, 27 secondary) were opened in Chromium at 1440 × 900 and at 390 × 844 with a mobile user agent. For each site we captured the first viewport, a full-page scroll and the mobile first viewport. We also read computed styles for the first `h1`/`h2`, buttons, background colours and navigation, and counted `canvas`, WebGL contexts, `video` and `svg`. Mistral and SpaceX Superintelligence were reviewed earlier in this project.

Capture caveats: headless Chromium has no GPU. Active Theory therefore served "Your browser is not supported", and Anduril and Future Deluxe rendered as black video stages. Most sites showed cookie banners. That is a finding in itself: **every computational graphic needs a designed fallback**, because some visitors get exactly this view.

#### Measured type and media (first `h1`, desktop)

| Site | Display face | Size / weight / tracking | Media on page |
|---|---|---|---|
| Linear | Inter Variable | 64px / 510 / −1.4px | product UI rendered in HTML |
| Black Forest Labs | Instrument Sans | 90px / 500 / −4.5px | 4 videos |
| Varda | MT Everyday Sans | 107px / 700 / −3.2px | relief-map imagery, no video |
| Impulse Space | ABC Monument Grotesk | 40px / 500 / −0.8px | 6 canvases (WebGL), 3 videos |
| Isomorphic Labs | Söhne Extraleicht | 38px / 200 / −0.76px | 2 videos, dithered 3D renders |
| World Labs | Gilda Display (serif) | 80px / 400 / −4px | WebGL canvas |
| Liquid AI | Iowan Old Style (serif) | 60px / 400 / −3px | WebGL canvas |
| Exa | Martina Plantijn (serif) | 56px / 400 / −0.56px | 3 canvases |
| Modal | ABC Diatype | 60px / 500 / −0.6px | 14 canvases (WebGL) |
| Baseten | Beausite | 104px / 400 / −3.1px | WebGL isometric illustration |
| Astroforge | Space Mono, uppercase | 88px / 400 / −4.4px | photographic |
| General Intuition | Alpha Lyrae | 24px body-scale headline | 6 canvases (WebGL), 6 videos |
| Kyutai | system mono, green | — | 11 canvases (ASCII/point renders of each demo) |

Takeaways: the frontier-technology register is **one confident grotesk at very large sizes with negative tracking**, paired with a mono for labels. Serif display (World Labs, Liquid, Exa) reads as "research lab", which is the register Laplace is leaving. Inter, already self-hosted, sits comfortably at that register (Linear uses it), so no new font licence is needed.

#### Pattern catalogue

Each pattern names where it was seen and what Laplace should take from it.

**Hero and mission**
- *Statement over a generated world* (General Intuition, Epochal "Simulate the past. Predict the future.", World Labs): a short mission line sits on a computational scene rather than on a photo. → Laplace's scene should be its own mathematics: a calibration surface, branching trajectories, an attractor. Never stock.
- *Product as the hero object* (Impulse, Vast "Haven-1", BFL "FLUX 3", Relativity "Terran R"): one named system fills the first screen. → Lead with *a system* (Oracle) or with *the Laplace idea*, not with a publication list.
- *Two-line positioning with a scientific claim* (Lila "Scientific Superintelligence", Isomorphic "Solve all disease", Periodic "Accelerate science"). → "Predictive intelligence" is the category Laplace can own.

**Navigation**
- *Products in the nav* (Impulse: HELIOS, MIRA, RIDESHARE; Anduril: product lines; Vast: Haven-1, Haven-2). → Model families can be first-class navigation once there are pages for each.
- *Mono, uppercase, wide-tracked nav* (Impulse, Saronic, Astroforge) signals engineering. *Plain sentence-case nav* (Linear, Modal) signals software. → Frontier uses the former, Engine the latter.
- *Index-like nav* (Oxman: Mission, Company, Work; Field). → Atelier's roman-numeral index.

**Presenting systems**
- *Spec-sheet panels* (Vast, Varda W-Series, Astranis): a name, a short mission line, then a grid of measured attributes. → Each model family as an engineered system with its own colour and glyph (Frontier).
- *Demo tiles that are themselves renders* (Kyutai: MIRA, Moshi, Unmute each drawn as a live point/ASCII render). → Each family gets a procedural glyph that *is* the idea (Oracle's stepping posterior, Signet's lattice with a refused node).
- *Registry or catalogue* (BFL "One model, multiple modalities"; Liquid; Baseten). → Engine's 15-row registry with repository IDs and a copy button.

**Proof and evidence**
- *Real numbers with units and baselines* (Quantinuum "World-Record Accuracy", IBM Quantum "100k samples per second"). → Laplace's equivalent is a measured, held-out number *with its baseline drawn in*, including when the baseline wins (Oracle).
- *Code as the primary illustration* (Modal, Browserbase, Exa). → A real quickstart (the Signet-4B snippet from the release).
- *Live interactive demo above the fold* (Exa search box, Lila prompt, Linear app UI). → The Playground's Oracle case as a live console.

**Imagery and visual language**
- *Dithered or point-cloud renders* (Isomorphic, General Intuition, Kyutai, Modal): computation made visible without glossy 3D. → Point and line densities drawn from probability.
- *Field-like generative backgrounds* (Varda's relief maps, Epochal's volumetric glow, Field's living systems, Universal Everything's motion). → Atelier's attractor and Frontier's trajectory field.
- *Restraint with colour* (Impulse black/white, Relativity black, Linear graphite): one signal colour. → Laplace orange `#eb6834` as the single signal; navy stays institutional.

**Motion**
- Slow, continuous, physical motion (Impulse, Field) reads as confident; scroll-jacking and parallax stacks (several secondary sites) read as template. → Motion only where it carries meaning: trajectories drift, the attractor breathes, a posterior bar moves when evidence arrives. Everything stops under `prefers-reduced-motion`.

**Footer and institution**
- Dense multi-column footers with legal entity and addresses (Vast, Saronic, BFL). → Keep Laplace's legal entity (Asterion Laboratories, Inc.), SF & NYC, legal links, NVIDIA Inception membership and disclaimer.

**Patterns to avoid**
- Purple-to-pink AI gradients, glassmorphism cards, rounded-everything SaaS grids, logo walls of unverified customers, stock "scientist at a screen" photography, and full-screen cookie walls over the hero.


## A2. Audit of the current site

#### What makes it read as editorial
1. **Newsreader serif display type** on every heading (two weights of Newsreader preload, 132 KB and 147 KB) and journal-style hierarchy.
2. **A fixed left rail** with a stacked text nav, legal small print and a dither strip, like a journal's table of contents.
3. **The homepage leads with a publication feed** ("New work", three post rows). The mission is one paragraph above three photo tiles.
4. **Stock photography as identity**: the Milky Way (Oracle), a wood-panelled library (Signet), ocean swells (Conviction), desert dunes (Tarot-Draw), concrete architecture (ConvictionBench). None of it is derived from Laplace's work.
5. **Magazine article furniture**: "Back to Research" white cards overlaid on photos, read-time labels, dek and byline blocks, numbered "§" sections, pull quotes.
6. **Model families presented as articles**, not as systems. Spec data exists (models page cards are excellent) but sits behind the article framing.

#### What is already strong, and must be preserved
- The models page data model: weights, exact repository ID, metric, delta against base and run date for every one of 15 models.
- An unusually honest evidence culture: the Oracle prior-only baseline beating every model, the thinking-mode regression, "Schematic, not model output" captions.
- The Playground's Oracle case: the best interactive explanation on the site.
- The agenda's status vocabulary (Published / Ambition / Open question / Not yet published).
- Accessibility work: skip links, focus rings, reduced motion, `accessibility/` statement.

#### Preservation checklist (applies to every phase)
- **URLs**: every current path stays (`/`, `/about/`, `/accessibility/`, `/agenda/`, `/brand/`, `/collaborate/`, `/convictionbench/`, `/licenses/`, `/models/`, `/oracle/`, `/oracle/system-card/`, `/oracle/system-card/v1.0/`, `/playground/`, `/playground/oracle/`, `/privacy/`, `/research/`, `/research/thinking-and-forged-records/`, `/safety/`, `/signet/`, `/tarot-draw/`, `/terms/`, `/404.html`, `/feed.xml`, `/sitemap.xml`, `/llms.txt`).
- **SEO**: titles, descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD Organization graph, Atom feed, sitemap.
- **Affiliations**: NVIDIA Inception membership blocks are generated by `tools/memberships.py` between `<!-- membership:… -->` markers; `python3 tools/memberships.py --check` must pass.
- **Content**: release articles, system cards (Quarto exports, unchanged), safety document, licence classifications, legal pages: copy unchanged, restyled only.


