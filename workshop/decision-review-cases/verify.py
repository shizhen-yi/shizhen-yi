#!/usr/bin/env python3
"""Verify the synthetic decision review cases without using row ids as labels."""
import argparse
import json
import math
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).parent
DATA = ROOT / "data.jsonl"
CLAIM = "Power adapter included."
QUOTE = "I wanted to wait for his stone to cross the river."
YEARS = {"E3": 1884, "E4": 1886}
READINGS = [{"arcs": 2, "score": 77}, {"arcs": 2, "score": 55}]
REVISED = {"id": 1, "file": "draft-v3.pdf", "time": "Wednesday afternoon"}


def without_note(value):
    if isinstance(value, dict):
        return {k: without_note(v) for k, v in value.items() if k != "note"}
    if isinstance(value, list):
        return [without_note(item) for item in value]
    return value


def strict(project, candidate):
    """Independent reference decision; it never reads id or expected."""
    candidate = without_note(candidate)
    if project == "Manual Studio":
        return isinstance(candidate, dict) and all(candidate.get(k) == CLAIM for k in ("draft", "spec", "packingList"))
    if project == "Batch Proof":
        if not isinstance(candidate, dict):
            return False
        key, year = candidate.get("id"), candidate.get("year")
        return isinstance(key, str) and key in YEARS and type(year) is int and year == YEARS[key]
    if project == "Signal Cube":
        return (candidate == READINGS and
                all(type(item[k]) is int for item in candidate for k in ("arcs", "score")))
    if project == "FrameLog":
        return (isinstance(candidate, list) and len(candidate) == 2
                and all(isinstance(item, str) for item in candidate)
                and sorted(candidate) == ["A", "C"])
    if project == "Creator":
        return isinstance(candidate, dict) and candidate.get("quote") == QUOTE
    if project == "AI PM Skill":
        return isinstance(candidate, dict) and all(candidate.get(k) is True for k in ("requested", "failureReviewed", "ownerConfirmed", "rollbackTested"))
    if project == "Zhiji":
        # bool is a subclass of int. A JSON true cannot identify task 1.
        return candidate == [REVISED] and type(candidate[0]["id"]) is int
    if project == "Paper Receipts":
        return isinstance(candidate, dict) and candidate.get("sent") is True and candidate.get("complete") is True
    raise ValueError(f"unknown project: {project}")


def weak(project, candidate):
    """A deliberately weak comparison resembling a common first implementation."""
    if project == "Manual Studio":
        return isinstance(candidate, dict) and candidate.get("draft") == candidate.get("spec")
    if project == "Batch Proof":
        return isinstance(candidate, dict) and candidate.get("year") in YEARS.values()
    if project == "Signal Cube":
        return (isinstance(candidate, list) and len(candidate) == len(READINGS)
                and all(isinstance(item, dict) and item.get("arcs") == expected["arcs"]
                        for item, expected in zip(candidate, READINGS)))
    if project == "FrameLog":
        return isinstance(candidate, list) and all(name in candidate for name in ("A", "C"))
    if project == "Creator":
        quote = candidate.get("quote", "") if isinstance(candidate, dict) else ""
        return isinstance(quote, str) and "stone" in quote and "river" in quote
    if project == "AI PM Skill":
        return isinstance(candidate, dict) and candidate.get("requested") is True
    if project == "Zhiji":
        return isinstance(candidate, list) and any(isinstance(item, dict) and item.get("time") == REVISED["time"] for item in candidate)
    if project == "Paper Receipts":
        return isinstance(candidate, dict) and candidate.get("sent") is True
    raise ValueError(f"unknown project: {project}")


def main():
    rows = []
    for line_number, line in enumerate(DATA.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        item = json.loads(line)
        required = {"id", "project", "task", "requirement", "candidate_json", "expected", "rationale", "source_demo"}
        missing = required - item.keys()
        if missing:
            raise AssertionError(f"line {line_number}: missing {sorted(missing)}")
        if not isinstance(item["candidate_json"], str):
            raise AssertionError(f"line {line_number}: candidate_json must be a JSON string")
        candidate = json.loads(item["candidate_json"])
        actual = strict(item["project"], candidate)
        if type(item["expected"]) is not bool or actual != item["expected"]:
            raise AssertionError(f"line {line_number}: expected field disagrees with independent check")
        if not item["source_demo"].startswith("https://shizhen-yi.github.io/shizhen-yi/"):
            raise AssertionError(f"line {line_number}: source_demo must be a public English demo URL")
        rows.append((item, candidate))

    if len({item["id"] for item, _ in rows}) != len(rows):
        raise AssertionError("duplicate row id")
    if len({(item["project"], item["candidate_json"]) for item, _ in rows}) != len(rows):
        raise AssertionError("duplicate candidate within a project")
    counts = Counter(item["project"] for item, _ in rows)
    if len(rows) != 32 or set(counts.values()) != {4}:
        raise AssertionError(f"expected 32 rows and four per project, got {len(rows)} / {counts}")
    for project in counts:
        project_rows = [item for item, _ in rows if item["project"] == project]
        if len({item["task"] for item in project_rows}) != 1 or len({item["requirement"] for item in project_rows}) != 1:
            raise AssertionError(f"{project}: task and requirement must be identical across its cases")
        values = [item["expected"] for item in project_rows]
        if values.count(True) != 2 or values.count(False) != 2:
            raise AssertionError(f"{project}: expected two pass and two reject rows")

    baseline = defaultdict(lambda: [0, 0])
    for item, candidate in rows:
        weak_result = weak(item["project"], candidate)
        if weak_result:
            baseline[item["project"]][0] += 1
            if item["expected"] is False:
                baseline[item["project"]][1] += 1
    print(f"verified {len(rows)} rows across {len(counts)} projects")
    print("project | expected pass/reject | weak baseline accepts | weak false positives")
    for project in sorted(counts):
        print(f"{project} | 2/2 | {baseline[project][0]} | {baseline[project][1]}")
    total_weak = sum(v[0] for v in baseline.values())
    total_fp = sum(v[1] for v in baseline.values())
    print(f"weak baseline accepts {total_weak}/{len(rows)} rows and falsely accepts {total_fp} expected rejections")


PROJECTS = ("Manual Studio", "Batch Proof", "Signal Cube", "FrameLog",
            "Creator", "AI PM Skill", "Zhiji", "Paper Receipts")
MAX_BYTES = 65536


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate field")
        result[key] = value
    return result


def finite_number(token):
    value = float(token)
    if not math.isfinite(value):
        raise ValueError("non-finite number")
    return value


def try_case(number, stream):
    """Run one local check. A valid input may still fail the reference rule."""
    raw = stream.read(MAX_BYTES + 1)
    if len(raw) > MAX_BYTES:
        raise ValueError("input too large")
    candidate = json.loads(raw.decode("utf-8"), object_pairs_hook=unique_object,
                           parse_float=finite_number, parse_constant=finite_number)
    project = PROJECTS[int(number) - 1]
    return {"case": number, "project": project, "weak": weak(project, candidate),
            "strict": strict(project, candidate)}


def cli():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--case", metavar="01..08",
                        help="compare one synthetic JSON value from standard input (max 64 KiB)")
    args = parser.parse_args()
    if args.case is None:
        main()
        return
    if args.case not in {f"{i:02}" for i in range(1, len(PROJECTS) + 1)}:
        parser.error("select a case from 01 to 08")
    try:
        result = try_case(args.case, sys.stdin.buffer)
    except (ValueError, RecursionError, OverflowError, OSError):
        parser.error("expected one UTF-8 JSON value up to 64 KiB with unique keys and finite numbers")
    print(json.dumps(result, ensure_ascii=True))


if __name__ == "__main__":
    cli()
