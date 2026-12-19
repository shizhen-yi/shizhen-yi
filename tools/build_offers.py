"""Regenerate or check the eight offer examples with the pinned Claim Match ZIP."""

import argparse
import hashlib
import itertools
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path


BASE = Path(__file__).resolve().parents[1] / "docs" / "field-checks"
OUTPUT = BASE / "offer/data.js"
SHA256 = "a79aee120f95f744249c65288ba1189ee92b6e83b8dd008fad92b71f260099f7"


def build():
    with zipfile.ZipFile(BASE / "claim-match.zip") as package:
        if hashlib.sha256((BASE / "claim-match.zip").read_bytes()).hexdigest() != SHA256:
            raise ValueError("Expected the Claim Match 1.2.0 archive")
        sample = json.loads(package.read("examples/offer.json"))
        program = package.read("scripts/offer.py")
    results = {}
    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        (root / "offer.py").write_bytes(program)
        for market, offer, when in itertools.product(
            ["JP", "CA"], ["standard", "gift"], ["2026-07-01", "2026-06-30"]
        ):
            target = dict(sample["target"], market=market, offer=offer, as_of=when)
            source = dict(sample, target=target)
            (root / "in.json").write_text(json.dumps(source), encoding="utf-8")
            result = subprocess.run(
                [sys.executable, "-I", "-B", "offer.py", "in.json"],
                cwd=folder, capture_output=True, timeout=10,
            )
            if result.returncode != 1 or result.stderr:
                raise ValueError("Each example should have at least one held claim")
            data = json.loads(result.stdout)
            if data["target"] != target or len(data["claims"]) != 3:
                raise ValueError("Unexpected offer result")
            results[f"{market}-{offer}-{when}"] = data
    content = json.dumps(dict(sample=sample, results=results), separators=(",", ":"))
    return ("window.OFFERS = " + content + ";\n").encode("utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    options = parser.parse_args()
    expected = build()
    if options.check:
        if OUTPUT.read_bytes() != expected:
            raise SystemExit("Offer snapshots have changed")
    else:
        OUTPUT.write_bytes(expected)
    print("8 saved decisions checked against the standalone package")
