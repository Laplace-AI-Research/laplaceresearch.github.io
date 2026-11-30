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

Status: **official badge not yet supplied.** Until it is, `badge` is `null`
and every placement renders a text-only fallback ("NVIDIA Inception").
Do not substitute a logo from any other source.

Source: the marketing assets section of the NVIDIA Inception member portal.
General NVIDIA trademark guidance: https://www.nvidia.com/en-us/about-nvidia/legal-info/logo-brand-usage/

To add it:

1. Save the official SVG for light backgrounds, unmodified, as
   `assets/affiliations/nvidia-inception-member.svg` (the homepage hero sits
   on `#F5F5F3`, the footer and content pages on white).
2. In `memberships.json` set `badge` to `/assets/affiliations/nvidia-inception-member.svg`
   and `badge_width` / `badge_height` to the SVG's intrinsic size.
3. Run `python3 tools/memberships.py`, then check the rendered width against the
   package's minimum size and clear-space rules (defaults: 152 px compact,
   168 px expanded, 8 px padding; adjust in `site.css` if the package requires more).
4. Record any additional terms from the package below.

Usage rules this site follows (and the package terms override where stricter):

- Show the badge as supplied: no recolouring, redrawing, cropping, distortion,
  animation, CSS filters (including grayscale) or opacity.
- Keep its proportions, clear space and minimum size.
- Never combine it with the Laplace mark into a co-branded lockup.
- Describe the relationship only as "Member of NVIDIA Inception". Not
  "backed by", "powered by", "in partnership with", "funded by" or "endorsed by".
- No NVIDIA branding inside model cards, and no structured data naming NVIDIA
  as a parent organisation, investor or sponsor.

Package terms: _to be added when the asset package is received._
