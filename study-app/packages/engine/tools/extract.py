"""One-off extraction of the question engine from acca-f3-trainer.html into ES modules.

Usage: python extract.py <path to acca-f3-trainer.html> <engine dir>

Splits the inline script at its section comments:
  CORE (RNG, helpers, registry, generator) -> src/core.js
  topic blocks                             -> src/content/NN_*.js
  reference (glossary, formulas, NSBU...)  -> src/reference.js
The APP (DOM/UI) part is left out: the mobile app has its own UI.
Each module exports its column-0 declarations and imports the names it uses
from the modules before it.
"""
import re
import sys
from pathlib import Path

html = Path(sys.argv[1]).read_text(encoding="utf-8")
out = Path(sys.argv[2])
lines = html.split("\n")

def find(prefix):
    for i, l in enumerate(lines):
        if l.startswith(prefix):
            return i
    raise SystemExit("marker not found: " + prefix)

markers = [i for i, l in enumerate(lines) if l.startswith("/* =====")]
app = find("/* ===================== APP")
core_start = markers[0]
sections = []  # (name, start, end) in line indexes, end exclusive
bounds = [m for m in markers if m <= app]
for a, b in zip(bounds, bounds[1:]):
    sections.append((a, b))

names_for = {
    0: "core",
    1: "content/01_context_double_entry",
    2: "content/02_sales_tax_cash_inventory",
    3: "content/03_ppe_intangibles_accruals_receivables",
    4: "content/04_provisions_capital_control_bank",
    5: "content/05_errors_tb_incomplete_fs",
    6: "content/06_cashflow_ias10_consolidation_ratios",
    7: "reference",
}

DECL = re.compile(r"^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)")
exported = {}  # name -> module path
modules = []
for idx, (a, b) in enumerate(sections):
    body = "\n".join(l for l in lines[a:b] if l.strip() != ";")
    decls = []
    for l in lines[a:b]:
        m = DECL.match(l)
        if m:
            decls.append(m.group(1))
            # further top-level declarations on the same line: "const A=[];const B={};"
            if not l.startswith("function"):
                for extra in re.findall(r";(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=", l):
                    if extra not in decls:
                        decls.append(extra)
        # const A=..,B=..; on one line at column 0
        if l.startswith("const ") or l.startswith("let "):
            for extra in re.findall(r",\s*([A-Za-z_$][\w$]*)\s*=", l.split(";")[0]):
                if extra not in decls and re.search(r"[{\[(]", l.split(extra)[0]) is None:
                    decls.append(extra)
    name = names_for[idx]
    imports = {}
    for n, mod in exported.items():
        if re.search(r"(?<![\w$.])" + re.escape(n) + r"(?![\w$])", body):
            imports.setdefault(mod, []).append(n)
    rel = "../" if "/" in name else "./"
    head = ["// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.", "'use strict';"]
    for mod, ns in imports.items():
        head.append("import { " + ", ".join(sorted(ns)) + " } from '" + rel + mod + ".js';")
    text = "\n".join(head) + "\n\n" + body + "\n\nexport { " + ", ".join(decls) + " };\n"
    p = out / "src" / (name + ".js")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding="utf-8")
    for d in decls:
        exported[d] = name
    modules.append(name)
    print(name, len(decls), "exports,", sum(len(v) for v in imports.values()), "imports")
