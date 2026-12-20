"""Validate the published sitemap and share previews without executing page scripts."""
from html.parser import HTMLParser
from pathlib import Path
from struct import unpack
from xml.etree import ElementTree
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1] / "docs"
SITE = "https://shizhen-yi.github.io/shizhen-yi/"


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {}
        self.finished = False

    def handle_endtag(self, tag):
        if tag == "head":
            self.finished = True

    def handle_starttag(self, tag, attrs):
        if self.finished:
            return
        attrs = dict(attrs)
        if tag == "meta":
            key = attrs.get("property", attrs.get("name", ""))
            if not (key.startswith(("og:", "twitter:")) or key == "description"):
                return
            value = attrs.get("content")
        elif tag == "link" and attrs.get("rel") in ("canonical", "alternate"):
            key = attrs["rel"] + attrs.get("hreflang", "")
            value = attrs.get("href")
        else:
            return
        if not value or not value.strip() or key in self.fields:
            raise ValueError(f"Empty or duplicate {key}")
        self.fields[key] = value


def local(url):
    parsed = urlsplit(url)
    if not url.startswith(SITE) or parsed.query or parsed.fragment:
        raise ValueError(f"Expected a public URL without state: {url}")
    target = (ROOT / url[len(SITE):]).resolve()
    target.relative_to(ROOT)
    if target.is_dir():
        target /= "index.html"
    if not target.is_file():
        raise FileNotFoundError(target)
    return target


def check(url):
    page = Head()
    page.feed(local(url).read_text(encoding="utf-8"))
    fields = page.fields
    if "canonical" not in fields:
        return False
    for key in ("canonical", "og:url"):
        if fields[key] != url:
            raise ValueError(f"{key} differs from {url}")
    for key in ("description", "og:title", "og:description", "og:image:alt", "twitter:image:alt"):
        if not fields[key].strip():
            raise ValueError(f"Missing {key} on {url}")
    articles = {
        SITE + "manual-studio/retro.html", SITE + "manual-studio/retro-en.html",
        SITE + "receipts/retry/", SITE + "receipts/retry/en.html",
        SITE + "batch-proof/run-join.html",
    }
    expected_type = "article" if url in articles else "website"
    if fields["og:type"] != expected_type or fields["twitter:card"] != "summary_large_image":
        raise ValueError(f"Unexpected card type on {url}")
    image = local(fields["og:image"])
    with image.open("rb") as stream:
        header = stream.read(24)
    if header[:8] != b"\x89PNG\r\n\x1a\n" or fields["og:image:type"] != "image/png":
        raise ValueError(f"Expected PNG at {image}")
    if unpack(">II", header[16:24]) != (int(fields["og:image:width"]), int(fields["og:image:height"])):
        raise ValueError(f"Image dimensions changed for {url}")
    if url in (SITE, SITE + "en/"):
        for code, suffix in (("zh-Hans", ""), ("en", "en/"), ("x-default", "en/")):
            if fields["alternate" + code] != SITE + suffix:
                raise ValueError(f"Missing {code} sibling for {url}")
    return True


def main():
    import signal_english

    gallery = ROOT / "signal-cube"
    if signal_english.english((gallery / "index.html").read_text(encoding="utf-8")) != (
        gallery / "en.html"
    ).read_text(encoding="utf-8"):
        raise ValueError("Regenerate Signal Cube with tools/signal_english.py")
    tree = ElementTree.parse(ROOT / "sitemap.xml")
    urls = [e.text for e in tree.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    if not urls or len(set(urls)) != len(urls):
        raise ValueError("Sitemap is empty or contains duplicates")
    previews = {url for url in urls if check(url)}
    required = {
        SITE + suffix for suffix in (
            "", "en/", "lab/", "ai-pm/", "ai-pm/workflow.html", "ai-pm/en.html", "ai-pm/field-test.html",
            "agent-handoff-check/", "before-you-act/", "before-you-act/pairs.html", "before-you-act/compare.html",
            "evidence-skills/", "field-checks/", "skillpack/",
            "scope-memory/", "batch-proof/", "batch-proof/receipts.html", "batch-proof/run-join.html",
            "signal-cube/", "signal-cube/en.html", "creator/en.html", "zhiji/en.html",
            "creator/", "zhiji/", "framelog/", "framelog/en.html",
            "manual-studio/", "manual-studio/zh.html", "manual-studio/retro.html",
            "manual-studio/retro-en.html", "receipts/", "receipts/en.html",
            "receipts/retry/", "receipts/retry/en.html",
            "field-checks/copy-review/", "field-checks/copy-review/zh.html",
            "field-checks/offer/", "field-checks/offer/zh.html",
        )
    }
    missing = (required | set(urls)) - previews
    if missing:
        raise ValueError(f"Missing previews: {sorted(missing)}")
    print(f"{len(urls)} sitemap entries, {len(previews)} complete static previews")


if __name__ == "__main__":
    main()
