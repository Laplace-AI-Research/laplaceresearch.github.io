# Laplace Research: redesign directions

Status: **for review**. Nothing on this branch changes the live site. Prototypes live under `/redesign/`, are marked `noindex, nofollow`, and link to the existing pages for everything past the homepage.

| | |
|---|---|
| Review hub | `/redesign/` |
| Prototype 1, The Frontier Corporation | `/redesign/frontier/` |
| Prototype 2, The Computational Atelier | `/redesign/atelier/` |
| Prototype 3, The Intelligence Engine | `/redesign/engine/` |
| Screenshots | `/redesign/shots/` |

**Recommendation in one line:** build the site on Frontier's shell (black stage, cinematic scale, systems as engineered products). Draw every image with Atelier's procedural mathematics, and prove every claim with Engine's instruments (live console, registry, charts with baselines drawn in). Section 5 explains why.

---

## 1. Reference research

### Method

All 40 sites (13 primary, 27 secondary) were opened in Chromium at 1440 × 900 and at 390 × 844 with a mobile user agent. For each site we captured the first viewport, a full-page scroll and the mobile first viewport. We also read computed styles for the first `h1`/`h2`, buttons, background colours and navigation, and counted `canvas`, WebGL contexts, `video` and `svg`. Mistral and SpaceX Superintelligence were reviewed earlier in this project.

Capture caveats: headless Chromium has no GPU. Active Theory therefore served "Your browser is not supported", and Anduril and Future Deluxe rendered as black video stages. Most sites showed cookie banners. That is a finding in itself: **every computational graphic needs a designed fallback**, because some visitors get exactly this view.

### Measured type and media (first `h1`, desktop)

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

### Pattern catalogue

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

---

## 2. Audit of the current site

### What makes it read as editorial
1. **Newsreader serif display type** on every heading (two weights of Newsreader preload, 132 KB and 147 KB) and journal-style hierarchy.
2. **A fixed left rail** with a stacked text nav, legal small print and a dither strip, like a journal's table of contents.
3. **The homepage leads with a publication feed** ("New work", three post rows). The mission is one paragraph above three photo tiles.
4. **Stock photography as identity**: the Milky Way (Oracle), a wood-panelled library (Signet), ocean swells (Conviction), desert dunes (Tarot-Draw), concrete architecture (ConvictionBench). None of it is derived from Laplace's work.
5. **Magazine article furniture**: "Back to Research" white cards overlaid on photos, read-time labels, dek and byline blocks, numbered "§" sections, pull quotes.
6. **Model families presented as articles**, not as systems. Spec data exists (models page cards are excellent) but sits behind the article framing.

### What is already strong, and must be preserved
- The models page data model: weights, exact repository ID, metric, delta against base and run date for every one of 15 models.
- An unusually honest evidence culture: the Oracle prior-only baseline beating every model, the thinking-mode regression, "Schematic, not model output" captions.
- The Playground's Oracle case: the best interactive explanation on the site.
- The agenda's status vocabulary (Published / Ambition / Open question / Not yet published).
- Accessibility work: skip links, focus rings, reduced motion, `accessibility/` statement.

### Preservation checklist (applies to every phase)
- **URLs**: every current path stays (`/`, `/about/`, `/accessibility/`, `/agenda/`, `/brand/`, `/collaborate/`, `/convictionbench/`, `/licenses/`, `/models/`, `/oracle/`, `/oracle/system-card/`, `/oracle/system-card/v1.0/`, `/playground/`, `/playground/oracle/`, `/privacy/`, `/research/`, `/research/thinking-and-forged-records/`, `/safety/`, `/signet/`, `/tarot-draw/`, `/terms/`, `/404.html`, `/feed.xml`, `/sitemap.xml`, `/llms.txt`).
- **SEO**: titles, descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD Organization graph, Atom feed, sitemap.
- **Affiliations**: NVIDIA Inception membership blocks are generated by `tools/memberships.py` between `<!-- membership:… -->` markers; `python3 tools/memberships.py --check` must pass.
- **Content**: release articles, system cards (Quarto exports, unchanged), safety document, licence classifications, legal pages: copy unchanged, restyled only.

---

## 3. The three prototypes

All three share the same content, sourced from published pages, and the same structure the brief asked for: mission hero, model families, an interactive demonstration, research programs, selected results, open-source ecosystem, collaboration, latest announcements and an institutional footer. They differ in register.

### Prototype 1: The Frontier Corporation (`/redesign/frontier/`)
- **Register:** cinematic, engineering-oriented, institutional. References: Impulse, Vast, Varda, Relativity, Anduril, SpaceX.
- **Hero:** a full-viewport WebGL field of ~520 trajectories. Several histories converge on a noisy present (orange point) and fan out into possible futures, the most probable drawn brightest. It is the agenda's "inference across time" diagram turned into a living scene, captioned "Schematic, not model output." The pointer tilts the future cone.
- **Systems:** Oracle, Signet, Conviction/ConvictionBench and Tarot-Draw as SYS-01…04 spec sheets, each with its own colour and procedural glyph, a release status and date, four measured attributes and licence.
- **Demonstration:** the Playground's one-sensor/two-displays case with the exact posterior, a wiring toggle and the recorded Oracle Aquila response (90.5% vs the exact 80%).
- **Type and colour:** Inter 500 at up to 132px with −4.5% tracking; Geist Mono uppercase labels; black `#050506`, bone `#ebe7df`, one signal `#eb6834`.
- **Strengths:** reads instantly as a frontier technology company; scales to product pages; the trajectory field is ownable.
- **Risks:** dark-only can feel heavy for long reading; needs restraint so it does not tip into aerospace pastiche.

### Prototype 2: The Computational Atelier (`/redesign/atelier/`)
- **Register:** experimental, research-driven, expressive. References: Oxman, Field, Active Theory, Universal Everything, Isomorphic, Kyutai.
- **Hero:** a live Peter de Jong attractor, millions of iterations accumulated into a density buffer and tone-mapped through a navy → cyan → warm ramp. Parameters drift slowly and respond to the pointer; the current parameters print live in the plate caption.
- **Specimens:** the four families as numbered generative plates in an asymmetric grid.
- **Experiment:** *Laplace's rule of succession*. Add successes and failures and watch the Beta posterior sharpen. Then "paste a copy" and see that a duplicated observation must not move the belief. It ties the company's namesake to the exact failure mode Signet and Oracle study.
- **Evidence:** a before/after dumbbell chart of four held-out metrics (base values derived from the published deltas).
- **Type and colour:** Inter 200–300 at up to 200px, italic for rhythm; midnight `#070a16` with spectral accents.
- **Strengths:** the most distinctive and ownable imagery; makes the mathematics beautiful.
- **Risks:** thin display type and asymmetric layout are harder to scale to dense pages; can drift towards "art studio" over "company".

### Prototype 3: The Intelligence Engine (`/redesign/engine/`)
- **Register:** technical, interactive, developer-oriented. References: Linear, Modal, Exa, Baseten, Browserbase, Hiverge.
- **Hero:** a light blueprint grid, a direct headline ("Forecasting models you can run, inspect and check.") and the same Oracle case rendered as a live console.
- **Quickstart:** the real Signet-4B loading snippet from the release, with copy.
- **Registry:** all 15 models in one filterable, horizontally scrollable table: base, method, headline metric, licence, release date and a copyable Hugging Face repository ID.
- **Results:** three SVG charts drawn from published numbers. The Oracle chart draws the prior-only baseline *above* every model.
- **Type and colour:** Inter 600 with tight tracking, Geist Mono for every value; `#f5f6f8` canvas, white panels, navy primary.
- **Strengths:** the most useful page for researchers and engineers; turns Laplace's evidence culture into the brand.
- **Risks:** closest to existing developer-tool templates; least emotional.

---

## 4. Visual language: proprietary graphics

Every image on the redesigned site is computed from the ideas Laplace works on. Nothing is photographed or stock.

| Concept from the brief | Graphic | Where it appears |
|---|---|---|
| Branching future trajectories, temporal uncertainty | Trajectory field: histories → present → futures, density by probability | Frontier hero; proposed site-wide hero for `/agenda/` |
| Mathematical attractors, dynamical systems, phase space | de Jong attractor density | Atelier hero; proposed for `/research/` index and `/about/` |
| Bayesian belief updating | Stepping posterior (Oracle glyph); Beta posterior (rule of succession); posterior meter | Oracle identity; demos |
| Calibration curves, probability distributions | Bootstrap reliability curves around the diagonal with a forecast histogram | Tarot-Draw identity; charts |
| Information geometry, provenance | Lattice of trusted channels with a refused node | Signet identity |
| Belief under pressure, bifurcation | Logistic-map bifurcation diagram | Conviction / ConvictionBench identity |
| Synthetic environments | Oracle's sensor worlds as diagrams | Playground and Oracle pages |

Implementation: `redesign/shared/glyphs.js` draws the four family glyphs on 2D canvas with a deterministic PRNG, so every render is identical. The Frontier hero is a single WebGL draw call of line segments computed in the vertex shader, with an equivalent 2D-canvas fallback. Three.js was not needed: the graphics are 2D fields, and a ~150 KB dependency would cost more than these hand-written shaders.

---

## 5. Recommendation

**Adopt a hybrid: "Frontier shell, Atelier mathematics, Engine proof."**

1. **Shell from Frontier.** The black stage, large confident Inter, mono labels and one signal colour carry the institutional credibility, engineering sophistication and commercial seriousness the brief asks for. They separate Laplace most clearly from both academic journals and generic AI startups. Model families as SYS-numbered spec sheets make each one feel like an engineered system.
2. **Imagery from Atelier.** The attractor and the family glyphs give Laplace a visual language nobody else can use, because it is derived from its own research. Use it for heroes, family identities and section breaks, not as decoration.
3. **Proof from Engine.** The registry, the live console, the quickstart and charts with baselines drawn in turn Laplace's evidence culture into the brand. Use the Engine's light theme for dense, task-oriented pages: models, licenses, system cards, legal.

Why not a single prototype as-is: Frontier alone underuses the mathematics; Atelier alone is hard to scale to dense pages and reads less like a company; Engine alone looks like many developer-tool sites. The hybrid keeps one dark, cinematic register for storytelling pages and one light, precise register for reference pages, with the same type, tokens and imagery in both.

---

## 6. Proposed design system

### Typography
- **Inter** (self-hosted variable, `opsz` + `wght`) for everything; **Geist Mono** for labels, values, code and metadata. Newsreader retires, saving ~280 KB of preloaded fonts.
- Scale (desktop → mobile, `clamp()`):

| Token | Size | Weight | Tracking | Use |
|---|---|---|---|---|
| display | 132 → 48px | 500 | −0.045em | One per page, hero |
| h1 | 76 → 40px | 500–600 | −0.04em | Page titles |
| h2 | 54 → 30px | 500 | −0.035em | Section statements |
| h3 | 32 → 22px | 500 | −0.02em | Systems, cards |
| body-l | 19 → 16px | 400 | 0 | Ledes |
| body | 16px | 400 | 0 | Prose (articles keep a 68ch measure) |
| label | 11–12px mono | 500 | +0.1em uppercase (dark) / 0 (light) | Eyebrows, specs |
| value | mono, tabular figures | 500 | −0.02em | Metrics |

### Colour
| Token | Dark (story) | Light (reference) |
|---|---|---|
| `--bg` | `#050506` | `#f5f6f8` |
| `--surface` | `#0c0d10` | `#ffffff` |
| `--ink` | `#ebe7df` | `#0b0e14` |
| `--ink-2` | 64% ink | `#3d4350` |
| `--line` | 12% ink | `#e2e5ea` |
| `--signal` | `#eb6834` | `#eb6834` |
| `--institution` | `#02338a` (logo, links on light) | `#02338a` |

Family colours, used only for that family's glyph, status and accents:
- **Oracle:** amber `#f0a64a`
- **Signet:** verdigris `#3cc4a0`
- **Conviction:** ember `#ff6a3d`
- **Tarot-Draw:** violet `#8d7bff`

On light backgrounds they darken to `#d98a1c`, `#16a37f`, `#e4572e` and `#6a58f0` to keep 3:1 contrast for non-text graphics.

### Spacing and grid
- **Gutter:** `clamp(20px, 4vw, 56px)`.
- **Column:** max width 1440px for story pages, 1320px for reference pages.
- **Rhythm:** sections are separated by `clamp(80px, 11vw, 160px)`.
- **Grid:** 12 columns. Hairline rules (1px, 12% ink) organise space instead of card shadows.
- **Radii:** 0 on dark pages, 6–10px on light pages.

### Components
- **Shell:** bar (transparent → solid on scroll; mobile menu with Escape and focus return), footer with legal entity, membership and disclaimer.
- **Buttons:** primary (filled), secondary (outline), text link with arrow.
- **System:** a spec-sheet panel (glyph, code, status, name, one-line question, 4 measured attributes, links).
- **Registry:** a table with filters, copyable IDs and a source note.
- **Evidence:** a chart with the baseline drawn in, a result figure (number, caption with split and n), and a status tag (Published / Research preview / Not yet published).
- **Demo:** console or experiment with an "exact calculation" label.

### Motion
- **Purpose:** only to show change in belief, time or flow. No parallax, no scroll-jacking, no entrance animations on text.
- **Easing:** `cubic-bezier(.2,.8,.2,1)`. Durations are 150ms for UI and 450–500ms for value changes. Ambient graphics run at under 0.1 Hz.
- **Animation loops** pause when off-screen (`IntersectionObserver`) and when the tab is hidden.
- **Reduced motion:** each graphic draws one still frame.

### Content rules
- Every number carries its split, n or baseline within one line of it.
- Status is explicit: **Released** (weights public), **Research preview** (a replay or demo, e.g. the Playground), **Not yet published** (agenda directions without public work). No partnerships, customers, commercial availability or benchmarks beyond what releases state.

---

## 7. Accessibility

- **Skip links, landmarks and focus:** every prototype has a skip link and landmark structure, with visible `:focus-visible` rings on all interactive elements.
- **Mobile menu:** sets `aria-expanded`, closes on Escape and returns focus.
- **Decorative canvases** are `aria-hidden`. The meaning they carry is restated in text (captions, spec rows). Charts are SVG with `role="img"` plus `<title>`/`<desc>` or `aria-label` holding the actual values.
- **Demos:** they are real buttons and radio groups, and results announce through `aria-live` regions. Disabled states prevent impossible sequences.
- **Registry table:** proper `<th scope>`, with a focusable, labelled scroll region on narrow screens.
- **Reduced motion:** `prefers-reduced-motion` stops all animation loops; each graphic renders a single still frame.
- **Contrast:** body text on dark is at least 4.5:1 (`#ebe7df` on `#050506` is about 16:1), and muted text is kept for labels at 11px+ mono. This needs a full axe and contrast pass before rollout, especially the 42–46% muted labels on dark.
- **No-JS:** content, links and the registry are static HTML. Only the graphics and demos need JavaScript, and the demos' explanatory text stands on its own.

## 8. Performance

- **Weight:** each prototype's HTML, CSS and JS gzips to about 15–16 KB, with no frameworks and no third-party requests. Fonts are the two existing self-hosted files (Inter 73 KB, Geist Mono 23 KB); retiring Newsreader removes 279 KB.
- **Graphics:**
  - Frontier: one WebGL draw call, about 145k vertices; device pixel ratio capped at 1.5 for the hero and 2 for glyphs.
  - Atelier: the attractor renders at half resolution into an `ImageData` buffer, at 160k iterations per frame.
  - All loops pause off-screen and when the tab is hidden.
- **Fallbacks:** WebGL falls back to a 2D-canvas still and then to a CSS gradient, so the hero works in the headless/GPU-less case seen on Active Theory.
- **Targets for rollout:** LCP under 1.8s on a mid-range phone (text-first heroes help), CLS 0 (all media sized), and total JS under 25 KB gzip per page excluding the Playground.

---

## 9. Rollout plan for the remaining pages

**Phase 0: decide (this review).**
1. Pick the direction or hybrid.
2. Confirm the system codes and family colours.
3. Confirm whether "Predictive intelligence" is the category line.

**Phase 1: foundation (about 1 session).**
1. Replace `site.css` tokens and shell with the design system, keeping all class hooks the article and model pages use.
2. Retire Newsreader.
3. Move `glyphs.js` and `lab.js` to `/assets/js/`.
4. Ship the homepage.
5. Validate with `tools/memberships.py --check`, an HTML link check and Lighthouse.

**Phase 2: systems (about 1 session).**
- `/models/` becomes the Engine registry plus family spec sheets.
- `/oracle/`, `/signet/`, `/convictionbench/` and `/tarot-draw/` get a system header in their family colour and glyph, replacing the stock photos. The article body keeps its readable measure.

**Phase 3: research and programs.**
- `/research/` becomes an index with filters and generated thumbnails.
- `/agenda/` gets the trajectory field as its hero and the status vocabulary unchanged.
- `/playground/` and `/playground/oracle/` get the console styling.

**Phase 4: institution.**
- `/about/`, `/collaborate/`, `/safety/` (keeps its own document layout, restyled) and `/brand/` (updated with the new system).
- Legal pages (`/privacy/`, `/terms/`, `/licenses/`, `/accessibility/`) and `404.html` move to the light reference theme.

**Phase 5: assets.**
- Regenerate Open Graph and social images with the new visual language. `tools/og/` and `social/` are untouched until then, so link previews do not change mid-rollout.
- System-card Quarto exports stay as-is.

Each phase ships behind review on its own branch with desktop and mobile screenshots, and nothing reaches production before approval.

---

## 10. Claims ledger

Every figure in the prototypes, with its source:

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

## 11. Open decisions
1. **Category line.** Does "predictive intelligence" replace "calibrated forecasting" as the top-line category, or sit beside it?
2. **Model pages.** Should model families get their own top-level URLs (e.g. `/systems/oracle/`)? The plan above keeps current URLs.
3. **Signal colour.** Laplace orange stays the signal colour; the alternative is navy-only with orange retired.
4. **Default theme.** Should the light reference theme be offered as a user-selectable alternative on story pages?
