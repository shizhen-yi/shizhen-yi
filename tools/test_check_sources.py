import hashlib
import json
import tempfile
import unittest
from pathlib import Path

from check_sources import check, repo_links


class CheckSourcesTests(unittest.TestCase):
    def test_repo_links_filters_self_and_keeps_owner_name(self):
        text = (
            "[self](https://github.com/shizhen-yi/shizhen-yi) "
            "[one](https://github.com/shizhen-yi/demo/blob/main/README.md) "
            "[other](https://github.com/example/demo)"
        )
        self.assertEqual(repo_links(text), {"shizhen-yi/demo"})

    def test_relative_links_ignore_external_and_find_missing(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "docs").mkdir()
            (root / "README.md").write_text(
                "[ok](docs/ok.txt) [missing](docs/nope.txt) [web](https://example.invalid/x)\n",
                encoding="utf-8",
            )
            (root / "SOURCES.md").write_text("", encoding="utf-8")
            (root / "docs/ok.txt").write_text("ok", encoding="utf-8")
            result = check(root)
            self.assertEqual(len(result["relative_links"]["broken"]), 1)
            self.assertEqual(result["relative_links"]["broken"][0]["link"], "docs/nope.txt")

    def test_skillpack_hash_is_local_and_generic(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            page = root / "docs/skillpack"
            page.mkdir(parents=True)
            archive = page / "skillpack-kit.zip"
            archive.write_bytes(b"fixture")
            digest = hashlib.sha256(b"fixture").hexdigest()
            (page / "index.html").write_text(
                json.dumps({"skillpack-kit.zip": digest}), encoding="utf-8"
            )
            (root / "README.md").write_text("", encoding="utf-8")
            (root / "SOURCES.md").write_text("", encoding="utf-8")
            result = check(root)
            self.assertTrue(result["skillpack_zip"]["match"])

    def test_empty_and_missing_indexes_do_not_pass(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            result = check(root)
            self.assertEqual(result["missing_indexes"], ["README.md", "SOURCES.md"])
            self.assertFalse(result["passed"])

    def test_guide_with_spaces_and_missing_source(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            link = "[example](https://github.com/shizhen-yi/example/tree/main)"
            (root / "README.md").write_text(link + ' [Guide](<a guide.md> "Title")', encoding="utf-8")
            (root / "a guide.md").touch()
            (root / "SOURCES.md").write_text("", encoding="utf-8")
            result = check(root)
            self.assertFalse(result["relative_links"]["broken"])
            self.assertEqual(result["missing_in_sources"], ["shizhen-yi/example"])

    def test_archive_mismatch_fails_even_if_links_agree(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for name in ("README.md", "SOURCES.md"):
                (root / name).write_text("[demo](https://github.com/shizhen-yi/demo)", encoding="utf-8")
            page = root / "docs/skillpack"
            page.mkdir(parents=True)
            (page / "index.html").write_text(json.dumps({"skillpack-kit.zip": "a" * 64}), encoding="utf-8")
            (page / "skillpack-kit.zip").write_bytes(b"changed")
            self.assertFalse(check(root)["passed"])


if __name__ == "__main__":
    unittest.main()
