"""Build the English Signal Cube entry from the shared gallery markup."""

import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "docs/signal-cube"
URL = "https://shizhen-yi.github.io/shizhen-yi/signal-cube/"
TITLE = "Signal Cube · Same two arcs, different scores"
DESCRIPTION = (
    "Compare two simulated signals scoring 77 and 55. "
    "Explore 2,400 captured frames in your browser without measuring your network."
)
ALT = "Two simulated signals with two arcs each and quality scores of 77 and 55."


def english(source):
    head, body = source.split("</head>", 1)
    head = head.replace('lang="zh-CN"', 'lang="en"', 1)
    head = re.sub(r"<title>.*?</title>", f"<title>{TITLE}</title>", head)
    for key, value in {
        "description": DESCRIPTION,
        "og:title": TITLE,
        "og:description": DESCRIPTION,
        "og:image:alt": ALT,
        "twitter:image:alt": ALT,
        "og:url": URL + "en.html",
    }.items():
        head, count = re.subn(
            rf'((?:property|name)="{re.escape(key)}" content=")[^"]*"',
            lambda match: match[1] + value + '"',
            head,
        )
        if count != 1:
            raise ValueError(f"Expected one field for {key}")
    head = head.replace(
        f'rel="canonical" href="{URL}"', f'rel="canonical" href="{URL}en.html"'
    )
    if re.search(r"[\u4e00-\u9fff]", head):
        raise ValueError("Unexpected Chinese text in the English preview")
    # Preserve both translations for switching at runtime.
    body = body.replace('id="lang">English', 'id="lang">中文')
    body = re.sub(
        r'(data-text="[^"|]+\|([^"]+)"[^>]*>)[^<]*(?=</)',
        lambda match: match[1] + match[2],
        body,
    )
    return head + "</head>" + body


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    path = ROOT / "en.html"
    content = english((ROOT / "index.html").read_text(encoding="utf-8"))
    if parser.parse_args().check:
        if path.read_text(encoding="utf-8") != content:
            raise SystemExit("Run python3 tools/signal_english.py to refresh en.html")
    else:
        path.write_text(content, encoding="utf-8")
