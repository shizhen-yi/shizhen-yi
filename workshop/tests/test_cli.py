"""Exercise the public interface without installing dependencies."""
import json
from pathlib import Path
import subprocess
import sys
import unittest

HERE = Path(__file__).resolve().parents[1] / "decision-review-cases"
PROJECTS = ("Manual Studio", "Batch Proof", "Signal Cube", "FrameLog",
            "Creator", "AI PM Skill", "Zhiji", "Paper Receipts")


def run(case, raw):
    return subprocess.run([sys.executable, "-I", "-B", str(HERE / "verify.py"), "--case", case],
                          input=raw, capture_output=True, timeout=10)


class CandidateInput(unittest.TestCase):
    def test_all_labels_and_project_numbers(self):
        records = (HERE / "data.jsonl").read_text(encoding="utf-8").splitlines()
        self.assertEqual(len(records), 32)
        for line in records:
            row = json.loads(line)
            with self.subTest(row=row["id"]):
                case = f'{PROJECTS.index(row["project"]) + 1:02}'
                result = run(case, row["candidate_json"].encode())
                self.assertEqual(result.returncode, 0)
                self.assertEqual(result.stderr, b"")
                self.assertEqual(json.loads(result.stdout), {
                    "case": case, "project": row["project"], "weak": True,
                    "strict": row["expected"],
                })

    def test_malformed_inputs_do_not_echo_data(self):
        marker = b"synthetic-private-marker"
        for raw in (b'{"note":"' + marker, b'{"note":"' + marker + b'","id":1,"id":2}',
                    b'{"note":"' + marker + b'","year":NaN}', b" " * 65537 + marker,
                    b"\xff" + marker, b'{"year":1e999}', b"{} {}", b"", b"[" * 1500 + b"]" * 1500):
            result = run("02", raw)
            self.assertEqual(result.returncode, 2)
            self.assertFalse(result.stdout)
            self.assertNotIn(marker, result.stderr)
            self.assertNotIn(b"Traceback", result.stderr)

    def test_unknown_case(self):
        for case in ("00", "09", "abc"):
            self.assertEqual(run(case, b"{}").returncode, 2)

    def test_boolean_id_is_not_task_one(self):
        raw = b'[{"id":true,"file":"draft-v3.pdf","time":"Wednesday afternoon"}]'
        result = run("07", raw)
        self.assertEqual(result.returncode, 0)
        self.assertIs(json.loads(result.stdout)["strict"], False)


if __name__ == "__main__":
    unittest.main()
