#!/usr/bin/env python3
"""Check the numbered lecture references offline. Run python3 tools/check_references.py."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
from xml.etree import ElementTree as ET

LECTURES = Path(__file__).resolve().parents[1] / "lectures"
CHAPTERS = range(1, 17)
errors = []
totals = Counter()


class Document(HTMLParser):
    """Parse HTML (including void tags) into a tree for local structural checks."""
    void = set("area base br col embed hr img input link meta param source track wbr".split())

    def __init__(self, path):
        super().__init__()
        self.stack = [ET.Element("document")]
        self.feed(path.read_text(encoding="utf-8"))
        self.close()
        self.root = self.stack[0]

    def handle_starttag(self, tag, attrs):
        node = ET.SubElement(self.stack[-1], tag, dict(attrs))
        if tag not in self.void:
            self.stack.append(node)

    def handle_endtag(self, tag):
        if tag not in self.void:
            for i in range(len(self.stack) - 1, 0, -1):
                if self.stack[i].tag == tag:
                    del self.stack[i:]
                    break

    def handle_data(self, data):
        node = self.stack[-1]
        node.text = (node.text or "") + data


def marked(root, name):
    return [node for node in root.iter() if name in node.get("class", "").split()]


def text(node):
    return " ".join(" ".join(node.itertext()).split())


def links(node):
    return [a.get("href", "") for a in node.iter("a")]


def check_lesson(section, filename, article):
    number = section.get("id", "")[1:]

    def check(ok, message):
        if not ok:
            errors.append(f"{filename} L{number}: {message}")

    panels = marked(section, "proof-sources")
    check(len(panels) == 1, f"expected one .proof-sources, found {len(panels)}")
    if len(panels) != 1:
        return
    panel = panels[0]
    anchor = "sources-" + number
    check(panel.tag == "details" and panel.get("id") == anchor, f"expected details#{anchor}")
    # course.js appends .path-nav at runtime unless the HTML already supplies it.
    tail = [panel] + marked(section, "path-nav")
    check(section[-len(tail):] == tail and marked(section, "ex"),
          "put References after exercises, immediately before navigation or the lesson end")
    notes = marked(panel, "source-note")
    check(notes == marked(section, "source-note"), "source note outside References")
    for name in ("source-link", "return-steps"):
        check(marked(section, name) == [a for note in notes for a in marked(note, name)],
              f".{name} outside a source note")
    summary = panel.find("summary")
    check(notes and summary is not None and re.fullmatch(rf"References {len(notes)} notes?", text(summary)),
          f"expected References summary with {len(notes)} notes")
    check([a.get("href") for a in marked(panel, "browse-sources")] == [f"sources.html#lesson-{number}"],
          "wrong or missing sources index link")

    citations, returns, urls = Counter(), Counter(), set()
    for i, note in enumerate(notes, 1):
        ref = f"ref-{number}-{i}"
        check(note.get("id") == ref and [text(n) for n in marked(note, "cite-no")] == [f"[{i}]"],
              f"expected #{ref} with label [{i}]")
        sources = marked(note, "source-link")
        check(sources, f"#{ref} has no source link")
        for a in sources:
            url = a.get("href", "")
            urls.add(url)
            page = re.fullmatch(r"https?://[^#\s]+#page=([1-9]\d*)", url)
            loc = marked(a, "ref-loc")
            check(a.tag == "a" and page and len(loc) == 1 and
                  re.fullmatch(rf"· PDF {page[1]} ↗", text(loc[0])),
                  f"#{ref} missing or mismatched PDF locator for {url!r}")
        for group in marked(note, "return-steps"):
            returns.update((href, "#" + ref) for href in links(group))

    steps = [h for group in marked(section, "steps") for h in group.iter("h4")]
    for i, heading in enumerate(steps, 1):
        step = f"step-{number}-{i}"
        check(heading.get("id") == step, f"expected heading #{step}")
        refs = marked(heading, "step-citation")
        check(refs, f"#{step} missing citation")
        for a in refs:
            href = a.get("href", "")
            check(a.tag == "a" and href in {"#" + n.get("id", "") for n in notes}
                  and text(a) == f"[{href.split('-')[-1]}]", f"#{step} invalid citation {href!r}")
            citations["#" + step, href] += 1
    check(sum(citations.values()) == len(marked(section, "step-citation")), "citation outside step heading")
    for pair in citations.keys() | returns.keys():
        check(citations[pair] == returns[pair] == 1, f"{pair} has {citations[pair]} citations, {returns[pair]} returns")
    totals.update(lessons=1, notes=len(notes), steps=len(steps), citations=sum(citations.values()),
                  returns=sum(returns.values()), sources=len(marked(section, "source-link")))

    check(article is not None, "missing article in sources.html")
    if article is not None:
        targets = links(article)
        check(targets.count(filename + "#" + anchor) == 1, "wrong return link in sources.html")
        pages = {href for href in targets if "#page=" in href}
        for a in article.iter("a"):
            url = a.get("href", "")
            if url in pages:
                check(text(a) == "PDF " + url.split("#page=")[-1], f"sources.html page label for {url}")
        check(urls == pages, f"PDF links differ from sources.html by {sorted(urls ^ pages)}")


def main():
    index = Document(LECTURES / "sources.html").root
    articles = {}
    for group in index.iter("section"):
        if group.get("data-group") in map(str, CHAPTERS):
            for article in group.iter("article"):
                key = article.get("id")
                if key in articles:
                    errors.append(f"sources.html: duplicate #{key}")
                articles[key] = article
    for chapter in CHAPTERS:
        files = list(LECTURES.glob(f"{chapter:02d}-*.html"))
        if len(files) != 1:
            errors.append(f"expected one file for chapter {chapter}, found {len(files)}")
            continue
        path = files[0]
        root = Document(path).root
        ids = Counter(n.get("id") for n in root.iter() if n.get("id"))
        for key, count in ids.items():
            if count > 1 and key.startswith(("L", "step-", "ref-", "sources-")):
                errors.append(f"{path.name}: duplicate #{key}")
        lessons = marked(root, "lesson")
        if not lessons:
            errors.append(f"{path.name}: no lessons")
        for lesson in lessons:
            number = lesson.get("id", "")[1:]
            if not re.fullmatch(r"L\d{2,}", lesson.get("id", "")):
                errors.append(f"{path.name}: invalid lesson ID {lesson.get('id')!r}")
            check_lesson(lesson, path.name, articles.pop("lesson-" + number, None))
    for key in articles:
        errors.append(f"sources.html: unmatched article #{key}")
    print(", ".join(f"{n} {key}" for key, n in totals.items()), f"({len(errors)} errors)")
    for error in errors:
        print(error, file=sys.stderr)
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
