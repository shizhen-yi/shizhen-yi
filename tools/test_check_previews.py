import unittest
from unittest.mock import patch
from xml.etree import ElementTree

import check_previews as previews


class PreviewTests(unittest.TestCase):
    def test_extra_sitemap_page_needs_a_preview(self):
        tree = ElementTree.parse(previews.ROOT / "sitemap.xml")
        ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
        page = ElementTree.SubElement(tree.getroot(), ns + "url")
        extra = previews.SITE + "example/"
        ElementTree.SubElement(page, ns + "loc").text = extra
        with patch.object(previews.ElementTree, "parse", return_value=tree), patch.object(
            previews, "check", side_effect=lambda url: url != extra
        ):
            with self.assertRaisesRegex(ValueError, "Missing previews: .*example/"):
                previews.main()

    def test_required_page_must_stay_in_sitemap(self):
        tree = ElementTree.parse(previews.ROOT / "sitemap.xml")
        ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
        root = tree.getroot()
        for page in root.findall(ns + "url"):
            if page.findtext(ns + "loc") == previews.SITE + "receipts/retry/":
                root.remove(page)
        with patch.object(previews.ElementTree, "parse", return_value=tree), patch.object(
            previews, "check", return_value=True
        ):
            with self.assertRaisesRegex(ValueError, "Missing previews: .*receipts/retry/"):
                previews.main()

    def test_article_card_is_not_an_app_card(self):
        url = previews.SITE + "manual-studio/retro.html"
        markup = previews.local(url).read_text(encoding="utf-8")
        self.assertTrue(previews.check(url))
        wrong = markup.replace('content="article"', 'content="website"')
        with patch.object(previews.Path, "read_text", return_value=wrong):
            with self.assertRaisesRegex(ValueError, "Unexpected card type"):
                previews.check(url)
