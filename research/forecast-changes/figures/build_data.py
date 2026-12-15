#!/usr/bin/env python3
"""Write data/forecast-changes.json, the only data file the page reads, from the
research handoff's evidence.json. Usage: python3 build_data.py path/to/evidence.json"""
import json
import re
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "data" / "forecast-changes.json"
COHORTS = [
    ("manifold_published", "Manifold"),
    ("kalshi_v2", "Kalshi"),
    ("polymarket_transfer", "Polymarket"),
]


def main(src):
    ev = json.loads(Path(src).read_text())
    cohorts = []
    for key, label in COHORTS:
        c = ev["cohorts"][key]
        counts = [c["counts_by_threshold_percent"][str(t)] for t in range(101)]
        assert counts[50] == c["cross_50"]
        cohorts.append({"key": key, "label": label, "n": c["n"], "counts_by_threshold_percent": counts})

    seed = ev["training_seed_check"]["counts"]
    eight = ev["repeat_stability_checks"]["eight_b"]
    out = {
        "source": "evidence.json from the Tarot-Draw research handoff",
        "crossing_definition": "one full-precision forecast strictly below the cutoff and the other strictly above it",
        "commits": {k: v for k, v in ev["commits"].items() if k.startswith("tarot-draw-")},
        "disagreement_by_cutoff": cohorts,
        "retraining_original_disagreements": {
            "cohort": "manifold_development",
            "original": seed["first_crossings"],
            "now_agree": seed["now_agree"],
            "reversed": seed["reversed"],
            "same_direction": seed["same_direction"],
            "new_disagreements_outside_bar": seed["new_crossings"],
        },
        "eight_b_repeat_changes": {
            "cohort": "manifold_development",
            "n": ev["repeat_stability_checks"]["n"],
            "changes": eight["changes"],
            "right_to_wrong": eight["right_to_wrong"],
            "wrong_to_right": eight["wrong_to_right"],
        },
    }

    by = {c["key"]: c for c in cohorts}
    assert [by[k]["counts_by_threshold_percent"][50] for k, _ in COHORTS] == [41, 173, 415]
    assert [by[k]["n"] for k, _ in COHORTS] == [277, 1219, 3000]
    assert by["kalshi_v2"]["counts_by_threshold_percent"][25] == 101
    assert by["kalshi_v2"]["counts_by_threshold_percent"][75] == 20
    r = out["retraining_original_disagreements"]
    assert r["now_agree"] + r["reversed"] + r["same_direction"] == r["original"] == 330
    e = out["eight_b_repeat_changes"]
    assert (e["right_to_wrong"], e["wrong_to_right"], e["changes"], e["n"]) == (151, 141, 292, 3000)

    text = json.dumps(out, indent=1)
    text = re.sub(r"\[\s+([\d,\s]+?)\s+\]", lambda m: "[" + ", ".join(m.group(1).split()).replace(",,", ",") + "]", text)
    OUT.write_text(text + "\n")
    print(f"wrote {OUT}")


if __name__ == "__main__":
    main(sys.argv[1])
