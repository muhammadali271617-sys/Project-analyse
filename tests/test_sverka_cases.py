"""
Регрессионные тесты сверки на случаях, которые уже встречались в реальных данных.
Числа и названия — условные (похожие на настоящие), реальных данных в тестах нет.

    6790   — в 1С перепутаны строки (числа одного товара записаны напротив другого)
    543    — фактура в тоннах, в Excel кг: верный пересчёт → OK
    543/2  — фактура в тоннах, в Excel то же число в кг → ПРОВЕРИТЬ («не пересчитано»)
    29777  — один товар в двух строках фактуры → складываются
    НДС    — в Excel взята сумма с НДС
    дубли, дробные штуки, чужой договор, нет позиции, исправленная фактура

Запуск:  py -m pytest tests
"""

import datetime as dt
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import sverka  # noqa: E402

D = dt.datetime(2026, 10, 12)


def item(no, name, qty, price, unit="шт.", rate=0.12):
    s = round(qty * price, 2)
    vat = round(s * rate, 2)
    return {"no": no, "name": name, "ikpu": "", "unit": unit, "qty": qty, "price": price, "sum": s,
            "rate": f"{int(rate * 100)}%", "vat": vat, "total": round(s + vat, 2)}


def invoice(num, items, contract="CREF-13AEZ", correction=None, file=None):
    return {"file": file or f"{num}.pdf", "num": num, "date": "12.10.2026", "contract": contract,
            "contract_date": "01.01.2026", "supplier": "ООО Поставщик", "inn": "123456789",
            "correction": correction, "items": items, "error": None}


def row(rn, F, H, I, J=None, G="штук", R="6790", Q="CREF-13 AEZ", code=None):
    return {"rn": rn, "code": code or f"TC{rn:06d}", "F": F, "G": G, "H": H, "I": I,
            "J": round(H * I, 2) if J is None else J, "O": "ООО Поставщик", "Q": Q, "R": R, "Y": f"Поступление {rn}",
            "Z": D, "AL": I, "AM": 0.5, "AO": -0.1, "AP": 0.1, "month": "2026-10"}


DOC1 = "Поступление (акт, накладная) AZ00-002266 от 26.10.2026 7:00:00"
DOC2 = "Поступление (акт, накладная) AZ00-002405 от 26.10.2026 7:00:00"

INV_6790 = invoice("6790", [
    item(13, "Лист ABS (3.7*800*1750) SLT080088", 27, 235940.32),
    item(14, "Гарантийный талон 701831001003", 27, 165.58),
    item(15, "Полиол WANEFOAM 5200", 1200, 30500.0, unit="кг"),
])


# ---------------------------------------------------------------- match_row
def test_swapped_rows():
    r = sverka.match_row(row(157, "(ABS) - 474 (3.7*800*1750)", 27, 165.58), INV_6790)
    assert r["status"] == "ПЕРЕПУТАНЫ СТРОКИ"
    assert r["item"]["no"] == 13 and r["other"]["no"] == 14


def test_exact_match_ok():
    r = sverka.match_row(row(158, "Гарантийный талон", 27, 165.58), INV_6790)
    assert r["status"] == "OK" and r["item"]["no"] == 14


def test_sum_from_other_position():
    # название — гарантийный талон, а сумма от листа ABS (поз. 13)
    r = sverka.match_row(row(1696, "Гарантийный талон", 27, 90086.85, J=6370388.64), INV_6790)
    assert r["status"] == "ОШИБКА" and "sum_other" in r["flags"] and r["other"]["no"] == 13


def test_vat_included():
    it = INV_6790["items"][1]
    r = sverka.match_row(row(160, "Гарантийный талон", 27, 165.58, J=it["total"]), INV_6790)
    assert r["status"] == "ОШИБКА" and "vat" in r["flags"]


def test_position_not_found():
    r = sverka.match_row(row(161, "Кабель питания", 3, 999.0), INV_6790)
    assert r["status"] == "ПОЗИЦИЯ НЕ НАЙДЕНА"


TONNES = invoice("543", [item(1, "Стекло закалённое 4 мм", 23.43, 1450000.0, unit="тонна")], contract="NG-5")


def test_tonnes_converted_ok():
    x = row(481, "Стекло закаленное 4мм", 23430, 1450.0, J=TONNES["items"][0]["sum"], G="кг", R="543", Q="NG-5")
    r = sverka.match_row(x, TONNES)
    assert r["status"] == "OK" and "unit_conv_ok" in r["flags"]


def test_tonnes_not_converted_check():
    x = row(480, "Стекло закаленное 4мм", 23.43, 1450000.0, G="кг", R="543", Q="NG-5")
    r = sverka.match_row(x, TONNES)
    assert r["status"] == "ПРОВЕРИТЬ" and "unit" in r["flags"]
    assert any("не пересчитано" in n for n in r["notes"])


def test_grouped_rows_summed():
    inv = invoice("29777", [item(8, "Компрессор GMCC KSN98D22UFZ", 169, 512000.0),
                            item(9, "Конденсатор", 781, 10000.0),
                            item(23, "Компрессор GMCC KSN98D22UFZ", 612, 512000.0)])
    r = sverka.match_row(row(26, "Компрессор GMCC KSN98D22UFZ", 781, 512000.0, R="29777"), inv)
    assert r["status"] == "OK" and "grouped" in r["flags"] and r["item"]["no"] == "8+23"


def test_abbreviations_match():
    inv = invoice("700", [item(1, "Лист холоднокатаный 0,5*1250*2500", 10, 9000.0, unit="кг")])
    r = sverka.match_row(row(1, "Лист х/к 0.5*1250*2500", 10, 9000.0, G="кг", R="700"), inv)
    assert r["status"] == "OK" and r["sim"] >= 0.5


# ---------------------------------------------------------------- run_check целиком
def run(rows, invoices, monkeypatch_target=sverka):
    """run_check с подставленными фактурами (без настоящих PDF)."""
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        by_file = {}
        for inv in invoices:
            (d / inv["file"]).write_bytes(b"%PDF-1.4 test")
            by_file[inv["file"]] = inv
        orig = sverka.parse_invoice
        sverka.parse_invoice = lambda p: dict(by_file[p.name], items=list(by_file[p.name]["items"]))
        try:
            data = {"xlsx": d / "src.xlsx", "ws_name": "октябрь_проверка", "rows": rows, "hist": {},
                    "months": {"2026-10": len(rows)}}
            res = sverka.run_check(d, data, {"2026-10"}, report_path=d / "r.html", write_excel=False)
            assert (d / "r.html").stat().st_size > 1000
            return {r["row"]["rn"]: r for r in res["results"]}, res
        finally:
            sverka.parse_invoice = orig


def test_run_check_full_flow():
    corr = invoice("30389", [item(1, "Винт с крестообразным шлицем 3*6", 1782, 2.99)], correction="30001",
                   contract="D-77")
    rows = [
        row(157, "(ABS) - 474 (3.7*800*1750)", 27, 165.58),                      # перепутаны
        dict(row(80, "Гарантийный талон", 37.8, 165.58, code="TC015115"), Y=DOC1),  # дробные штуки + дубль
        dict(row(81, "Гарантийный талон", 37.8, 165.58, code="TC015115"), Y=DOC1),  # (один документ 1С)
        dict(row(95, "Винт крестообразный 3*6", 1782, 2.99, R="30389", Q="D-77", code="QD3907"), Y=DOC1),
        dict(row(96, "Винт крестообразный 3*6", 1782, 2.99, R="30389", Q="D-77", code="QD3907"), Y=DOC2),
        row(90, "Винт крестообразный 3*6", 1782, 2.99, R="30389", Q="D-77"),      # исправленная фактура
        row(91, "Гарантийный талон", 27, 165.58, Q="CREF-99 AEZ"),                # фактура другого договора
        row(92, "Что-то", 1, 1.0, R="99999"),                                    # фактуры нет
    ]
    r, res = run(rows, [INV_6790, corr])
    assert r[157]["status"] == "ПЕРЕПУТАНЫ СТРОКИ" and r[157]["short"].startswith("Перепутаны строки")
    assert "Дробные штуки" in r[80]["short"] and "Дубль строки" in r[80]["short"]
    assert "Дубль строки" in r[81]["short"]
    # исправленная фактура проведена вторым документом 1С — пишем номера документов
    assert "Дубль: два документа 1С" in r[95]["short"]
    w = " ".join(r[95]["warn"])
    assert "AZ00-002405" in w and "AZ00-002266" in w and "сторнирован" in w
    assert r[90]["status"] == "OK" and any("тузатувчи" in n for n in r[90]["match"]["notes"])
    assert r[91]["status"] == "НЕТ ФАКТУРЫ" and r[91]["short"] == "Фактура другого договора"
    assert r[92]["status"] == "НЕТ ФАКТУРЫ" and r[92]["short"] == "Нет фактуры"
    assert ("ООО Поставщик", "D-77", "30389") not in res["missing"]
    assert any(k[2] == "99999" for k in res["missing"])


def test_bracket_text_in_number():
    # «543 (Next Glass)» в колонке R — текст в скобках не учитывается
    r, _ = run([row(481, "Стекло закаленное 4мм", 23430, 1450.0, J=TONNES["items"][0]["sum"], G="кг",
                    R="543 (Next Glass)", Q="NG-5")], [TONNES])
    assert r[481]["status"] == "OK"


def test_check_invoices_name_rules():
    import check_invoices as ci
    assert ci.normalize("472/п") == ci.normalize("472п") == ci.normalize("472.П")
    assert ci.file_number_from_name("543 (Next Glass)") == "543"
    assert ci.file_number_from_name("Счет_фактура_без_акта_6790_от_12_10_2026_") == "6790"


# ---------------------------------------------------------------- настоящие PDF (только на своём компьютере)
def test_real_pdfs_if_available():
    """Читает все PDF из папки SVERKA_PDF_DIR (если переменная задана): у каждой фактуры
    должны найтись номер, договор и таблица товаров. Без переменной тест пропускается.
        set SVERKA_PDF_DIR=D:\\all factures for price analyses
        py -m pytest tests -k real_pdfs"""
    import os
    folder = os.environ.get("SVERKA_PDF_DIR")
    if not folder:
        import pytest
        pytest.skip("SVERKA_PDF_DIR не задана")
    bad = []
    for p in sorted(Path(folder).glob("*.pdf")):
        inv = sverka.parse_invoice(p)
        if inv["error"] or not inv["contract"] or not all(it["qty"] is not None and it["sum"] is not None
                                                          for it in inv["items"]):
            bad.append(f"{p.name}: {inv['error'] or 'нет договора или чисел в позициях'}")
    assert not bad, "\n".join(bad)
