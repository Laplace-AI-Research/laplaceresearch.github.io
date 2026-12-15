"""Render institutional program memberships and research support into the static pages.

Data lives in assets/affiliations/memberships.json. Each page marks where a
membership goes with a pair of comments, and this script rewrites what sits
between them:

    <!-- membership:nvidia-inception compact -->
    <!-- /membership -->

    <!-- membership:nvidia-inception expanded about -->
    <!-- /membership -->

`compact` is the quiet "Member of" credential used in the footer. `expanded` is the full entry used on /about/ and /collaborate/; its
third word picks the copy block from the JSON. If `badge` is null, both
variants render a text-only fallback.

Entries with `"group": "supporters"` (compute and credit support) are listed
together in the footer under one "Supported by" label:

    <!-- supporters compact -->
    <!-- /supporters -->

Usage: python3 tools/memberships.py          (rewrite pages)
       python3 tools/memberships.py --check  (exit 1 if any page is stale)
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "assets" / "affiliations" / "memberships.json"
BLOCK = re.compile(
    r"(?P<indent>[ \t]*)<!-- membership:(?P<id>[\w-]+) (?P<variant>compact|expanded)(?: (?P<context>[\w-]+))? -->\n"
    r".*?"
    r"(?P=indent)<!-- /membership -->",
    re.S,
)
SUPPORTERS = re.compile(
    r"(?P<indent>[ \t]*)<!-- supporters compact -->\n"
    r".*?"
    r"(?P=indent)<!-- /supporters -->",
    re.S,
)
EXT = 'target="_blank" rel="noopener noreferrer"'


def badge(m):
    if not m.get("badge"):
        return f'<span class="membership-name">{m["program"]}</span>'
    size = ""
    if m.get("badge_width") and m.get("badge_height"):
        size = f' width="{m["badge_width"]}" height="{m["badge_height"]}"'
    return f'<img class="membership-badge" src="{m["badge"]}" alt="{m["badge_alt"]}"{size} decoding="async" />'


def compact(m):
    kind = "badge" if m.get("badge") else "text"
    return [
        f'<div class="membership membership-compact" data-membership="{m["id"]}" data-relationship="{m["relationship"]}">',
        '  <p class="membership-label">Member of</p>',
        f'  <a class="{"membership-link" if m.get("badge") else "btn ext membership-link"}" data-kind="{kind}" href="{m["url"]}" {EXT} aria-label="{m["link_label"]}">{badge(m)}</a>',
        "</div>",
    ]


def supporters(entries):
    out = ['<div class="membership membership-compact membership-supporters" data-relationship="support">', '  <p class="membership-label">Supported by</p>', '  <div class="membership-logos">']
    for m in entries:
        kind = m.get("badge_kind", "badge") if m.get("badge") else "text"
        out.append(f'    <a class="{"membership-link" if m.get("badge") else "btn ext membership-link"}" data-kind="{kind}" data-membership="{m["id"]}" href="{m["url"]}" {EXT} aria-label="{m["link_label"]}">{badge(m)}</a>')
    return out + ["  </div>", "</div>"]


def expanded(m, context):
    copy = m["copy"][context]
    hid = f'membership-{m["id"]}-{context}'
    out = [f'<article class="membership membership-expanded" data-membership="{m["id"]}" data-relationship="{m["relationship"]}" aria-labelledby="{hid}">']
    if m.get("badge"):
        out.append(f'  <a class="membership-link" data-kind="{m.get("badge_kind", "badge")}" href="{m["url"]}" {EXT} aria-label="{m["link_label"]}">{badge(m)}</a>')
    out += [
        '  <div class="membership-copy">',
        f'    <p class="membership-kicker">{m["relationship_label"]}</p>',
        f'    <h3 id="{hid}">{m["program"]}</h3>',
    ]
    out += [f"    <p>{p}</p>" for p in copy["paragraphs"]]
    if m.get("since"):
        out.append(f'    <p class="membership-since">Membership since <time datetime="{m["since"]}">{m["since_label"]}</time>.</p>')
    out += [
        f'    <p class="membership-more"><a href="{m["url"]}" {EXT}>{m["more_label"]}</a></p>',
        f'    <p class="membership-note">{copy["note"]}</p>',
        "  </div>",
        "</article>",
    ]
    return out


def render(text, by_id):
    def sub(match):
        m = by_id[match["id"]]
        lines = compact(m) if match["variant"] == "compact" else expanded(m, match["context"])
        ind = match["indent"]
        head = match.group(0).split("\n", 1)[0]
        return "\n".join([head] + [ind + line for line in lines] + [ind + "<!-- /membership -->"])

    def sub_supporters(match):
        ind = match["indent"]
        group = [m for m in by_id.values() if m.get("group") == "supporters"]
        return "\n".join([ind + "<!-- supporters compact -->"] + [ind + line for line in supporters(group)] + [ind + "<!-- /supporters -->"])

    return SUPPORTERS.sub(sub_supporters, BLOCK.sub(sub, text))


def main():
    check = "--check" in sys.argv
    by_id = {m["id"]: m for m in json.loads(DATA.read_text())["memberships"]}
    stale = []
    for path in sorted(ROOT.rglob("*.html")):
        if "tools" in path.relative_to(ROOT).parts:
            continue
        text = path.read_text()
        new = render(text, by_id)
        if new != text:
            stale.append(path.relative_to(ROOT))
            if not check:
                path.write_text(new)
    for p in stale:
        print(("stale: " if check else "updated: ") + str(p))
    sys.exit(1 if check and stale else 0)


if __name__ == "__main__":
    main()
