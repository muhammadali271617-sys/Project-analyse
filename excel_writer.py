"""
Запись результатов сверки в КОПИЮ Excel-файла.

Исходный файл не меняется. В копии меняются только:
  * лист проверки — добавляются колонки AV…BM в проверенных строках и заголовки в строке 2;
  * styles.xml — добавляются несколько стилей (цвета статусов, проценты, числа).
Всё остальное (формулы, условное форматирование, фильтры, другие листы, картинки)
копируется байт в байт — книгу не пересохраняет никакая библиотека.
"""

import re
import zipfile
from xml.sax.saxutils import escape

FIRST_COL = 48  # AV

HEADERS = [
    ("AV", "Сверка: статус", 18),
    ("AW", "Сверка: описание", 90),
    ("AX", "Проблема (коротко)", 26),
    ("AY", "Название в фактуре", 45),
    ("AZ", "Название совпадает", 12),
    ("BA", "Похожесть названия", 11),
    ("BB", "Приходов кода (все)", 11),
    ("BC", "Мин. цена кода", 15),
    ("BD", "Макс. цена кода", 15),
    ("BE", "Средняя цена кода", 15),
    ("BF", "Медиана цены кода", 15),
    ("BG", "Цена строки от медианы", 12),
    ("BH", "Фактура (файл, позиция)", 22),
    ("BI", "Ед. изм. в фактуре", 14),
    ("BJ", "Кол-во в фактуре", 13),
    ("BK", "Цена в фактуре (без НДС)", 15),
    ("BL", "Сумма в фактуре (без НДС)", 17),
    ("BM", "Проверка (H=BJ, I=BK, J=BL)", 13),
]
LAST_COL = FIRST_COL + len(HEADERS) - 1  # BJ = 62

SIM_TRUE = 0.5  # с какой похожести названия считаем «ИСТИНА»


def col_idx(letters):
    n = 0
    for ch in letters:
        n = n * 26 + ord(ch) - 64
    return n


def col_letters(n):
    s = ""
    while n:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s


def xml_text(s):
    s = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", str(s))
    return escape(s)


# ------------------------------------------------------------------ styles.xml
def add_styles(styles):
    """Добавляет шрифт, заливки и форматы ячеек. Возвращает (новый xml, словарь стилей)."""
    def count(tag):
        return int(re.search(rf"<{tag}\b[^>]*\bcount=\"(\d+)\"", styles).group(1))

    def append(xml, tag, items):
        n = count(tag)
        xml = re.sub(rf"(<{tag}\b[^>]*\bcount=\")(\d+)(\")", lambda m: f"{m.group(1)}{n + len(items)}{m.group(3)}",
                     xml, count=1)
        xml = xml.replace(f"</{tag}>", "".join(items) + f"</{tag}>", 1)
        return xml, n

    bold = ('<font><b/><sz val="11"/><color theme="1"/><name val="Calibri"/><family val="2"/>'
            '<charset val="204"/><scheme val="minor"/></font>')
    styles, f_bold = append(styles, "fonts", [bold])

    colors = {"ok": "FFC6EFCE", "bad": "FFFFC7CE", "warn": "FFFFEB9C", "none": "FFE7E6E6", "head": "FFE4DFEC",
              "known": "FFDDEBF7"}
    fills = [f'<fill><patternFill patternType="solid"><fgColor rgb="{c}"/><bgColor indexed="64"/>'
             f'</patternFill></fill>' for c in colors.values()]
    styles, f0 = append(styles, "fills", fills)
    fill_id = {k: f0 + i for i, k in enumerate(colors)}

    xfs = {
        "ok":   f'<xf numFmtId="0" fontId="{f_bold}" fillId="{fill_id["ok"]}" borderId="0" xfId="0" applyFont="1" applyFill="1"/>',
        "bad":  f'<xf numFmtId="0" fontId="{f_bold}" fillId="{fill_id["bad"]}" borderId="0" xfId="0" applyFont="1" applyFill="1"/>',
        "warn": f'<xf numFmtId="0" fontId="{f_bold}" fillId="{fill_id["warn"]}" borderId="0" xfId="0" applyFont="1" applyFill="1"/>',
        "none": f'<xf numFmtId="0" fontId="{f_bold}" fillId="{fill_id["none"]}" borderId="0" xfId="0" applyFont="1" applyFill="1"/>',
        "known": f'<xf numFmtId="0" fontId="{f_bold}" fillId="{fill_id["known"]}" borderId="0" xfId="0" applyFont="1" applyFill="1"/>',
        "text": '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>',
        "pct":  '<xf numFmtId="9" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>',
        "num":  '<xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>',
        "int":  '<xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>',
        "head": (f'<xf numFmtId="0" fontId="{f_bold}" fillId="{fill_id["head"]}" borderId="0" xfId="0" '
                 f'applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" '
                 f'vertical="center" wrapText="1"/></xf>'),
    }
    styles, x0 = append(styles, "cellXfs", list(xfs.values()))
    return styles, {k: x0 + i for i, k in enumerate(xfs)}


# ------------------------------------------------------------------ ячейки
def c_str(ref, s, st):
    return f'<c r="{ref}" s="{st}" t="inlineStr"><is><t xml:space="preserve">{xml_text(s)}</t></is></c>'


def c_num(ref, v, st):
    return f'<c r="{ref}" s="{st}"><v>{repr(float(v))}</v></c>'


def c_bool(ref, v, st):
    return f'<c r="{ref}" s="{st}" t="b"><v>{1 if v else 0}</v></c>'


CELL_RX = re.compile(r'<c\b[^>]*?\br="([A-Z]+)\d+"[^>]*?(?:/>|>.*?</c>)', re.S)
ROW_RX = re.compile(r'<row\b[^>]*?\br="(\d+)"[^>]*?(?:/>|>.*?</row>)', re.S)


def patch_row(row_xml, new_cells):
    """new_cells: {номер колонки: xml}. Все старые ячейки в колонках AV…BM этой строки
    удаляются (в т.ч. чужие формулы), затем записываются новые."""
    m = re.match(r"<row\b([^>]*?)(/?)>", row_xml)
    attrs = re.sub(r'\s+spans="[^"]*"', "", m.group(1))
    inner = "" if m.group(2) else row_xml[m.end():-len("</row>")]
    cells = [(col_idx(cm.group(1)), cm.group(0)) for cm in CELL_RX.finditer(inner)]
    cells = [c for c in cells if not (FIRST_COL <= c[0] <= LAST_COL) and c[0] not in new_cells] + list(new_cells.items())
    cells.sort(key=lambda c: c[0])
    return f"<row{attrs}>" + "".join(x for _, x in cells) + "</row>"


def patch_cols(sheet):
    """Ширины новых колонок. Существующий <col>, перекрывающий AV…BJ, разрезается."""
    m = re.search(r"<cols>(.*?)</cols>", sheet, re.S)
    widths = {col_idx(c): w for c, _, w in HEADERS}
    new_col = lambda a, b, w=None, attrs="": (
        f'<col min="{a}" max="{b}"' + (f' width="{w}" customWidth="1"' if w else "") + attrs + "/>")
    if not m:
        cols = "".join(new_col(i, i, w) for i, w in widths.items())
        return sheet.replace("<sheetData", f"<cols>{cols}</cols><sheetData", 1)
    out = []
    for cm in re.finditer(r"<col\b[^>]*/>", m.group(1)):
        el = cm.group(0)
        a = int(re.search(r'\bmin="(\d+)"', el).group(1))
        b = int(re.search(r'\bmax="(\d+)"', el).group(1))
        if b < FIRST_COL or a > LAST_COL:
            out.append(el)
            continue
        rest = re.sub(r'\s+(min|max|width|customWidth|bestFit)="[^"]*"', "", el[4:-2])
        if a < FIRST_COL:
            out.append(el.replace(f'max="{b}"', f'max="{FIRST_COL - 1}"'))
        if b > LAST_COL:
            out.append(re.sub(r'\bmin="\d+"', f'min="{LAST_COL + 1}"', el))
    for i, w in widths.items():
        out.append(new_col(i, i, w))
    out.sort(key=lambda e: int(re.search(r'\bmin="(\d+)"', e).group(1)))
    return sheet[:m.start(1)] + "".join(out) + sheet[m.end(1):]


# ------------------------------------------------------------------ строка результата
STATUS_STYLE = {"OK": "ok", "ОШИБКА": "bad", "ПЕРЕПУТАНЫ СТРОКИ": "bad", "ПОЗИЦИЯ НЕ НАЙДЕНА": "bad",
                "ПРОВЕРИТЬ": "warn", "НЕТ ФАКТУРЫ": "none", "РАНЕЕ ПРОВЕРЕНО": "known"}
STATUS_TEXT = {"НЕТ ФАКТУРЫ": "Нет фактуры", "РАНЕЕ ПРОВЕРЕНО": "Ранее проверено"}


def xl_round(x, nd=2):
    """Округление как ОКРУГЛ в Excel (0,5 — от нуля)."""
    from decimal import Decimal, ROUND_HALF_UP
    return Decimal(repr(float(x))).quantize(Decimal(1).scaleb(-nd), rounding=ROUND_HALF_UP)


def c_check(rn, x, it, st):
    """Формула =И(ОКРУГЛ(H;2)=ОКРУГЛ(BJ;2);ОКРУГЛ(I;2)=ОКРУГЛ(BK;2);ОКРУГЛ(J;2)=ОКРУГЛ(BL;2))
    с уже посчитанным значением, чтобы ИСТИНА/ЛОЖЬ было видно сразу."""
    f = (f"AND(ROUND(H{rn},2)=ROUND(BJ{rn},2),ROUND(I{rn},2)=ROUND(BK{rn},2),"
         f"ROUND(J{rn},2)=ROUND(BL{rn},2))")
    pairs = [(x.get("H"), it.get("qty")), (x.get("I"), it.get("price")), (x.get("J"), it.get("sum"))]
    val = all(xl_round(a or 0) == xl_round(b or 0) for a, b in pairs)
    return f'<c r="BM{rn}" s="{st}" t="b"><f>{f}</f><v>{1 if val else 0}</v></c>'


def row_cells(rn, r, stats, S):
    m, x = r["match"], r["row"]
    cells = {}
    put = lambda col, xml_fn, v, st: cells.__setitem__(col_idx(col), xml_fn(f"{col}{rn}", v, S[st]))

    status = r["status"]
    style = STATUS_STYLE.get(status, "warn")
    if status == "OK" and r["warn"]:
        style = "warn"
    put("AV", c_str, STATUS_TEXT.get(status, status), style)

    notes = list(m["notes"]) if m else []
    if r.get("note"):
        notes.append(r["note"])
    notes += [f"⚠ {w}" for w in r["warn"]]
    notes += r.get("info", [])
    if notes:
        put("AW", c_str, " | ".join(notes), "text")
    if r.get("short"):
        put("AX", c_str, r["short"], "text")

    it = m["item"] if m else None
    if it:
        put("AY", c_str, it["name"], "text")
        put("AZ", c_bool, m["sim"] >= SIM_TRUE, "text")
        put("BA", c_num, m["sim"], "pct")
        put("BH", c_str, f"{r['inv']['file']}, поз. {it['no']}", "text")
        if it.get("unit"):
            put("BI", c_str, it["unit"], "text")
        if it["qty"] is not None:
            put("BJ", c_num, it["qty"], "num")
        if it["price"] is not None:
            put("BK", c_num, it["price"], "num")
        if it["sum"] is not None:
            put("BL", c_num, it["sum"], "num")
        cells[col_idx("BM")] = c_check(rn, x, it, S["text"])

    if stats:
        put("BB", c_num, stats["n"], "int")
        put("BC", c_num, stats["min"], "num")
        put("BD", c_num, stats["max"], "num")
        put("BE", c_num, stats["avg"], "num")
        put("BF", c_num, stats["med"], "num")
        if x.get("AL") and stats["med"]:
            put("BG", c_num, x["AL"] / stats["med"] - 1, "pct")
    return cells


# ------------------------------------------------------------------ главное
def sheet_path(z, sheet_name):
    wb = z.read("xl/workbook.xml").decode("utf-8")
    rid = None
    for m in re.finditer(r"<sheet\b[^>]*/>", wb):
        name = re.search(r'\bname="([^"]*)"', m.group(0)).group(1)
        name = name.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", '"')
        if name == sheet_name:
            rid = re.search(r'\br:id="([^"]+)"', m.group(0)).group(1)
    rels = z.read("xl/_rels/workbook.xml.rels").decode("utf-8")
    for m in re.finditer(r"<Relationship\b[^>]*/>", rels):
        if f'Id="{rid}"' in m.group(0):
            target = re.search(r'\bTarget="([^"]+)"', m.group(0)).group(1)
            return target.lstrip("/") if target.startswith("/xl/") else "xl/" + target
    raise ValueError(f"Лист «{sheet_name}» не найден внутри файла")


F_RX = re.compile(r"<f\b([^>]*?)(?:/>|>([^<]*)</f>)")


def unshare_formulas(sheet, cleared_rows, cleared_cols=()):
    """«Общая» (протянутая) формула хранится полностью только в первой ячейке, остальные
    ячейки ссылаются на неё по номеру si. Если первая ячейка попадает в очищаемую область
    (AV…BM проверенных строк или колонки cleared_cols в любой строке), ссылки повисают,
    и Excel пишет «ошибка в части содержимого».
    Поэтому такие ссылки заменяются обычными формулами, пересчитанными для своей ячейки."""
    from xml.sax.saxutils import unescape
    from openpyxl.formula.translate import Translator

    masters, broken = {}, set()
    for cm in CELL_RX.finditer(sheet):
        fm = F_RX.search(cm.group(0))
        if not fm or 't="shared"' not in fm.group(1) or "ref=" not in fm.group(1):
            continue
        si = re.search(r'\bsi="(\d+)"', fm.group(1)).group(1)
        ref = re.match(r'<c\b[^>]*?\br="([A-Z]+)(\d+)"', cm.group(0))
        col, row = col_idx(ref.group(1)), int(ref.group(2))
        masters[si] = (f"{ref.group(1)}{row}", unescape(fm.group(2) or "", {"&quot;": '"', "&apos;": "'"}))
        if (FIRST_COL <= col <= LAST_COL and row in cleared_rows) or col in cleared_cols:
            broken.add(si)
    if not broken:
        return sheet, 0

    count = 0

    def fix_cell(cm):
        nonlocal count
        cell = cm.group(0)
        fm = F_RX.search(cell)
        if not fm or 't="shared"' not in fm.group(1):
            return cell
        si = re.search(r'\bsi="(\d+)"', fm.group(1)).group(1)
        if si not in broken:
            return cell
        origin, formula = masters[si]
        ref = re.match(r'<c\b[^>]*?\br="([A-Z]+\d+)"', cell).group(1)
        text = Translator("=" + formula, origin=origin).translate_formula(ref)[1:]
        count += 1
        return cell[:fm.start()] + f"<f>{xml_text(text)}</f>" + cell[fm.end():]

    return CELL_RX.sub(fix_cell, sheet), count


# Старая формула проверки из исходного Excel. Она была написана, когда кол-во / цена / сумма
# из фактуры стояли в BH / BI / BJ; после добавления колонок «Проблема (коротко)» и
# «Ед. изм. в фактуре» они переехали в BJ / BK / BL, а формула осталась в BK («Цена в фактуре»)
# и всегда даёт ЛОЖЬ. Правильная проверка теперь — в BM.
LEGACY_BK_RX = re.compile(
    r"AND\(ROUND\(\$?H\$?(\d+),2\)=ROUND\(\$?BH\$?\1,2\),ROUND\(\$?I\$?\1,2\)=ROUND\(\$?BI\$?\1,2\),"
    r"ROUND\(\$?J\$?\1,2\)=ROUND\(\$?BJ\$?\1,2\)\)")
BK = col_idx("BK")


def is_legacy_bk(cell_xml, rn):
    """Ячейка BK со старой формулой H=BH, I=BI, J=BJ именно для своей строки."""
    fm = F_RX.search(cell_xml)
    if not fm or not fm.group(2):
        return False
    m = LEGACY_BK_RX.fullmatch(fm.group(2).replace(" ", ""))
    return bool(m) and int(m.group(1)) == rn


def drop_legacy_bk(row_xml, rn):
    """Убирает из строки ячейку BK со старой формулой. Любое другое содержимое BK не трогается."""
    def repl(cm):
        if col_idx(cm.group(1)) == BK and is_legacy_bk(cm.group(0), rn):
            return ""
        return cm.group(0)
    return CELL_RX.sub(repl, row_xml)


def write_copy(src, dst, sheet_name, results, hist_stats_fn, version=None):
    with zipfile.ZipFile(src) as z:
        sp = sheet_path(z, sheet_name)
        sheet = z.read(sp).decode("utf-8")
        styles, S = add_styles(z.read("xl/styles.xml").decode("utf-8"))

        new = {2: {col_idx(c): c_str(f"{c}2", title, S["head"]) for c, title, _ in HEADERS}}
        if version:
            new[2][FIRST_COL] = c_str(f"AV2", f"Сверка: статус\n(версия {version})", S["head"])
        for r in results:
            rn = r["row"]["rn"]
            new[rn] = row_cells(rn, r, hist_stats_fn(r["row"]["code"]), S)

        # протянутые формулы колонки BK раскрываем во всех строках, чтобы распознать старую формулу
        sheet, _ = unshare_formulas(sheet, set(new), cleared_cols={BK})
        found = set()
        legacy = []

        def repl(m):
            rn = int(m.group(1))
            if rn in new:
                found.add(rn)
                return patch_row(m.group(0), new[rn])
            if rn >= 5:
                row = drop_legacy_bk(m.group(0), rn)
                if row != m.group(0):
                    legacy.append(rn)
                return row
            return m.group(0)

        sheet = ROW_RX.sub(repl, sheet)
        lost = set(new) - found
        if lost:
            raise ValueError(f"Не найдены строки в листе: {sorted(lost)[:10]}")
        sheet = patch_cols(sheet)
        sheet = re.sub(r'(<dimension ref="[A-Z]+\d+:)([A-Z]+)(\d+)"',
                       lambda m: f'{m.group(1)}{col_letters(max(col_idx(m.group(2)), LAST_COL))}{m.group(3)}"',
                       sheet, count=1)
        # фильтр расширяется на новые колонки — можно фильтровать по статусу.
        # Excel хранит диапазон фильтра ещё и в скрытом имени _xlnm._FilterDatabase —
        # оба места должны совпадать, иначе Excel пишет «ошибка в части содержимого».
        new_ref = None
        m = re.search(r'<autoFilter ref="([A-Z]+)(\d+):([A-Z]+)(\d+)"', sheet)
        if m:
            last = col_letters(max(col_idx(m.group(3)), LAST_COL))
            new_ref = (m.group(1), m.group(2), last, m.group(4))
            sheet = sheet[:m.start()] + f'<autoFilter ref="{m.group(1)}{m.group(2)}:{last}{m.group(4)}"' + sheet[m.end():]

        workbook = z.read("xl/workbook.xml").decode("utf-8")
        if new_ref:
            workbook = fix_filter_name(workbook, sheet_name, new_ref)

        # calcChain.xml — служебный список формул. Новых формул (колонка BM) в нём нет,
        # поэтому убираем его: Excel сам построит его заново при открытии книги.
        drop = {"xl/calcChain.xml"}
        rels = z.read("xl/_rels/workbook.xml.rels").decode("utf-8")
        rels = re.sub(r'<Relationship\b[^>]*Target="[^"]*calcChain\.xml"[^>]*/>', "", rels)
        ctypes = z.read("[Content_Types].xml").decode("utf-8")
        ctypes = re.sub(r'<Override\b[^>]*PartName="/xl/calcChain\.xml"[^>]*/>', "", ctypes)

        replace = {sp: sheet, "xl/styles.xml": styles, "xl/workbook.xml": workbook,
                   "xl/_rels/workbook.xml.rels": rels, "[Content_Types].xml": ctypes}
        with zipfile.ZipFile(dst, "w") as out:
            for info in z.infolist():
                if info.filename in drop:
                    continue
                data = replace[info.filename].encode("utf-8") if info.filename in replace else z.read(info.filename)
                out.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED)
    return {"rows": len(results), "legacy_bk_removed": len(legacy)}


def fix_filter_name(workbook, sheet_name, ref):
    """Синхронизирует скрытое имя _xlnm._FilterDatabase листа с новым диапазоном фильтра."""
    names = [re.search(r'\bname="([^"]*)"', m.group(0)).group(1)
             for m in re.finditer(r"<sheet\b[^>]*/>", workbook)]
    names = [n.replace("&amp;", "&").replace("&quot;", '"').replace("&lt;", "<").replace("&gt;", ">") for n in names]
    if sheet_name not in names:
        return workbook
    idx = names.index(sheet_name)
    c1, r1, c2, r2 = ref
    quoted = "'" + sheet_name.replace("'", "''") + "'" if re.search(r"[^\w.]", sheet_name) else sheet_name
    value = xml_text(f"{quoted}!${c1}${r1}:${c2}${r2}")
    rx = re.compile(rf'(<definedName\b(?=[^>]*\bname="_xlnm\._FilterDatabase")(?=[^>]*\blocalSheetId="{idx}")[^>]*>)'
                    r"[^<]*(</definedName>)")
    return rx.sub(lambda m: m.group(1) + value + m.group(2), workbook, count=1)
