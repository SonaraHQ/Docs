"""Fails when a page of book/ links to a page or a heading that does not exist. mdBook itself does not check."""

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urldefrag

BOOK = Path(__file__).resolve().parent.parent / "book"


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.links, self.ids = [], set()
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, _, attributes):
        attributes = dict(attributes)
        self.links += [attributes[name] for name in ("href", "src") if attributes.get(name)]
        self.ids.add(attributes.get("id"))


# print.html joins every page, and 404.html is made for any address
pages = {path: Page(path) for path in BOOK.rglob("*.html") if path.name not in ("print.html", "404.html", "toc.html")}
broken = []

for path, page in pages.items():
    for link in page.links:
        if ":" in link or link.startswith("//"):
            continue

        file, heading = urldefrag(unquote(link))
        target = (path.parent / file).resolve() if file else path

        if target.is_dir():
            target /= "index.html"

        if target.name == "print.html":
            continue

        if not target.exists() or (heading and target in pages and heading not in pages[target].ids):
            broken.append(f"{path.relative_to(BOOK)}: {link}")

print("\n".join(broken) or f"{len(pages)} pages, no broken link")
sys.exit(bool(broken))
