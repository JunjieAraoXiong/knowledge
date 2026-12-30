"""Build the HTML edition from the checked-in LaTeX, using Python 3.10+ and Node.

Install katex@0.16.25 outside the site and set NODE_PATH to its node_modules.
The 23 standalone SVGs and alt.json are in TikZ source order (excluding the cover).
No TeX toolchain, CDN or client-side math renderer is needed to read the output.
"""
import html
import json
import re
import subprocess
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "study-guide"
SOURCE = (OUT / "source/guide.tex").read_text()
ALT = json.loads((OUT / "figures/alt.json").read_text())
MACROS = dict(re.findall(r"^\\newcommand\{(\\\w+)\}\{(.*)\}$", SOURCE, re.M))
MACROS = {k: v for k, v in MACROS.items() if k[1:] in
          "EE PP RR FF GG ind vVar cCov ddx".split()}
escape = html.escape
math_ids = {}
figure_ids = []


def graphic(_):
    n = len(figure_ids) + 1
    figure_ids.append(n)
    assert (OUT / f"figures/fig-{n:02d}.svg").is_file()
    return f"\n\\diagram{{{n}}}\n"


def math(m):
    raw = m.group()
    display = raw.startswith((r"\[", r"\begin"))
    if raw.startswith(r"\begin"):
        tex = raw.replace("{align*}", "{aligned}")
    else:
        cut = 1 if raw[0] == "$" else 2
        tex = raw[cut:-cut].strip()
    # The source's triangular array has one spanning heading. KaTeX does
    # not support multicolumn, so put that heading above the same rows.
    if r"\multicolumn" in tex:
        tex = tex.replace(r"\begin{array}{c|ccccc}", "")
        tex = tex.replace(r"p+q&\multicolumn{5}{c}{\text{Pairs to visit in this group}}",
                          r"\begin{gathered}\text{Pairs to visit in each group }p+q")
        tex = tex.replace(r"\hline",r"\begin{array}{c|ccccc}\hline") + r"\end{gathered}"
    ident = math_ids.setdefault((tex, display), len(math_ids))
    return f"\ue000{ident}\ue001"


def arguments(text, n, pos=0):
    """Read n balanced arguments after the math and figure tokens are protected."""
    values = []
    for _ in range(n):
        assert text[pos] == "{", text[max(0,pos-50):pos+100]
        depth = 1
        start = pos + 1
        while depth:
            pos += 1
            depth += (text[pos] == "{") - (text[pos] == "}")
        values.append(text[start:pos])
        pos += 1
    return values, pos


def label(text):
    text = re.sub(r'''\\(['"\x60])\{?([a-zA-Z])\}?''',
                  lambda m: unicodedata.normalize("NFC", m[2]+{"'":"\u0301",'"':"\u0308",chr(96):"\u0300"}[m[1]]), text)
    return escape(text.replace("---","—").replace("--","–").replace(chr(96)*2,"“")
                  .replace("''","”").replace("~","\u00a0"), quote=False)


def location(key):
    if key.startswith("lesson:"):
        i = int(key[7:])
        return f"{section_for[i]:02d}.html#G{i:02d}"
    if re.fullmatch(r"p[\dM]\.\d+", key):
        return f"proofs-{key[1]}.html#{key}"
    if key.startswith("idx"):
        return f"proofs-{key[-1]}.html"
    return {"proofmap":"index.html#proofs","sources":"index.html#sources","contents":"index.html",
            "answers":"09.html#answers","formula":"09.html#formula","quiz":"09.html#quiz",
            "errata":"09.html#errata"}[key]


def inline(text):
    text = re.sub(r"\\(?:enspace|quad)\b|\\ ", " ", text)
    text = re.sub(r"\\(?:small|large|itshape|par|sffamily|wideleading|footnotesize)\b", "", text)
    text = re.sub(r"\\color\{[^}]+\}", "", text)
    text = text.replace(r"\&", "&").replace(r"\$", "$").replace(r"\%", "%")
    out = []
    pos = 0
    for m in re.finditer(r"\\(textbf|emph|textit|hyperlink|go|hyperref)\b(?:\[([^\]]+)\])?", text):
        if m.start() < pos:
            continue
        out.append(label(text[pos:m.start()]))
        cmd = m[1]
        start = m.end()
        if cmd == "hyperref":
            key = m[2]
            args, pos = arguments(text,1,start)
            out.append(f'<a href="{location(key)}">{inline(args[0])}</a>')
        elif cmd in ("hyperlink","go"):
            (key, caption), pos = arguments(text,2,start)
            if cmd == "go":
                key = "lesson:" + key
            out.append(f'<a href="{location(key)}">{inline(caption)}</a>')
        else:
            args, pos = arguments(text,1,start)
            tag = "strong" if cmd == "textbf" else "em"
            out.append(f"<{tag}>{inline(args[0])}</{tag}>")
    out.append(label(text[pos:]))
    value = "".join(out)
    if "\\" in value:
        raise ValueError(value[:700])
    return value.replace("{","").replace("}","").strip()


def table(src):
    src = re.sub(r"\\(?:toprule|midrule|bottomrule)\b", "", src)
    rows = [r.strip() for r in src.split(r"\\") if r.strip()]
    cells = [r.split("&") for r in rows]
    empty = {i for i in range(len(cells[0])) if all(i < len(r) and not r[i].strip() for r in cells)}
    result = ['<div class="table-scroll" tabindex="0"><table>']
    for n, row in enumerate(cells):
        tag = "td" if n else "th"
        result.append("<tr>" + "".join(f"<{tag}>{inline(c)}</{tag}>" for i,c in enumerate(row) if i not in empty) + "</tr>")
    return "".join(result) + "</table></div>"


def takeaway(text):
    text = inline(text)
    prompt, key, answer = text.partition("<strong>Answer.</strong>")
    if key:
        text = f'{prompt}<details><summary>Show answer</summary><p>{answer.strip()}</p></details>'
    return f'<aside class="check">{text}</aside>'


def prose(src):
    src = re.sub(r"\\(?:renewcommand|setlength)\{\\\w+\}\{[^}]*\}", "", src)
    src = re.sub(r"\\(?:begin|end)\{(?:minipage|center)\}(?:\[c\])?(?:\{[\d.]+\\linewidth\})?", "\n\n", src)
    src = re.sub(r"\\(?:centering|hfill|vfill|begingroup|endgroup|wideleading)\b", "", src)
    src = re.sub(r"\\vspace\{[^}]*\}", "", src)
    blocks = []
    def keep(markup):
        blocks.append(markup)
        return f"\n\n\ue002{len(blocks)-1}\ue003\n\n"
    src = re.sub(r"\\begin\{tabular\}[^\n]*\n(.*?)\\end\{tabular\}", lambda m:keep(table(m[1])), src, flags=re.S)
    def items(m):
        tag = "ol" if m[1]=="enumerate" else "ul"
        return keep(f"<{tag}>"+"".join("<li>"+inline(t)+"</li>" for t in m[2].split(r"\item") if t.strip())+f"</{tag}>")
    src = re.sub(r"\\begin\{(enumerate|itemize)\}(.*?)\\end\{\1\}", items, src, flags=re.S)
    buf = []
    pos = 0
    for m in re.finditer(r"\\(subhead|takeaway|diagram|qhead)\{", src):
        if m.start() < pos:
            continue
        buf.append(src[pos:m.start()])
        args,pos = arguments(src, 2 if m[1]=="qhead" else 1, m.end()-1)
        content = args[0]
        if m[1]=="diagram":
            num = int(content)
            src_url = f"figures/fig-{num:02d}.svg"
            rendered = (f'<figure><a href="{src_url}" target="_blank" rel="noopener" title="Open full-size diagram">'
                        f'<img src="{src_url}" alt="{escape(ALT[num-1])}"></a></figure>')
        elif m[1]=="takeaway":
            rendered = takeaway(content)
        elif m[1]=="qhead":
            link = location("lesson:"+args[1])
            rendered = f'<h3>{inline(content)} <a class="xref" href="{link}">G{int(args[1]):02d}</a></h3>'
        else:
            rendered = f"<h3>{inline(content)}</h3>"
        buf.append(keep(rendered))
    buf.append(src[pos:])
    output = []
    for chunk in re.split(r"\n\s*\n", "".join(buf)):
        chunk = chunk.strip()
        if not chunk:
            continue
        match = re.fullmatch("\ue002([0-9]+)\ue003", chunk)
        if match:
            output.append(blocks[int(match[1])])
        else:
            paragraph = inline(chunk)
            if paragraph:
                output.append(f"<p>{paragraph}</p>")
    return "\n".join(output)



# Treat display formulas and TikZ as indivisible so their rows and ampersands
# cannot be confused with surrounding prose, headings, or HTML tables.
source = SOURCE[SOURCE.index(r"\specialpage{contents}"):]
source = re.sub(r"\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}", graphic, source, flags=re.S)
assert len(figure_ids) == len(ALT) == 23
source = re.sub(r"\\qquad\s*(\\diagram\{17\})\s*\\\]", lambda m:"\\]\n"+m[1], source)
math_pattern = re.compile(r"\\\(.*?\\\)|\\\[.*?\\\]|(?<!\\)\$.*?(?<!\\)\$|\\begin\{align\*\}.*?\\end\{align\*\}", re.S)
source = math_pattern.sub(math, source)
source = re.sub(r"^\\(?:clearpage|fancyfoot|newcommand|flag).*$|\\end\{document\}", "", source, flags=re.M)
pages = re.split(r"(?=^\\(?:unit|lesson|proofpage|specialpage|phantomsection\\label\{check))", source, flags=re.M)
sections, titles, section_for, prefaces, misc = {}, {}, {}, {}, {}
number = 0
for page in pages:
    if not page.strip():
        continue
    head, text = page.strip().split("\n",1)
    text = text.strip()
    cmd = head.split("{",1)[0]
    if cmd == r"\unit":
        (n, title), _ = arguments(head,2,len(cmd))
        unit = f"{int(n):02d}"
        sections[unit] = []
        titles[unit] = label(title)
        prefaces[unit] = text
    elif cmd == r"\lesson":
        number += 1
        section_for[number] = int(unit)
        (title, credit), _ = arguments(head,2,len(cmd))
        proof = re.search(r"\\hyperlink\{(p[^}]+)\}",head)[1]
        sections[unit].append((f"G{number:02d}",title,text,credit,proof))
    elif cmd.startswith(r"\phantomsection"):
        key = re.search(r"\\label\{(check\d)\}",head)[1]
        heading, text = text.split("\n",1)
        (title,),_ = arguments(heading,1,len(r"\bigtitle"))
        sections[unit].append((key,title,text,"",""))
    elif cmd == r"\specialpage":
        (key,category,title),_ = arguments(head,3,len(cmd))
        if key.startswith("idx"):
            unit = "proofs-"+key[-1]
            sections[unit] = []
            titles[unit] = label(title)
            prefaces[unit] = text
        elif key in ("contents","sources","proofmap"):
            misc[key] = text
        else:
            unit = "09"
            titles[unit] = "Formula sheets and mixed review"
            sections.setdefault(unit,[]).append((key,title,text,category,""))
    elif cmd == r"\proofpage":
        (index,title,backlinks),_ = arguments(head,3,len(cmd))
        sections[unit].append(("p"+index,title,text,backlinks,""))
    else:
        raise ValueError(head)
assert number == 145 and sum(map(len,sections.values())) == 309

def render_math():
    payload = json.dumps(dict(expressions=list(math_ids),macros=MACROS))
    process = subprocess.run(["node", str(ROOT / "tools/render_math.cjs")],
                             input=payload, text=True, stdout=subprocess.PIPE, check=True)
    return json.loads(process.stdout)


def content(entry):
    key, title, raw, meta, proof = entry
    result = prose(raw)
    if key.startswith("check"):
        first = result.index("</ol>") + len("</ol>")
        result = result[:first] + '<details class="solutions"><summary>Worked solutions</summary>' + result[first:] + '</details>'
    if proof:
        result += f'<p class="related"><a href="{location(proof)}">Related proof {proof.upper()} →</a></p>'
    return result



def nav():
    original = (ROOT / "lectures/index.html").read_text()
    bar = original[original.index('<a class="skip-main"'):original.index('<main class="ix rail"')]
    bar = bar.replace(' aria-current="page"', '').replace('data-page="guide"', 'data-page="guide" aria-current="page"')
    bar = re.sub(r'href="(?!\.\.|#)', 'href="../lectures/', bar)
    return bar.replace('href="#models"', 'href="../index.html#models"').replace('../study-guide/index.html','index.html')


def frame(title, body, toolbar=""):
    home = (ROOT / "index.html").read_text()
    fonts = home[home.index("<style>"):home.index("</style>")+8].replace("url(assets/", "url(../assets/")
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Knowledge</title>
{fonts}
<link rel="stylesheet" href="../assets/katex/katex.min.css">
<link rel="stylesheet" href="../assets/course.css">
<link rel="stylesheet" href="../assets/guide.css">
<script defer src="../assets/subjects.js"></script>
<script defer src="../assets/course.js"></script>
<script defer src="../assets/guide.js"></script>
</head>
<body class="course-guide" data-site="guide">
{nav()}{toolbar}
<main class="rail" id="main-content">
{body}
</main>
<footer class="rail"><a href="../index.html#subjects">Subjects</a><a href="index.html">Study guide</a><a href="index.html#proofs">Proof companion</a></footer>
</body></html>
"""


def row(code, title, url, note=""):
    detail = f'<span class="description">{note}</span>' if note else ''
    return (f'<li><a href="{escape(url)}"><span class="code">{code}</span>'
            f'<span>{title}{detail}</span></a></li>')


def listing(rows):
    return '<ol class="guide-list">\n'+'\n'.join(rows)+'\n</ol>'


def entry_code(key, n):
    if key.startswith("check"):
        return "✓"
    return key.upper() if key.startswith(("G", "p")) else f"{n+1:02d}"


def download(unit):
    if unit.startswith("proofs-"):
        return "Math-199-Proof-Companion.pdf"
    file, = (OUT / "sections").glob(f"{unit}-*.pdf")
    return file.relative_to(OUT).as_posix()


def section_page(unit, entries):
    proof = unit.startswith("proofs-")
    section = unit[-1]
    title = titles[unit]
    prefix = "Section "+unit
    if proof:
        prefix = "Proof companion · " + ("Measure supplement" if section=="M" else "Section 0"+section)
    parent = "Proof companion" if proof else "Study guide"
    back = "index.html#proofs" if proof else "index.html"
    topic = {
        "00": ("Real Analysis","real"),"01": ("Measure Theory","measure"),
        "02": ("Linear Algebra","linear"),"03": ("Harmonic Analysis","harmonic"),
        "04": ("Probability Theory","probability")
    }.get(unit)
    if proof:
        back_link = f'<a href="{back}">← {parent}</a>'
        side_link = f'<a href="0{section if section!="M" else 1}.html">Lessons</a>'
    elif topic:
        back_link = f'<a href="../index.html#subject-{topic[1]}">← {topic[0]}</a>'
        side_link = f'<a href="{back}">{parent}</a>'
    else:
        back_link = f'<a href="{back}">← {parent}</a>'
        side_link = f'<a href="proofs-{section}.html">Proofs</a>' if section!="9" else '<a href="index.html#proofs">Proofs</a>'
    bar = (f'<nav class="guide-bar" aria-label="Guide navigation"><div class="rail">{back_link}'
           f'<a href="#contents">Contents</a>{side_link}</div></nav>')
    front = prefaces.get(unit, "")
    preamble = front.split(r"\subhead")[0]
    caption = notes = sources = ""
    if proof:
        notes = prose(preamble)
    elif front:
        question, intro = preamble.split(r"\bigtitle")[1].strip().split("\n",1)[1].split("\n",1)
        question = question.split(r"\par")[0]
        caption = f'<p>{inline(question)}</p>'
        notes = prose(intro)
        readings = []
        for line in front.splitlines():
            if line.startswith(r"\mathreading"):
                (code,url,name,description),_ = arguments(line,4,12)
                readings.append(row(code, inline(name)+" ↗",url,inline(description)))
        sources = '<h2>Further reading</h2>'+listing(readings)
    warm = re.search(r"^\\takeaway.*$",front,re.M)
    if warm:
        notes += prose(warm[0])
    unit_header = (f'<header class="guide-title" id="contents"><span class="eyebrow">{prefix}</span>'
                   f'<h1>{title}</h1>{caption}</header>')
    if notes:
        unit_header += f'<details class="intro"><summary>{"How to use these proofs" if proof else "Before you start"}</summary>{notes}</details>'
    rows = []
    for n,(key,name,*_) in enumerate(entries):
        header = ("Checkpoint · " if key.startswith("check") else "") + label(name)
        rows.append(row(entry_code(key,n),header,"#"+key))
    unit_header += listing(rows)
    if not proof and unit!="09":
        unit_header += f'<p class="related"><a href="proofs-{section}.html">Proofs for this section →</a></p>'
    if unit=="01":
        unit_header += '<p class="related"><a href="proofs-M.html">Densities and differentiation →</a></p>'
    material = [unit_header]
    for n,entry in enumerate(entries):
        key,name,_,meta,related = entry
        code = entry_code(key,n)
        eyebrow = "Proof "+code if proof else "Lesson "+code if related else "Checkpoint" if key.startswith("check") else inline(meta)
        subtitle = f'<p class="meta">{inline(meta)}</p>' if related or proof else ""
        prev = entries[n-1] if n else None
        following = entries[n+1] if n+1 < len(entries) else None
        prev_link = (f'<a href="#{prev[0]}"><small>← Previous</small>{label(prev[1])}</a>' if prev
                     else '<a href="#contents"><small>↑ Contents</small>'+title+'</a>')
        if following:
            next_link = f'<a href="#{following[0]}"><small>Next →</small>{label(following[1])}</a>'
        elif not proof and unit!="09":
            nxt = f"{int(unit)+1:02d}"
            next_link = f'<a href="{nxt}.html"><small>Next section →</small>{titles[nxt]}</a>'
        else:
            next_link = f'<a href="{back}"><small>Back to</small>{parent}</a>'
        material.append(f"""<article class="guide-entry" id="{key}">
<header class="guide-title"><span class="eyebrow">{eyebrow}</span><h2>{label(name)}</h2>{subtitle}</header>
{content(entry)}
<nav class="guide-next" aria-label="Continue reading">{prev_link}{next_link}</nav></article>""")
    material.append(f'<section id="resources">{sources}<p class="download"><a href="{download(unit)}" download>Download {"proof companion" if proof else "section"} PDF</a></p></section>')
    return frame(prefix+" · "+title,"\n".join(material),bar)


def proof_practice():
    body = (OUT / "source/proof-practice.html.in").read_text()
    bar = ('<nav class="guide-bar" aria-label="Guide navigation"><div class="rail">'
           '<a href="../index.html#subject-real">← Real Analysis</a>'
           '<a href="#contents">Contents</a><a href="index.html">Study guide</a></div></nav>')
    return frame("From induction to limits", math_pattern.sub(math, body), bar)


# The first proof path is independent of the numbered proof companion in guide.tex.
# Each row records the corresponding Berkeley topics and an optional HTML reading.
PROOF_GROUPS = {
    1: "Reading and writing proofs",
    5: "Sets, induction and algorithms",
    9: "Counting and graphs",
    13: "Putting the methods together",
}
PROOF_TOPICS = [
    ("1", "1–2", "sec_logic-statements", "Mathematical statements", "logic implication converse quantifiers counterexample"),
    ("2", "1", "sec_logic-proofs", "Proofs", "even odd parity divisibility witness"),
    ("2", "2–3", "sec_logic-implications", "Implications", "indirect proof contrapositive"),
    ("2", "2–3", "sec_logic-proofs", "Proofs", "if and only if equivalence existence uniqueness"),
    ("3", "12", "sec_structures-functions", "Functions", "maps injection surjection image intersection subsets"),
    ("6", "4", "sec_seq-induction", "Proof by induction", "base case hypothesis subsets"),
    ("6", "4", "sec_seq-strong-induction", "Strong induction", "well ordering minimal counterexample postage"),
    ("6", "4", "sec_seq-induction", "Proof by induction", "algorithm correctness division remainder"),
    ("4", "5", "sec_addtops-numbth", "Introduction to number theory", "modular arithmetic cancellation"),
    ("7", "15", "sec_counting-combine-outcomes", "Combining outcomes", "counting binary strings"),
    ("12", "10", "sec_gt-intro", "Graph theory", "graph vertices edges handshaking"),
    ("12–13", "10", "sec_trees", "Trees", "graph connectivity leaf longest path"),
    ("3", "12", "sec_structures-functions", "Functions", "countability uncountable infinite diagonal argument"),
    ("8", "16–17", "sec-counting-probability", "Applications to probability", "symmetry conditional probability sample space"),
    ("6, 12", "4, 10", "sec_gt-intro", "Graph theory", "tournament induction graph case study"),
]
MATH55_URL = "https://math.berkeley.edu/courses/overview/lowerdivcourses/math55"
CS70_URL = "https://www.eecs70.org/"


def proof_pages():
    entries, groups, pages = [], [], {}
    folder = OUT / "source/proof"
    assert len(list(folder.glob("*.html.in"))) == len(PROOF_TOPICS)
    for i, (_, _, _, _, keywords) in enumerate(PROOF_TOPICS, 1):
        if i in PROOF_GROUPS:
            groups.append(dict(title=PROOF_GROUPS[i], rows=[]))
        source = (folder / f"{i:02d}.html.in").read_text()
        heading, body = source.strip().split("\n", 1)
        title = re.fullmatch(r"<h2>([^<]+)</h2>", heading)[1]
        assert body.count('<aside class="check">') == 2
        entry = dict(id=f"D{i:02d}", title=title, url=f"study-guide/proof-{i:02d}.html", covers=keywords)
        groups[-1]["rows"].append(entry)
        entries.append((entry, body))

    # Build the directory and the search data from the same titles and order.
    directory = []
    for group in groups:
        links = [row(item["id"][1:], item["title"], Path(item["url"]).name) for item in group["rows"]]
        directory.append(f'<section><h2>{group["title"]}</h2>{listing(links)}</section>')
    intro = """<header class="guide-title"><h1>Proof</h1>
<p class="meta">Math 55 · CS 70</p>
<p>How do you turn a good guess into an argument that covers every case?</p></header>
<p>Start with <a href="proof-01.html">reading a claim</a>. You’ll need basic arithmetic and algebra. Try each problem on paper before opening its solution.</p>"""
    closing = """<section id="next"><h2>After Proof</h2>
<p>Take the argument about induction into <a href="proof-practice.html">your first limit proof</a>, or use counting to derive <a href="04.html#G66">conditional probability and Bayes’ rule</a>.</p>
<p>Return to <a href="../index.html#course-math55">Math 55</a> or <a href="../index.html#course-cs70">CS 70</a> for topics specific to each course.</p></section>"""
    bar = ('<nav class="guide-bar" aria-label="Proof navigation"><div class="rail">'
           '<a href="../index.html#subjects">← Subjects</a><a href="#lessons">Lessons</a>'
           '<a href="#next">After Proof</a></div></nav>')
    pages["proof"] = frame("Proof", intro + '<div id="lessons">' + "\n".join(directory) + "</div>" + closing, bar)

    for i, (entry, raw) in enumerate(entries, 1):
        title = entry["title"]
        week, note, slug, reading, _ = PROOF_TOPICS[i-1]
        previous = entries[i-2][0] if i > 1 else None
        following = entries[i][0] if i < len(entries) else None
        prev_link = (f'<a href="proof-{i-1:02d}.html"><small>← Previous</small>{previous["title"]}</a>'
                     if previous else '<a href="proof.html"><small>← Contents</small>Proof</a>')
        next_link = (f'<a href="proof-{i+1:02d}.html"><small>Next →</small>{following["title"]}</a>'
                     if following else '<a href="proof.html#next"><small>Continue →</small>After Proof</a>')
        body, tasks = math_pattern.sub(math, raw).split('<aside class="check">', 1)
        bar = ('<nav class="guide-bar" aria-label="Proof navigation"><div class="rail">'
               '<a href="proof.html">← Proof</a><a href="#practice">Practice</a>'
               '<a href="#references">References</a></div></nav>')
        article = f"""<article id="{entry['id']}">
<header class="guide-title"><span class="eyebrow">Proof · Lesson {i:02d}</span><h1>{title}</h1></header>
{body}
<section id="practice"><h2>Practice</h2><aside class="check">{tasks}</section>
<section id="references" class="proof-references"><h2>References</h2>
<p>Oscar Levin, <a href="https://discrete.openmathbooks.org/dmoi4/{slug}.html">{reading}</a>, <i>Discrete Mathematics</i>, 4th edition.</p>
<p><a href="{MATH55_URL}">Math 55</a> · {"Week" if week.isdigit() else "Weeks"} {week}
<span aria-hidden="true"> / </span> <a href="{CS70_URL}">CS 70</a> · {"Note" if note.isdigit() else "Notes"} {note}</p></section>
<nav class="guide-next" aria-label="Continue reading">{prev_link}{next_link}</nav></article>"""
        pages[f"proof-{i:02d}"] = frame(f"{title} · Proof", article, bar)
    return pages, groups



def guide_index(proof_groups):
    rows,proofs,search = [],[],[]
    for unit, entries in sections.items():
        is_proof = unit.startswith("proofs-")
        marker = unit[-1] if is_proof else unit
        group = proofs if is_proof else rows
        link = unit+".html"
        if is_proof:
            note = f"P{marker}.1–P{marker}.{len(entries)}"
        elif unit == "09":
            note = "Formulas, eight problems and worked solutions"
        else:
            note = f"{entries[0][0]}–{entries[-2][0]}"
        group.append(row(marker,titles[unit],link, note))
        for n,(key,name,raw,_,_) in enumerate(entries):
            code = entry_code(key,n)
            if key.startswith("check"):
                code = "C"+unit
            if unit=="09":
                code = "R"+code
            search.append(row(code,label(name),link+"#"+key,titles[unit]))
    search.append(row("B01", "From induction to limits", "proof-practice.html", "Math 55 and CS 70 to Math 104"))
    search.append(row("D", "Proof", "proof.html", "Math 55 and CS 70"))
    for group in proof_groups:
        for lesson in group["rows"]:
            search.append(row(lesson["id"], lesson["title"], Path(lesson["url"]).name, "Proof · " + group["title"]))
    quick = (misc["contents"].split(r"\vfill")[-1].replace(" on the next page","")
             .replace(r"\subhead{Three ways through the guide}",""))
    proof_intro = misc["proofmap"].split(r"\vfill")[-1]
    return frame("Study guide",f"""<header class="guide-title"><h1>Study guide</h1>
<p>Start with <a href="00.html#G01">G01</a> or search by topic, lesson number, or proof number. Lessons marked G follow the guide’s own order.</p></header>
<div class="guide-find" hidden><input type="search" id="guide-search" aria-label="Search lessons and proofs" placeholder="Search lessons and proofs" autocomplete="off" spellcheck="false"></div>
<div id="guide-results" hidden><p role="status"></p>{listing(search)}</div>
<div id="guide-catalog">
<nav class="shortcuts" aria-label="Guide sections"><a href="#lessons">Lessons</a><a href="#proofs">Proofs</a><a href="#sources">Worksheets</a><a href="#downloads">PDFs</a></nav>
<section id="lessons"><h2>Lessons</h2>{listing(rows)}
<p class="related"><a href="proof.html">Proof · Math 55 and CS 70</a></p>
<p class="related"><a href="proof-practice.html">From induction to limits · Math 104</a></p>
<details><summary>Three ways through the guide</summary>{prose(quick)}</details></section>
<section id="proofs"><h2>Proof companion</h2>{listing(proofs)}
<details><summary>Choosing a proof</summary>{prose(proof_intro)}</details></section>
<section id="sources"><h2>Worksheet lookup and sources</h2>{prose(misc['sources'])}</section>
<section id="downloads"><h2>Optional downloads</h2>
<p><a href="Math-199-Study-Guide.pdf" download>Complete guide (PDF)</a> · <a href="Math-199-Proof-Companion.pdf" download>Proof companion (PDF)</a></p>
<details><summary>Individual sections</summary>
{''.join(f'<p><a download href="{download(u)}">{titles[u]} (PDF)</a></p>' for u in sections if u.isdigit())}
</details></section></div>""")


if __name__ == "__main__":
    print(f"Converting {len(math_ids)} distinct expressions from {len(sections)} sections.")
    pages = {name:section_page(name,entries) for name, entries in sections.items()}
    proof_lessons, proof_groups = proof_pages()
    pages.update(proof_lessons)
    pages["index"] = guide_index(proof_groups)
    pages["proof-practice"] = proof_practice()
    rendered = render_math()
    for key,markup in pages.items():
        result = re.sub("\ue000([0-9]+)\ue001", lambda m:rendered[int(m[1])], markup)
        assert not re.search("[\ue000-\ue003]",result)
        (OUT / f"{key}.html").write_text("\n".join(line.rstrip() for line in result.split("\n")).rstrip()+"\n")
    (ROOT / "assets/proof.js").write_text(
        "// Generated by tools/build_guide.py from the Proof lessons.\nwindow.proofGroups = "
        + json.dumps(proof_groups, ensure_ascii=False, indent=2) + ";\n")
    print(f"Built {len(pages)} pages. {number} guide lessons, {len(PROOF_TOPICS)} Proof lessons, {len(figure_ids)} diagrams.")
