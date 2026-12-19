#!/usr/bin/env python3
"""Offline consistency checks for a public project gallery.

Run `python3 tools/check_sources.py .` from the gallery root.

The checker reads local files only. It does not resolve GitHub URLs or make
network requests. It compares repository links in README.md with SOURCES.md,
checks simple inline Markdown links, and verifies the hash declared by the local
Skillpack gallery page against its local ZIP.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path
from typing import List, Optional
from urllib.parse import unquote

REPO_LINK = re.compile(r"https://github\.com/([A-Za-z0-9-]+)/([A-Za-z0-9_.-]+)")
MD_LINK = re.compile(r"!?(?:\[[^\]]*\])\(([^)]+)\)")
ZIP_HASH = re.compile(r'"skillpack-kit\.zip"\s*:\s*"([0-9a-fA-F]{64})"')


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def repo_links(text: str) -> set[str]:
    """Return owner/name values for this user's repositories, excluding self."""
    repos = set()
    for owner, name in REPO_LINK.findall(text):
        if owner.lower() == "shizhen-yi" and name.lower() != "shizhen-yi":
            repos.add(f"{owner}/{name}".lower())
    return repos


def relative_target(doc: Path, raw: str) -> Optional[Path]:
    raw = raw.strip()
    if not raw:
        return None
    if raw.startswith("<") and ">" in raw:
        target = raw[1:raw.index(">")]
    else:
        target = raw.split(None, 1)[0]
    if not target or target.startswith(("#", "/", "//")):
        return None
    if re.match(r"^[A-Za-z][A-Za-z0-9+.-]*:", target):
        return None
    target = unquote(target.split("#", 1)[0].split("?", 1)[0])
    if not target:
        return None
    return (doc.parent / target).resolve()


def relative_links(root: Path) -> dict:
    files = sorted(root.glob("*.md"))
    for directory in ("docs", "workshop"):
        files.extend(sorted((root / directory).rglob("*.md")))
    checked = 0
    broken = []
    root_resolved = root.resolve()
    for doc in files:
        for raw in MD_LINK.findall(read(doc)):
            target = relative_target(doc, raw)
            if target is None:
                continue
            checked += 1
            inside = target.is_relative_to(root_resolved)
            if not inside or not target.exists():
                broken.append({"file": str(doc.relative_to(root)), "link": raw})
    return {"files": len(files), "checked": checked, "broken": broken}


def skillpack_hash(root: Path) -> dict:
    page = root / "docs" / "skillpack" / "index.html"
    archive = root / "docs" / "skillpack" / "skillpack-kit.zip"
    result = {"page": str(page.relative_to(root)), "archive": str(archive.relative_to(root))}
    if not page.is_file():
        result.update({"error": "missing gallery page", "match": False})
        return result
    if not archive.is_file():
        result.update({"error": "missing local ZIP", "match": False})
        return result
    match = ZIP_HASH.search(read(page))
    actual = hashlib.sha256(archive.read_bytes()).hexdigest()
    result.update({"embedded_hash": match.group(1).lower() if match else None, "actual_hash": actual})
    result["match"] = bool(match and match.group(1).lower() == actual)
    if not match:
        result["error"] = "page has no skillpack-kit.zip SHA-256"
    return result


def check(root: Path) -> dict:
    root = root.resolve()
    readme = root / "README.md"
    sources = root / "SOURCES.md"
    readme_repos = repo_links(read(readme)) if readme.is_file() else set()
    source_repos = repo_links(read(sources)) if sources.is_file() else set()
    result = {
        "missing_indexes": [p.name for p in (readme, sources) if not p.is_file()],
        "readme_repositories": sorted(readme_repos),
        "sources_repositories": sorted(source_repos),
        "missing_in_sources": sorted(readme_repos - source_repos),
        "extra_in_sources": sorted(source_repos - readme_repos),
        "relative_links": relative_links(root),
        "skillpack_zip": skillpack_hash(root),
    }
    result["passed"] = not (
        result["missing_indexes"]
        or not readme_repos
        or result["missing_in_sources"]
        or result["extra_in_sources"]
        or result["relative_links"]["broken"]
        or not result["skillpack_zip"].get("match", False)
    )
    return result


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path, nargs="?", default=Path(__file__).resolve().parents[1],
                        help="local gallery root containing README.md and SOURCES.md")
    args = parser.parse_args(argv)
    try:
        result = check(args.root)
    except (OSError, UnicodeError, ValueError) as exc:
        parser.error(str(exc))
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
