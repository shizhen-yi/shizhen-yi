#!/usr/bin/env python3
"""Check the offline Decision Lab fixtures against the pinned dataset."""
import hashlib
import json
from pathlib import Path
import re
import sys

EXPECTED = "98e1aea80bc0fc5cb31993b36d6ff97130478d806e8bfc3c23e414bcbfccc42c"
DEFAULT = Path(__file__).resolve().parents[1] / "docs/lab/index.html"


def check(path):
    page = path.read_text(encoding="utf-8")
    pieces = page.split('<script id="regression" type="application/jsonl">\n')
    if len(pieces) != 2:
        raise ValueError("Expected one embedded dataset")
    data, end, _ = pieces[1].partition("    </script>")
    if not end or hashlib.sha256(data.encode()).hexdigest() != EXPECTED:
        raise ValueError("The embedded data differs from Decision Review Cases 7e71a02e")

    if 'const version = "7e71a02e0ed6cce00ff14ca4604b9751ca3d0b46"' not in page:
        raise ValueError("Wrong data or verifier link")

    sections = page.split("const cases = [", 1)[1].split("const $", 1)[0]
    projects = re.findall(r'^          "([^"]+)",\n          "([^"]+)",\n          \[$', sections, re.M)
    if len(projects) != 8 or len(dict(projects)) != 8:
        raise ValueError("Expected one decision per project")
    items = [json.loads(line) for line in data.splitlines()]
    if len(items) != 32 or len({item["id"] for item in items}) != 32:
        raise ValueError("Missing or repeated row ID")
    for name, link in projects:
        rows = [item for item in items if item["project"] == name]
        if sorted(row["expected"] for row in rows) != [False, False, True, True]:
            raise ValueError(f"{name} needs two passing and two rejected cases")
        if len({row["requirement"] for row in rows}) != 1:
            raise ValueError(f"{name} needs a shared rule")
        for row in rows:
            json.loads(row["candidate_json"])
            if row["source_demo"] != "https://shizhen-yi.github.io/shizhen-yi/" + link:
                raise ValueError(f"Different project URL for {name}")
    print(f"{path.name} · 8 decisions, 32 original rows, 8 matching project links")


if __name__ == "__main__":
    for path in (map(Path, sys.argv[1:]) if sys.argv[1:] else [DEFAULT]):
        check(path)
