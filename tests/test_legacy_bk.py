"""
Тест: старая формула проверки в колонке BK (H=BH, I=BI, J=BJ) убирается из копии Excel,
а всё остальное содержимое BK остаётся.

Запуск:  py -m pytest tests            (или просто  py tests/test_legacy_bk.py)
Проверка своего файла:  py tests/test_legacy_bk.py "D:\\...\\…_проверено.xlsx"
"""

import re
import sys
import tempfile
import zipfile
from pathlib import Path

import openpyxl

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import excel_writer  # noqa: E402

SHEET = "октябрь_проверка"
BAD_REF = re.compile(r"\$?\bB[HI]\$?\d")


def legacy(rn):
    return f"=AND(ROUND(H{rn},2)=ROUND(BH{rn},2),ROUND(I{rn},2)=ROUND(BI{rn},2),ROUND(J{rn},2)=ROUND(BJ{rn},2))"


def find_legacy_bk(path, sheet=None):
    """Строки, где в BK стоит формула со ссылкой на BH/BI. Пустой список — всё в порядке."""
    wb = openpyxl.load_workbook(path, read_only=True)
    try:
        name = sheet or next(n for n in wb.sheetnames if n.lower().endswith(("_проверка", "_разницалар")))
        bk = excel_writer.BK - 1
        out = []
        for rn, r in enumerate(wb[name].iter_rows(min_row=5, values_only=True), start=5):
            v = r[bk] if len(r) > bk else None
            if isinstance(v, str) and v.startswith("=") and BAD_REF.search(v):
                out.append(rn)
        return out
    finally:
        wb.close()


def make_source(path):
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = SHEET
    ws["BK2"] = "старый заголовок"
    for rn in range(5, 12):
        ws[f"C{rn}"] = f"TC{rn}"
        ws[f"H{rn}"], ws[f"I{rn}"], ws[f"J{rn}"] = 2, 10, 20
        ws[f"BK{rn}"] = legacy(rn)
    ws["BK9"] = 12345.67                           # настоящее число — не трогать
    ws["BK10"] = "=I10*2"                          # другая формула — не трогать
    ws["BK11"] = legacy(5)                         # «старая» формула, но про чужую строку — не трогать
    wb.save(path)

    # строки 6–8: протянутая (общая) формула, как её сохраняет Excel
    with zipfile.ZipFile(path) as z:
        parts = {n: z.read(n) for n in z.namelist()}
    sp = "xl/worksheets/sheet1.xml"
    xml = parts[sp].decode("utf-8")
    xml = re.sub(r'<c r="BK6"([^>]*)><f>[^<]*</f>',
                 r'<c r="BK6"\1><f t="shared" ref="BK6:BK8" si="0">' + legacy(6)[1:] + "</f>", xml)
    for rn in (7, 8):
        xml = re.sub(rf'<c r="BK{rn}"([^>]*)><f>[^<]*</f>', rf'<c r="BK{rn}"\1><f t="shared" si="0"/>', xml)
    parts[sp] = xml.encode("utf-8")
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for n, d in parts.items():
            z.writestr(n, d)


def no_invoice_result(rn):
    return {"row": {"rn": rn, "code": f"TC{rn}", "H": 2, "I": 10, "J": 20}, "inv": None, "match": None,
            "warn": [], "status": "НЕТ ФАКТУРЫ", "note": "Фактура не найдена в папке.", "short": "Нет фактуры"}


def test_legacy_bk_removed():
    with tempfile.TemporaryDirectory() as d:
        src, dst = Path(d) / "src.xlsx", Path(d) / "dst.xlsx"
        make_source(src)
        before = src.read_bytes()
        info = excel_writer.write_copy(src, dst, SHEET, [no_invoice_result(5)], lambda code: None, "test")

        assert src.read_bytes() == before, "исходный файл изменился"
        assert info["legacy_bk_removed"] == 3, info           # строки 6, 7, 8 (протянутая формула)
        ws = openpyxl.load_workbook(dst)[SHEET]
        assert ws["BK5"].value is None                         # проверенная строка: BK очищена (нет фактуры)
        for rn in (6, 7, 8):
            assert ws[f"BK{rn}"].value is None, rn             # старая формула убрана
        assert ws["BK9"].value == 12345.67                     # число осталось
        assert ws["BK10"].value == "=I10*2"                    # другая формула осталась
        assert ws["BK11"].value == legacy(5)                   # формула про чужую строку осталась
        assert find_legacy_bk(dst) == [11]
        xml = zipfile.ZipFile(dst).read("xl/worksheets/sheet1.xml").decode("utf-8")
        assert 'si="0"' not in xml, "осталась ссылка на удалённую протянутую формулу"


if __name__ == "__main__":
    if len(sys.argv) > 1:
        rows = find_legacy_bk(sys.argv[1])
        print(f"Строк со старой формулой в BK: {len(rows)}" + (f" (первые: {rows[:10]})" if rows else " — всё в порядке"))
        sys.exit(1 if rows else 0)
    test_legacy_bk_removed()
    print("OK")
