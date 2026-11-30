# Institutional memberships

Third-party program memberships shown on laplaceresearch.org. These files are
**not** Laplace Research brand assets: they are kept out of `assets/brand/` and
out of `laplace-research-brand-kit.zip`, and the `/brand/` page grants no
permission to reproduce them.

| Membership | Relationship | Since | Public page |
|---|---|---|---|
| NVIDIA Inception | Program membership (not investment, sponsorship, endorsement or a research partnership) | November 2026 | https://www.nvidia.com/en-us/startups/ |

## Where it appears

`memberships.json` is the single source. `tools/memberships.py` renders it
into every page between marker comments:

- `<!-- membership:nvidia-inception compact -->` — "Member of" credential on the homepage hero and in the shared footer (all pages).
- `<!-- membership:nvidia-inception expanded about -->` — `/about/#memberships`.
- `<!-- membership:nvidia-inception expanded collaborate -->` — `/collaborate/#memberships`.

Edit the JSON, then run `python3 tools/memberships.py`
(`--check` exits non-zero if any page is out of date). Styles are the
`.membership*` rules in `site.css`.

## NVIDIA Inception badge

File: `nvidia-inception-program.webp` (926 × 322, transparent background, for
light backgrounds). It's the "NVIDIA Inception Program" logo supplied by Laplace
Research from the NVIDIA Inception member portal and committed byte-for-byte
as received. Do not substitute a logo from any other source. If the portal
offers an SVG, replace this file with it and update `badge`, `badge_width` and
`badge_height` in `memberships.json`.

General NVIDIA trademark guidance: https://www.nvidia.com/en-us/about-nvidia/legal-info/logo-brand-usage/

Rendered sizes, set in the `.membership*` rules in `site.css`. Each badge link
has 8 px of transparent clear space on every side, and this padding is also
where the keyboard focus ring sits.

| Placement | Width |
|---|---|
| Homepage hero | 136 px |
| Footer | 120 px |
| About / Collaborate entry | 168 px |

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

Package terms: none were supplied with the file. Record them here if the portal lists any.
