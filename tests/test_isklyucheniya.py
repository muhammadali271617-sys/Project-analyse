"""
Тесты: список исключений, «ошибка в нулях», обычная цена (медиана), подозрительные приходы.
Запуск:  py -m pytest tests
"""

import datetime as dt
import sys
import tempfile
import zipfile
from pathlib import Path

import openpyxl

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import excel_writer  # noqa: E402
import isklyucheniya as ik  # noqa: E402
import sverka  # noqa: E402

D = dt.datetime(2026, 10, 5)


def h(price, ref, qty=1.0, date=D):
    return {"date": date, "supplier": "ООО Тест", "R": ref, "qty": qty, "unit": "кг", "price": price, "imp": "мест",
            "Y": f"Поступление {ref}", "sum": price * qty, "name": "Товар"}


def row(rn, code, price, ref, qty=1.0, ao=-0.1, ap=0.1):
    return {"rn": rn, "code": code, "F": "Товар", "G": "кг", "H": qty, "I": price, "J": price * qty, "O": "ООО Тест",
            "Q": "Д-1", "R": ref, "Y": f"Поступление {ref}", "Z": D, "AL": price, "AM": 0.5, "AO": ao, "AP": ap,
            "month": "2026-10"}


def make_data(folder):
    hist = {
        # код A: обычная цена ~100, в истории одна старая ошибка ×1000 (документ OLD)
        "A": [h(100, "A1"), h(100, "A2"), h(102, "A3"), h(98, "A4"), h(100000, "OLD"), h(101, "NEW")],
        # код B: обычная цена 5000, текущая строка — в 1000 раз дешевле (граммы вместо кг)
        "B": [h(5000, "B1"), h(5000, "B2"), h(5100, "B3"), h(5, "GR", qty=1000)],
    }
    rows = [row(5, "A", 100000, "OLD"), row(6, "A", 101, "NEW"), row(7, "B", 5, "GR", qty=1000)]
    return {"xlsx": Path(folder) / "src.xlsx", "ws_name": "октябрь_проверка", "rows": rows, "hist": hist,
            "months": {"2026-10": 3}}


def check(folder, data):
    return sverka.run_check(folder, data, {"2026-10"}, report_path=Path(folder) / "r.html", write_excel=False)


def by_rn(res):
    return {r["row"]["rn"]: r for r in res["results"]}


def test_magnitude_and_median():
    assert sverka.magnitude(1000) == 3 and sverka.magnitude(0.001) == -3 and sverka.magnitude(95) == 2
    assert sverka.magnitude(1.5) == 0 and sverka.magnitude(40) == 0 and sverka.magnitude(0) == 0
    s = [1, 2, 3, 100]
    assert sverka.median_without(s) == 2.5
    assert sverka.median_without(s, 100) == 2
    assert sverka.median_without(s, 7) == 2.5          # значения нет — ничего не убираем
    assert sverka.median_without([5], 5) is None


def test_exclusions_file_roundtrip():
    with tempfile.TemporaryDirectory() as d:
        assert len(ik.load(d)) == 0
        it = {"code": "A", "name": "Товар", "ref": "Поступление OLD", "num": "OLD", "date": D,
              "qty": 1.0, "sum": 100000.0, "decision": "checked", "comment": "проверил"}
        ik.add(d, [it])
        ex = ik.load(d)
        e, stale = ex.find("A", "  поступление   old ", "OLD", D, 1.0, 100000.4)
        assert e and e["decision"] == ik.CHECKED and stale is None
        e, stale = ex.find("A", "Поступление OLD", "OLD", D, 2.0, 200000)       # цифры изменились
        assert e is None and stale is not None
        ik.add(d, [dict(it, decision="exclude")])                                # решение меняется, не дублируется
        ex = ik.load(d)
        assert len(ex) == 1 and ex.entries[0]["decision"] == ik.EXCLUDE
        assert ex.excluded("A", "Поступление OLD", "OLD", D, 1.0, 100000)
        assert not sverka.find_excels(d) or all(p.name != ik.FILE_NAME for p in sverka.find_excels(d))


def test_run_check_zeros_median_suspects_and_exclusion():
    with tempfile.TemporaryDirectory() as d:
        data = make_data(d)
        res = check(d, data)
        r = by_rn(res)
        assert r[5].get("zeros") == 3 and "Цена в 1 000 раз выше обычной" in r[5]["short"]
        assert r[7].get("zeros") == -3 and "граммы вместо кг" in " ".join(r[7]["warn"])
        assert r[6].get("median_ok") and not r[6].get("zeros")
        assert any(s["R"] == "OLD" and s["k"] == 3 for s in res["suspects"])
        assert any(s["R"] == "GR" and s["k"] == -3 for s in res["suspects"])
        assert sverka.hist_stats("A", data["hist"])["max"] == 100000

        # старую ошибку исключаем один раз
        ik.add(d, [{"code": "A", "ref": "Поступление OLD", "num": "OLD", "date": D, "qty": 1.0, "sum": 100000.0,
                    "decision": "exclude", "comment": "граммы, период закрыт"}])
        res = check(d, data)
        r = by_rn(res)
        assert r[5]["status"] == sverka.KNOWN and r[5]["short"] == ""
        assert "граммы, период закрыт" in r[5]["note"]
        assert res["excl"] == 1 and res["excl_hist"] == 1
        assert not any(s["R"] == "OLD" for s in res["suspects"])
        assert res["counts"][sverka.KNOWN] == 1
        assert r[7].get("zeros") == -3                                           # другие проверки не затронуты

        # бухгалтер потом исправил цифры в 1С — решение устарело, строка проверяется снова
        data["rows"][0] = row(5, "A", 100, "OLD", qty=1000)
        r = by_rn(check(d, data))
        assert r[5]["status"] != sverka.KNOWN and "устарело" in " ".join(r[5]["warn"])


def test_excel_writer_known_status():
    with tempfile.TemporaryDirectory() as d:
        src, dst = Path(d) / "src.xlsx", Path(d) / "dst.xlsx"
        wb = openpyxl.Workbook()
        ws = wb.active
        ws.title = "октябрь_проверка"
        ws["C2"] = "Код"
        for rn in (5, 6):
            ws[f"C{rn}"] = "A"
        wb.save(src)
        known = {"row": dict(row(5, "A", 100, "X"), AL=100), "inv": None, "match": None, "warn": [], "warn_short": [],
                 "info": [], "status": sverka.KNOWN, "note": "Ранее проверено", "short": ""}
        info_row = {"row": row(6, "A", 101, "Y"), "inv": None, "match": None, "warn": [], "warn_short": [],
                    "info": ["ℹ От обычной цены кода в пределе"], "status": "НЕТ ФАКТУРЫ", "note": "Фактура не найдена.",
                    "short": "Нет фактуры"}
        excel_writer.write_copy(src, dst, "октябрь_проверка", [known, info_row], lambda c: None, "test")
        out = openpyxl.load_workbook(dst)["октябрь_проверка"]
        assert out["AV5"].value == "Ранее проверено" and out["AX5"].value is None
        assert "От обычной цены" in out["AW6"].value
        assert zipfile.ZipFile(dst).testzip() is None


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("OK", name)
