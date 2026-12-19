"""Replay the copy desk's exact title inputs using the pinned, bundled Claim Match."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1] / "docs" / "field-checks"
DESK = ROOT / "copy-review"
EXPECTED = {"body": ("review", "ready"), "cap": ("ready", "reject"), "pack": ("reject", "ready")}


def check(checker, stem, index, expected, suffix, page):
    name = f"{stem}-{'ab'[index]}{suffix}.json"
    sample = DESK / "cases" / name
    data = json.loads(sample.read_text(encoding="utf-8"))
    lang = "zh" if suffix else "en"
    label = f'cases/{name}" download>{"AB"[index]} · {expected}'
    correct = "A" if EXPECTED[stem][0] == "ready" else "B"
    if label not in page or f'id="{stem}" aria-labelledby="h-{stem}" data-answer="{correct}"' not in page:
        raise ValueError(f"Wrong link or answer for {name}")
    section = page.split(f'id="{stem}"', 1)[1].split("</section>", 1)[0]
    title = section.split(f'data-letter="{"AB"[index]}"', 1)[1].split("</span>", 1)[1].split("</button>", 1)[0]
    if any(row["lang"] != lang or row["text"] != title for row in data["claims"]):
        raise ValueError(f"Title mismatch in {name}")
    command = [sys.executable, "-I", str(checker), str(sample)]
    output = json.loads(subprocess.check_output(command, timeout=10))
    if output["decision"] != expected:
        raise ValueError(f"Unexpected decision for {name}")
    return [(r["sku"], r["field"], r["claimed"], r["status"]) for r in output["claims"]]


def main():
    archive = ROOT / "claim-match.zip"
    hashes = dict(reversed(line.split()) for line in (ROOT / "SHA256SUMS.txt").read_text().splitlines())
    if hashes[archive.name] != hashlib.sha256(archive.read_bytes()).hexdigest():
        raise ValueError("Bundled ZIP differs from the recorded checksum")
    pages = [(suffix, (DESK / name).read_text(encoding="utf-8"))
             for suffix, name in [("", "index.html"), ("-zh", "zh.html")]]
    with tempfile.TemporaryDirectory() as tmp, zipfile.ZipFile(archive) as source:
        checker = Path(tmp) / "check.py"
        checker.write_bytes(source.read("scripts/check.py"))
        for stem, pair in EXPECTED.items():
            for index, expected in enumerate(pair):
                en, zh = (check(checker, stem, index, expected, suffix, page) for suffix, page in pages)
                if en != zh:
                    raise ValueError(f"Different English and Chinese assertions for {stem}")
    print("12 inputs replayed, 6 English/Chinese pairs agree")


if __name__ == "__main__":
    main()
