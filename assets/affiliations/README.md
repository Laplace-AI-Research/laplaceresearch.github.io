# Institutional memberships

Third-party program memberships and research support shown on laplaceresearch.org. These files are
**not** Laplace Research brand assets: they are kept out of `assets/brand/` and
out of `laplace-research-brand-kit.zip`, and the `/brand/` page grants no
permission to reproduce them.

| Membership | Relationship | Since | Public page |
|---|---|---|---|
| NVIDIA Inception | Program membership (not investment, sponsorship, endorsement or a research partnership) | November 2026 | https://www.nvidia.com/en-us/startups/ |
| Modal | Compute credits for ConvictionBench (not investment, endorsement or a research partnership) | — | https://modal.com/ |
| OpenRouter | Model credits for ConvictionBench (not investment, endorsement or a research partnership) | — | https://openrouter.ai/ |
| Exa | API credits for research experiments (not investment, endorsement or a research partnership) | — | https://exa.ai/ |

## Where it appears

`memberships.json` is the single source. `tools/memberships.py` renders it
into every page between marker comments:

- `<!-- membership:nvidia-inception compact -->` — "Member of" credential in the shared footer (all pages). It is intentionally not shown in the homepage hero.
- `<!-- membership:modal expanded about|collaborate -->`, `<!-- membership:openrouter expanded about|collaborate -->`, `<!-- membership:exa expanded about|collaborate -->` — support entries under "Memberships and support". Supporters (`"group": "supporters"`) are not shown in the footer.
- `<!-- membership:nvidia-inception expanded about -->` — `/about/#memberships`.
- `<!-- membership:nvidia-inception expanded collaborate -->` — `/collaborate/#memberships`.

Edit the JSON, then run `python3 tools/memberships.py`
(`--check` exits non-zero if any page is out of date). Styles are the
`.membership*` rules in `site.css`.

## NVIDIA Inception badge

File: `nvidia-inception-program-badge-rgb-for-screen.svg`, the full-colour RGB
"for screen" badge from NVIDIA's official Inception Badges package (member
portal download, files dated 2023-06-06). It is committed byte-for-byte. The
SVG draws its own white panel, frame and outer clear space (25 of 500 units on
each side). The package also has a one-colour black screen variant and print
files (PMS/CMYK `.ai`, `.eps`, `.pdf`). Use the print files only for print.
Do not substitute a logo from any other source.

General NVIDIA trademark guidance: https://www.nvidia.com/en-us/about-nvidia/legal-info/logo-brand-usage/

Rendered sizes, set in the `.membership*` rules in `site.css`. The badge
link's -7 px margin lines the frame up with the surrounding text without
touching the SVG's built-in clear space, and the keyboard focus ring sits
outside that clear space.

| Placement | Width |
|---|---|
| Footer | 144 px |
| About / Collaborate entry | 184 px |

If `badge` is set to `null`, every placement falls back to a text-only
"NVIDIA Inception" link.

Usage rules this site follows (and the package terms override where stricter):

- Show the badge as supplied: no recolouring, redrawing, cropping, distortion,
  animation, CSS filters (including grayscale) or opacity.
- Keep its proportions, clear space and minimum size.
- Never combine it with the Laplace mark into a co-branded lockup.
- Describe the relationship only as "Member of NVIDIA Inception". Not
  "backed by", "powered by", "in partnership with", "funded by" or "endorsed by".
- No NVIDIA branding inside model cards, and no structured data naming NVIDIA
  as a parent organisation, investor or sponsor.

Package terms: the package has no separate terms file. NVIDIA's general trademark guidance (linked above) applies.

## Modal, OpenRouter and Exa logos

- `modal-lockup-on-light.svg`: the full-colour lockup for light backgrounds from Modal's brand kit (https://modal.com/brand, `modal-brand-kit.zip`), committed byte-for-byte. Kit rule: use the lockup first and keep the original colours and proportions.
- `openrouter-horizontal-grape.svg`: the transparent horizontal "Grape" lockup for light backgrounds from OpenRouter's brand assets (https://openrouter.ai/brand, `openrouter-logos.zip`), committed byte-for-byte. OpenRouter asks that the marks are not stretched, recoloured or remixed.

- `exa-logo-blue.svg`: the full blue logo from Exa's brand guidelines (https://exa.ai/brand, `exa-logos.zip`, December 2026 rebrand), committed byte-for-byte. Exa asks that the logo keeps its proportions and clear space.

All three render at most 160 px wide and 40 px tall in the About and Collaborate entries, so wide wordmarks (Modal, OpenRouter) fill the width and the taller Exa logo is capped by height. Describe Modal and OpenRouter only as support for ConvictionBench, and Exa as API credits for research experiments ("provided compute/model/API credits"), never as a partnership, sponsorship or investment. Do not state credit amounts.
