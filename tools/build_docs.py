"""Makes the website's docs pages (docs/guide/) from the README and the guides in docs/.

Run it after editing either:  pip install markdown  then  python tools/build_docs.py
"""
import hashlib
import html
import posixpath
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "guide"
REPO = "https://github.com/Jailhouse8317/zero-drag-framework"
SITE = "https://jailhouse8317.github.io/zero-drag-framework/"

# page: (title, one line about it, sources). A source is a file, or (file, [heading starts]).
PAGES = {
    "index": ("Overview", "The loop, how to start, and when to use something else.",
              [("README.md", ["The loop", "Quick start", "Ground rules", "When not to use it"])]),
    "documents": ("Which document, when", "What goes in the cycle notes, and what goes in the PRD.",
                  [("README.md", ["Which document"])]),
    "spec-driven-workflow": ("Working from a PRD", "Write down what to build, then build from it.",
                             ["docs/spec-driven-workflow.md"]),
    "planning-time": ("How long a cycle takes", "Agree the time before you build.",
                      [("README.md", ["How long a cycle takes"])]),
    "ai-and-3d-printing": ("AI and 3D printing", "Ideas for cheap tests.",
                           [("README.md", ["Prototyping with AI"])]),
    "measure": ("What to measure", "Set the pass marks before you build.",
                [("README.md", ["What to measure"])]),
    "trl": ("How far it goes (TRL)", "From an idea to a small prototype in the lab.",
            [("README.md", ["How far it goes"])]),
    "check-ins": ("Check-ins and showcases", "Who to talk to, and when.",
                  ["docs/check-ins-and-showcases.md"]),
    "after-the-prototype": ("After the prototype", "Keep it working, and choose where to take it.",
                            ["docs/after-the-prototype.md"]),
    "budihub": ("Example: BudiHub", "Stopping food waste before it's bought.",
                ["examples/001-budihub.md"]),
    "compare": ("Other frameworks", "How Zero-Drag differs, and which one to use.",
                [("README.md", ["How it differs"]), ("COMPARISON.md", ["Which should I use"])]),
}
MENU = [
    ("Start", ["index", "documents"]),
    ("Plan and build", ["spec-driven-workflow", "planning-time", "ai-and-3d-printing"]),
    ("Test", ["measure", "trl"]),
    ("People and next steps", ["check-ins", "after-the-prototype"]),
    ("Examples", ["budihub"]),
    ("Reference", ["compare"]),
]
FIGURES = {"measure": "dials.html", "trl": "climb.html"}
ORDER = [p for _, group in MENU for p in group]
EMOJI = re.compile("[\U0001F300-\U0001F6FF\U0001F900-\U0001FAFF\u2600-\u26A9\u26AC-\u27BF\u23F0-\u23FF\uFE0F]\\s*")
STATUS = "🔴🔵🟡🟢"  # these carry meaning, so they stay


def clean(text):
    return EMOJI.sub(lambda m: m.group(0) if m.group(0)[0] in STATUS else "", text)


def anchor(heading):
    """The same anchors GitHub gives, so links work in both places."""
    return re.sub(r"[^\w\- ]", "", heading.strip().lower()).replace(" ", "-")


def sections(name):
    """Splits a file at its ## headings: [(heading, text)], with the opening first."""
    parts = re.split(r"^## (.+)\n", (ROOT / name).read_text(encoding="utf-8"), flags=re.M)
    return [("", parts[0])] + list(zip(parts[1::2], parts[2::2]))


def pick(source):
    if isinstance(source, str):
        return source, sections(source)
    name, wanted = source
    found = []
    for start in wanted:
        match = [s for s in sections(name) if clean(s[0]).startswith(start)]
        if len(match) != 1:
            raise SystemExit(f"{name}: expected one heading starting '{start}', found {len(match)}")
        found += match
    return name, found


WHERE = {}  # (file, anchor) -> page, so links between files become links between pages
for page, (_, _, sources) in PAGES.items():
    for source in sources:
        name, found = pick(source)
        for heading, _ in found:
            WHERE.setdefault((name, anchor(heading)), page)


def link(target, name, page):
    if re.match(r"https?:", target):
        return target.replace(SITE, "../") if target.startswith(SITE) else target
    path, _, frag = target.partition("#")
    path = posixpath.normpath(posixpath.join(posixpath.dirname(name), path)) if path else name
    if path == "README.md" and "spec-driven" in frag:  # the README's short version of that guide
        path, frag = "docs/spec-driven-workflow.md", ""
    to = WHERE.get((path, frag))
    if to is None:
        to = next((p for p, v in PAGES.items() if path in v[2]), None)
    if to:
        return ("" if to == page else to + ".html") + ("#" + frag if frag else "") or "#top"
    kind = "tree" if (ROOT / path).is_dir() else "blob"
    return f"{REPO}/{kind}/main/{path}" + ("#" + frag if frag else "")


def body(page):
    title, _, sources = PAGES[page]
    single = sum(len(pick(s)[1]) for s in sources) == 1
    out, contents, edit = [], [], []
    for source in sources:
        name, found = pick(source)
        edit.append(name)
        for heading, text in found:
            if not heading:  # a guide's own title and "back" link are replaced by the page's
                text = re.sub(r"^# .+\n", "", text, flags=re.M)
                text = re.sub(r"^\[← .+\n", "", text, flags=re.M)
            elif not single:
                out.append(f'<h2 id="{anchor(heading)}">{html.escape(clean(heading), quote=False)}</h2>')
                contents.append((anchor(heading), clean(heading)))
            else:
                out.append(f'<span id="{anchor(heading)}"></span>')
            text = re.sub(r"(\]\()([^)\s]+)(\))", lambda m: m[1] + link(m[2], name, page) + m[3], text)
            made = markdown.markdown(clean(text), extensions=["tables", "sane_lists"], tab_length=3)
            out.append(made.replace("<table>", '<div class="table" tabindex="0"><table>').replace("</table>", "</table></div>"))
    if page in FIGURES:
        out.insert(1, (ROOT / "tools" / "figures" / FIGURES[page]).read_text(encoding="utf-8"))
    return "\n".join(out), contents, edit


def href(page):
    return "./" if page == "index" else page + ".html"


def menu(page):
    out = []
    for name, group in MENU:
        items = "".join(
            f'<li><a href="{href(p)}"{" aria-current=page" if p == page else ""}>{PAGES[p][0]}</a></li>' for p in group)
        out.append(f"<p>{name}</p><ul>{items}</ul>")
    out.append('<p>Templates</p><ul><li><a href="../template.html">Cycle notes (fill in online)</a></li>'
               '<li><a href="../prd.html">PRD (fill in online)</a></li></ul>')
    return "".join(out)


def build():
    nav = (ROOT / "tools" / "nav.html").read_text(encoding="utf-8")
    nav = nav.replace("{r}", "../").replace("{g}", "./").replace("{d}", ' aria-current="page"').replace("{t}", "").replace("{h}", "").replace("{w}", "")
    icon = re.search(r'<link rel="icon".+', (ROOT / "docs" / "index.html").read_text(encoding="utf-8"))[0]
    for old in OUT.glob("*.html"):
        old.unlink()
    for n, page in enumerate(ORDER):
        title, about, _ = PAGES[page]
        text, contents, edit = body(page)
        toc = ""
        if len(contents) > 2:
            toc = '<div class="toc"><p>On this page</p><ul>' + "".join(
                f'<li><a href="#{a}">{html.escape(h, quote=False)}</a></li>' for a, h in contents) + "</ul></div>"
        around = ""
        if n:
            around += f'<a class="prev" href="{href(ORDER[n-1])}"><span>Previous</span>{PAGES[ORDER[n-1]][0]}</a>'
        if n + 1 < len(ORDER):
            around += f'<a class="next" href="{href(ORDER[n+1])}"><span>Next</span>{PAGES[ORDER[n+1]][0]}</a>'
        edits = " and ".join(f'<a href="{REPO}/blob/main/{e}">{e}</a>' for e in dict.fromkeys(edit))
        script = '<script src="figures.js"></script>\n' if page in FIGURES else ""
        (OUT / f"{page}.html").write_text(f"""<!DOCTYPE html>
<!-- Made by tools/build_docs.py. Edit the .md files instead, then run it again. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}: Zero-Drag docs</title>
<meta name="description" content="{about}">
<meta name="theme-color" content="#bfe7f6">
{icon}
<link rel="stylesheet" href="../nav.css">
<link rel="stylesheet" href="guide.css">
</head>
<body>
{nav}<div class="page">
<aside><nav aria-label="Docs">{menu(page)}</nav></aside>
<details class="pick"><summary>All docs pages</summary><nav aria-label="Docs pages">{menu(page)}</nav></details>
<main id="top">
<h1>{title}</h1>
<p class="lead">{about}</p>
{toc}
{text}
<div class="around">{around}</div>
<p class="source">This page comes from {edits} on GitHub.</p>
</main>
</div>
{script}</body>
</html>
""", encoding="utf-8")
    print(f"Made {len(ORDER)} pages in docs/guide")


def stamp():
    """Adds a version to each style and script link, so browsers never mix a new page with old ones."""
    for page in [*(ROOT / "docs").glob("*.html"), *OUT.glob("*.html")]:
        def versioned(m):
            file = (page.parent / m[2]).resolve()
            return f'{m[1]}{m[2]}?v={hashlib.sha256(file.read_bytes()).hexdigest()[:8]}"'
        old = page.read_text(encoding="utf-8")
        new = re.sub(r'(<(?:link rel="stylesheet" href|script src)=")([\w./-]+)(?:\?v=\w+)?"', versioned, old)
        if new != old:
            page.write_text(new, encoding="utf-8")


build()
stamp()
