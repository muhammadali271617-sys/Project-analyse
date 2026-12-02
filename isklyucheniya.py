"""
Список исключений — строки, которые уже проверены вручную, чтобы не проверять их каждый раз.

Файл «Исключения.xlsx» лежит в той же папке, что и Excel с анализом цен. Его можно вести
вручную или кнопками на странице программы. Каждая строка — одно решение по приходу:

  * «исключить»  — старая ошибка бухгалтера, которую уже не исправить: строка больше не
                   показывается как проблема и НЕ учитывается в истории цен (мин/макс/медиана);
  * «проверено»  — цена верная (например, действительно подорожало): строка больше не
                   показывается как проблема, в истории цен остаётся.

Приход узнаётся по коду (C) и документу 1С (колонка Y «Ссылка»), а если ссылки нет —
по номеру вх. (R) и дате (Z). Если бухгалтер потом исправит цифры в 1С (кол-во или сумма
стали другими), решение считается устаревшим и строка снова проверяется.
"""

import datetime as dt
import re
from pathlib import Path

FILE_NAME = "Исключения.xlsx"
SHEET = "Исключения"
HEADERS = ["Код", "Номенклатура", "Документ 1С (Ссылка, колонка Y)", "Номер вх.", "Дата", "Кол-во",
           "Сумма", "Решение", "Комментарий", "Добавлено"]
WIDTHS = [16, 50, 48, 22, 12, 12, 16, 12, 40, 12]
EXCLUDE, CHECKED = "исключить", "проверено"
TOL_QTY, TOL_SUM = 0.001, 1.0


class ExclusionError(Exception):
    """Понятная пользователю ошибка (файл открыт в Excel, повреждён и т.п.)."""


def path_for(folder):
    return Path(folder) / FILE_NAME


def norm(s):
    return re.sub(r"\s+", " ", str(s if s is not None else "")).strip().upper()


def as_date(v):
    if isinstance(v, dt.datetime):
        return v.date()
    if isinstance(v, dt.date):
        return v
    m = re.search(r"(\d{2})\.(\d{2})\.(\d{4})", str(v or ""))
    return dt.date(int(m.group(3)), int(m.group(2)), int(m.group(1))) if m else None


def to_float(v):
    if isinstance(v, (int, float)):
        return float(v)
    try:
        return float(str(v).replace(" ", "").replace(" ", "").replace(",", "."))
    except (TypeError, ValueError):
        return None


def make_key(code, ref, num=None, date=None):
    """Ключ прихода: код + документ 1С (или номер вх. + дата, если ссылки нет)."""
    ref = norm(ref)
    if not ref:
        d = as_date(date)
        ref = f"{norm(num)}|{d.isoformat() if d else ''}"
    return norm(code), ref


def decision_of(text):
    t = str(text or "").strip().lower()
    return EXCLUDE if t.startswith(("искл", "excl")) else CHECKED


def _close(a, b, tol):
    return a is None or b is None or abs(a - b) <= tol


class Exclusions:
    def __init__(self, entries=()):
        self.entries = list(entries)
        self.by_key = {}
        for e in self.entries:
            self.by_key.setdefault(e["key"], []).append(e)

    def __len__(self):
        return len(self.entries)

    def find(self, code, ref, num, date, qty, summ):
        """(действующее решение или None, устаревшее решение или None)."""
        cands = self.by_key.get(make_key(code, ref, num, date), [])
        for e in cands:
            if _close(qty, e["qty"], TOL_QTY) and _close(summ, e["sum"], TOL_SUM):
                return e, None
        return None, (cands[0] if cands else None)

    def excluded(self, code, ref, num, date, qty, summ):
        e, _ = self.find(code, ref, num, date, qty, summ)
        return bool(e) and e["decision"] == EXCLUDE


def load(folder):
    """Читает «Исключения.xlsx». Нет файла — пустой список."""
    p = path_for(folder)
    if not p.exists():
        return Exclusions()
    import openpyxl
    try:
        wb = openpyxl.load_workbook(p, read_only=True, data_only=True)
    except PermissionError:
        raise ExclusionError(f"Не удаётся открыть «{p.name}». Закройте его в Excel и попробуйте снова.")
    except Exception as e:
        raise ExclusionError(f"Файл «{p.name}» не читается ({e}). Исправьте или удалите его.")
    entries = []
    try:
        ws = wb[SHEET] if SHEET in wb.sheetnames else wb.worksheets[0]
        for rn, r in enumerate(ws.iter_rows(min_row=2, values_only=True), start=2):
            r = tuple(r) + (None,) * (len(HEADERS) - len(r))
            code = r[0]
            if code is None or not str(code).strip():
                continue
            entries.append({"row": rn, "code": str(code).strip(), "name": r[1], "ref": r[2], "num": r[3],
                            "date": as_date(r[4]), "qty": to_float(r[5]), "sum": to_float(r[6]),
                            "decision": decision_of(r[7]), "comment": str(r[8] or "").strip(),
                            "added": as_date(r[9]), "key": make_key(code, r[2], r[3], r[4])})
    finally:
        wb.close()
    return Exclusions(entries)


def _new_book():
    import openpyxl
    from openpyxl.styles import Alignment, Font, PatternFill
    from openpyxl.worksheet.datavalidation import DataValidation
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = SHEET
    ws.append(HEADERS)
    for i, w in enumerate(WIDTHS, start=1):
        ws.column_dimensions[openpyxl.utils.get_column_letter(i)].width = w
        c = ws.cell(row=1, column=i)
        c.font = Font(bold=True)
        c.fill = PatternFill("solid", fgColor="FFE4DFEC")
        c.alignment = Alignment(wrap_text=True, vertical="center")
    ws.freeze_panes = "A2"
    dv = DataValidation(type="list", formula1=f'"{EXCLUDE},{CHECKED}"', allow_blank=True)
    ws.add_data_validation(dv)
    dv.add("H2:H5000")
    help_ws = wb.create_sheet("Как пользоваться")
    for line in [
        "Каждая строка листа «Исключения» — решение по одному приходу, которое уже принято.",
        "Решение «исключить» — старая ошибка бухгалтера, которую уже не исправить: программа не показывает "
        "её как проблему и не учитывает в истории цен (мин/макс/медиана).",
        "Решение «проверено» — цена верная: программа не показывает строку как проблему, в истории цен она остаётся.",
        "Приход узнаётся по коду и документу 1С (колонка Y «Ссылка»); если ссылки нет — по номеру вх. и дате.",
        "Если кол-во или сумма в 1С потом изменились — решение устаревает, строка проверяется снова.",
        "Строки удобнее добавлять кнопками на странице программы. Удалить решение — удалить строку здесь.",
    ]:
        help_ws.append([line])
    help_ws.column_dimensions["A"].width = 120
    return wb


def add(folder, items):
    """Добавляет решения в «Исключения.xlsx» (создаёт файл, если его нет).
    items: [{code, name, ref, num, date, qty, sum, decision, comment}]. Возвращает путь к файлу."""
    import openpyxl
    p = path_for(folder)
    try:
        wb = openpyxl.load_workbook(p) if p.exists() else _new_book()
    except PermissionError:
        raise ExclusionError(f"Не удаётся открыть «{p.name}». Закройте его в Excel и попробуйте снова.")
    ws = wb[SHEET] if SHEET in wb.sheetnames else wb.worksheets[0]
    have = load(folder) if p.exists() else Exclusions()
    today = dt.date.today()
    for it in items:
        dec = decision_of(it.get("decision"))
        e, _ = have.find(it["code"], it.get("ref"), it.get("num"), it.get("date"), it.get("qty"), it.get("sum"))
        if e:
            # решение по этому приходу уже есть — меняем его, а не добавляем второе
            ws.cell(row=e["row"], column=8).value = dec
            if it.get("comment"):
                ws.cell(row=e["row"], column=9).value = it["comment"]
            ws.cell(row=e["row"], column=10).value = today
            continue
        d = as_date(it.get("date"))
        ws.append([str(it["code"]), it.get("name"), it.get("ref"), it.get("num"), d, it.get("qty"),
                   it.get("sum"), dec, it.get("comment") or "", today])
        r = ws.max_row
        ws.cell(row=r, column=5).number_format = "DD.MM.YYYY"
        ws.cell(row=r, column=10).number_format = "DD.MM.YYYY"
        ws.cell(row=r, column=6).number_format = "#,##0.###"
        ws.cell(row=r, column=7).number_format = "#,##0.00"
    try:
        wb.save(p)
    except PermissionError:
        raise ExclusionError(f"Не удалось сохранить «{p.name}» — он открыт в Excel. Закройте его и нажмите снова.")
    return p
