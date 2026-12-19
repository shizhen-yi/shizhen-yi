"""Check the grader exercise without a provider, runner, or credentials."""

import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import unittest
from unittest.mock import patch

HERE = Path(__file__).resolve().parents[1] / "decision-review-cases"
SPEC = importlib.util.spec_from_file_location("replay", HERE / "replay.py")
replay = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(replay)
LINES = (HERE / "data.jsonl").read_text(encoding="utf-8").splitlines()


def run(*args):
    return subprocess.run([sys.executable, "-I", "-B", str(HERE / "replay.py"), *args],
                          capture_output=True, text=True, encoding="utf-8", timeout=10)


class ReplayTest(unittest.TestCase):
    def test_all_raw_outputs_and_expected_outcomes(self):
        for rule in ("weak", "trial", "strict"):
            config = run(rule)
            self.assertEqual(config.returncode, 0, config.stderr)
            settings = json.loads(config.stdout)
            self.assertEqual(settings["providers"], ["echo"])
            self.assertEqual(settings["defaultTest"]["assert"],
                             [{"type": "python", "value": "file://replay.py"}])
            self.assertEqual(len(settings["tests"]), 32)
            for line, test in zip(LINES, settings["tests"]):
                row = json.loads(line)
                self.assertEqual(test["providerOutput"], row["candidate_json"])
                verdict = replay.get_assert(test["providerOutput"], test)
                # Learners may change trial(). Keep the two reference modes fixed.
                if rule == "trial":
                    result = replay.trial(row["project"], json.loads(row["candidate_json"]))
                    matches = result == row["expected"]
                else:
                    matches = rule == "strict" or row["expected"]
                self.assertIs(verdict["pass"], matches)
                self.assertEqual(verdict["score"], int(matches))

    def test_command_exit_and_count(self):
        trial_errors = sum(replay.trial(row["project"], json.loads(row["candidate_json"])) != row["expected"]
                           for row in map(json.loads, LINES))
        for name, count in (("weak", 16), ("trial", trial_errors), ("strict", 0)):
            result = run(name, "--check")
            self.assertEqual(result.returncode, int(count > 0))
            self.assertTrue(result.stdout.endswith(f"32 cases, {count} mismatches\n"))
            self.assertEqual(result.stderr, "")

    def test_candidate_only_reaches_rule_with_project(self):
        test = replay.build("strict", LINES)["tests"][0]
        calls = []

        def spy(*args):
            calls.append(args)
            return True

        with patch.dict(replay.RULES, strict=spy):
            a = replay.get_assert(test["providerOutput"], test)
            test["vars"]["expected"] = "reject" if test["vars"]["expected"] == "accept" else "accept"
            b = replay.get_assert(test["providerOutput"], test)
        self.assertNotEqual(a["pass"], b["pass"])
        self.assertEqual(calls, [(test["vars"]["project"], json.loads(test["providerOutput"]))] * 2)

    def test_invalid_input_is_never_a_correct_rejection(self):
        test = {"vars": {"expected": "reject", "project": "Paper Receipts", "rule": "strict"}}
        for bad in ('{"sent":true,"sent":false}', "not json", "[1e999]", "NaN",
                    'true' + " " * 65536, 1, None):
            with self.assertRaises((TypeError, ValueError)):
                replay.get_assert(bad, test)

    def test_ambiguous_labels_and_duplicates_fail(self):
        row = json.loads(LINES[0])
        for data in ([], [LINES[0], LINES[0]], [json.dumps(dict(row, expected=1))],
                     [json.dumps(dict(row, project="Nonexistent"))]):
            with self.assertRaises(ValueError):
                replay.build("strict", data)

    def test_rule_result_must_be_boolean(self):
        test = replay.build("trial", LINES)["tests"][0]
        with patch.dict(replay.RULES, trial=lambda *args: 0):
            with self.assertRaises(TypeError):
                replay.get_assert(test["providerOutput"], test)


if __name__ == "__main__":
    unittest.main()
