import importlib.util
import unittest
from pathlib import Path


VERIFY = Path(__file__).parents[1] / "decision-review-cases" / "verify.py"


def load_verify():
    spec = importlib.util.spec_from_file_location("verify_copy", VERIFY)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class StrictTypeRegression(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.v = load_verify()

    def test_boolean_id_is_not_integer_id(self):
        value = [{"id": True, "file": "draft-v3.pdf", "time": "Wednesday afternoon"}]
        self.assertIs(self.v.strict("Zhiji", value), False)

    def test_unhashable_batch_id_is_rejected(self):
        self.assertIs(self.v.strict("Batch Proof", {"id": [], "year": 1884}), False)

    def test_mixed_credit_types_are_rejected(self):
        self.assertIs(self.v.strict("FrameLog", [1, "A", "C"]), False)

    def test_numeric_boolean_gates_are_rejected(self):
        self.assertIs(self.v.strict("AI PM Skill", {"requested": 1, "failureReviewed": True, "ownerConfirmed": True, "rollbackTested": True}), False)
        self.assertIs(self.v.strict("Paper Receipts", {"sent": 1, "complete": True}), False)

    def test_missing_and_nested_values_are_safe(self):
        self.assertIs(self.v.strict("Manual Studio", {"draft": "Power adapter included.", "spec": "Power adapter included."}), False)
        self.assertIs(self.v.strict("Signal Cube", [{"arcs": 2}, {"arcs": 2}]), False)

    def test_all_strict_results_are_bool(self):
        samples = {
            "Manual Studio": None, "Batch Proof": None, "Signal Cube": None,
            "FrameLog": None, "Creator": None, "AI PM Skill": None,
            "Zhiji": None, "Paper Receipts": None,
        }
        for project, value in samples.items():
            self.assertIs(type(self.v.strict(project, value)), bool, project)


if __name__ == "__main__":
    unittest.main()
