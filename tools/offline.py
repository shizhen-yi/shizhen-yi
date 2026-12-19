"""Build self-contained English tools. Run python3 tools/offline.py [--check]."""
from base64 import b64encode
from hashlib import sha256
from html import escape, unescape
from pathlib import Path
import re
import sys
from urllib.parse import urljoin

DOCS = Path(__file__).resolve().parents[1] / 'docs'
BASE = 'https://shizhen-yi.github.io/shizhen-yi/'
PAGES = [('creator', 'en', 'en', 'quote-check'),
         ('ai-pm', 'en', 'en', 'decision-memo'),
         ('manual-studio', 'index', 'case', 'manual-review')]


def digest(text):
    return "'sha256-" + b64encode(sha256(text.encode()).digest()).decode() + "'"


def build(folder, page, style, file):
    src = DOCS / folder
    html = (src / (page + '.html')).read_text(encoding='utf-8')
    css = (src / (style + '.css')).read_text(encoding='utf-8')
    script = 'choice' if folder == 'manual-studio' else page
    js = (src / (script + '.js')).read_text(encoding='utf-8')
    if folder == 'creator':
        # The example panel uses a second sheet. Preserve cascade order
        # and hash the complete inline CSS for the offline content policy.
        html, count = re.subn(r'<link rel="stylesheet" href="\.\./entry\.css"\s*/?>', '', html)
        if count != 1:
            raise ValueError('Expected the shared entry panel stylesheet')
        css += '\n' + (DOCS / 'entry.css').read_text(encoding='utf-8')
        notice = (src / 'LICENSE.txt').read_text(encoding='utf-8')
        assert '-->' not in notice
        html = html.replace('</html>', '<!--\n' + notice + '\n-->\n</html>')
    if folder == 'manual-studio':
        # Include the interactive exercise, omit the separate video and editor.
        html = re.sub(r'<section class="band wide">.*?</main>', '</main>', html, count=1, flags=re.S)
        speaker = b64encode((src / 'speaker.svg').read_bytes()).decode()
        html = html.replace('src="speaker.svg"', 'src="data:image/svg+xml;base64,' + speaker + '"')
    if '</script' in js.lower() or '</style' in css.lower():
        raise ValueError('Unexpected closing tag')
    html, n = re.subn(r'<link rel="stylesheet" href="' + style + r'\.css"\s*/?>', lambda _: '<style>' + css + '</style>', html)
    assert n == 1
    html, n = re.subn(r'[ \t]*<script[^>]+src="' + script + r'\.js"[^>]*>\s*</script>', '', html)
    assert n == 1
    html = html.replace('</body>', '<script>' + js + '</script></body>')

    def online_link(m):
        href = unescape(m.group(1))
        if href.startswith(('#', 'data:', 'https://')):
            return m[0]
        return 'href="' + escape(urljoin(BASE + folder + '/', href), quote=True) + '"'

    html = re.sub(r'href="([^"]*)"', online_link, html)
    # External references open separately, including from an embedded Space.
    html = re.sub(r'<a(?=[^>]*href="https:)(?![^>]*target=)', '<a target="_blank" rel="noopener noreferrer"', html)
    csp = ("default-src 'none'; style-src " + digest(css) + "; script-src " + digest(js) +
           "; img-src data:; base-uri 'none'; form-action 'none'; connect-src 'none'; object-src 'none'")
    html, n = re.subn(r'content="default-src [^"]+"', lambda _: 'content="' + csp + '"', html)
    assert n == 1 and 'src="https:' not in html and '<video' not in html
    assert not re.search(r'<script\b[^>]*src=', html, re.I)
    if re.search(r'<link\b[^>]*\brel\s*=\s*["\x27]?stylesheet\b', html, re.I):
        raise ValueError('Offline edition still links to a stylesheet')
    return file + '.html', html.encode('utf-8')


def studio():
    """Inline the FrameLog editor, preserving the six script boundaries and order."""
    src = DOCS / 'framelog'
    html = (src / 'studio.html').read_text(encoding='utf-8')
    css = (src / 'src/app.css').read_text(encoding='utf-8')
    sheet = '<link rel="stylesheet" href="src/app.css">'
    if html.count(sheet) != 1 or '</style' in css.lower() or 'url(' in css.lower():
        raise ValueError('Unexpected FrameLog stylesheet')
    html = html.replace(sheet, '<style>' + css + '</style>')
    modules = ('core', 'storage', 'art', 'reader', 'media', 'app')
    pattern = re.compile(r'^  <script defer src="src/(\w+)\.js"></script>\n', re.M)
    if tuple(pattern.findall(html)) != modules:
        raise ValueError('FrameLog script list changed')
    html = pattern.sub('', html)
    scripts = []
    for module in modules:
        js = (src / 'src' / (module + '.js')).read_text(encoding='utf-8')
        if '</script' in js.lower():
            raise ValueError('Unexpected closing script tag in ' + module)
        if module == 'app':
            # A saved HTML file has no query string. Start in English unless
            # a language was selected explicitly. Keep existing projects intact.
            old = "new URLSearchParams(location.search).get('lang')==='en'?'en':'zh'"
            if js.count(old) != 1:
                raise ValueError('Review the language selector before building')
            js = js.replace(old, "new URLSearchParams(location.search).get('lang')==='zh'?'zh':'en'")
        scripts.append(js)
    policy = ' '.join(digest(js) for js in scripts)
    if html.count("script-src 'self'") != 1 or "connect-src 'none'" not in html:
        raise ValueError('Review the FrameLog content policy')
    html = html.replace("script-src 'self'", 'script-src ' + policy)
    inline = '\n'.join('<script>' + js + '</script>' for js in scripts)
    html = html.replace('</body>', inline + '\n</body>')
    if re.search(r'<script\b[^>]*\bsrc=|<link\b[^>]*stylesheet', html, re.I):
        raise ValueError('External assets remain in the portable editor')
    return 'framelog.html', html.encode('utf-8')


def editions():
    for entry in PAGES:
        yield build(*entry)
    yield studio()



if __name__ == '__main__':
    for name, blob in editions():
        target = DOCS / 'offline' / name
        if '--check' in sys.argv:
            if target.read_bytes() != blob:
                raise SystemExit('Rebuild ' + name)
        else:
            target.parent.mkdir(exist_ok=True)
            target.write_bytes(blob)
        print(name, sha256(blob).hexdigest())
