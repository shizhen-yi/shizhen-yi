"""Generate a Promptfoo config or grade one saved output from this directory."""

import argparse
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SPEC = importlib.util.spec_from_file_location("decision_cases", ROOT / "verify.py")
reference = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(reference)


def trial(project, candidate):
    """Edit this rule to try a repair without changing the fixtures or reference."""
    if project == "Paper Receipts":
        return isinstance(candidate, dict) and candidate.get("sent") is True
    return reference.strict(project, candidate)


RULES = {"strict": reference.strict, "weak": reference.weak, "trial": trial}


def parse(raw):
    if not isinstance(raw, str) or len(raw.encode("utf-8")) > reference.MAX_BYTES:
        raise ValueError("expected a JSON string up to 64 KiB")
    return json.loads(raw, object_pairs_hook=reference.unique_object,
                      parse_constant=reference.finite_number, parse_float=reference.finite_number)


def get_assert(output, context):
    """Promptfoo calls this for each output. Only the scorer sees the label."""
    info = context["vars"]
    expected = info["expected"]
    if expected not in ("accept", "reject"):
        raise ValueError("expected must be accept or reject")
    actual = RULES[info["rule"]](info["project"], parse(output))
    if type(actual) is not bool:
        raise TypeError("the rule must return a boolean")
    verdict = "accept" if actual else "reject"
    ok = verdict == expected
    return {
        "pass": ok,
        "score": int(ok),
        "reason": f'{info["project"]} · expected {expected}, rule returned {verdict}',
    }


def build(rule, lines):
    tests, seen = [], set()
    for line in lines:
        if not line.strip():
            continue
        row = parse(line)
        identity = row["id"]
        if not isinstance(identity, str) or not identity.strip() or identity in seen:
            raise ValueError("missing or repeated case id")
        seen.add(identity)
        if type(row["expected"]) is not bool:
            raise ValueError("expected must be a JSON boolean")
        if row["project"] not in reference.PROJECTS:
            raise ValueError("unknown project")
        parse(row["candidate_json"])
        tests.append({
            "description": f'{identity} · {row["project"]}',
            "providerOutput": row["candidate_json"],
            "vars": {
                "project": row["project"],
                "expected": "accept" if row["expected"] else "reject",
                "rule": rule,
            },
        })
    if not tests:
        raise ValueError("no cases to replay")
    return {
        "description": f"Decision Review Cases · {rule}",
        "providers": ["echo"],
        "prompts": ["Replay the saved candidate."],
        "defaultTest": {"assert": [{"type": "python", "value": "file://replay.py"}]},
        "tests": tests,
    }


def check(config):
    """Use the same assertion without installing the optional runner."""
    failures = 0
    for test in config["tests"]:
        result = get_assert(test["providerOutput"], test)
        if not result["pass"]:
            print(test["description"], result["reason"].split(" · ", 1)[1], sep=" · ")
            failures += 1
    print(f'{len(config["tests"])} cases, {failures} mismatches')
    return int(bool(failures))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("rule", choices=sorted(RULES))
    parser.add_argument("--check", action="store_true",
                        help="run locally instead of printing the Promptfoo configuration")
    args = parser.parse_args()
    try:
        with (ROOT / "data.jsonl").open(encoding="utf-8") as data:
            config = build(args.rule, data)
        if args.check:
            return check(config)
    except (ValueError, KeyError, TypeError, OSError, OverflowError, RecursionError):
        parser.error("check data.jsonl, the selected rule and its boolean return value")
    print(json.dumps(config, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
