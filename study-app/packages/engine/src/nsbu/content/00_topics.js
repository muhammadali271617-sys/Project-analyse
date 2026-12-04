// НСБУ syllabus map: 4 areas, 24 topics. Registered first so topic order never depends on content files.
import { T, area, t3 } from '../kit.js';

area('A', t3('Основы и нормативная база', 'Asoslar va me’yoriy baza', 'Basics and regulation'));
area('B', t3('Активы', 'Aktivlar', 'Assets'));
area('C', t3('Расчёты и обязательства', 'Hisob-kitoblar va majburiyatlar', 'Settlements and liabilities'));
area('D', t3('Капитал, доходы и финансовый результат', 'Kapital, daromadlar va moliyaviy natija', 'Equity, income and the financial result'));

T('law', 'A', '⚖️', t3('Закон «О бухгалтерском учёте»', '«Buxgalteriya hisobi to‘g‘risida»gi qonun', 'Law on Accounting'));
T('nsbu1', 'A', '📘', t3('НСБУ 1: отчётность и учётная политика', '1-BHMS: hisobot va hisob siyosati', 'NAS 1: financial statements and accounting policy'));
T('plan', 'A', '🗂️', t3('НСБУ 21: план счетов и двойная запись', '21-BHMS: hisobvaraqlar rejasi va ikki yoqlama yozuv', 'NAS 21: chart of accounts and double entry'));
T('nsfo', 'A', '🔄', t3('Переход на НСФО и МСФО', 'MHMS va MHXSga o‘tish', 'Transition to NFRS and IFRS'));
T('os', 'B', '🏗️', t3('НСБУ 5: основные средства', '5-BHMS: asosiy vositalar', 'NAS 5: property, plant and equipment'));
T('amort', 'B', '📉', t3('Амортизация основных средств', 'Asosiy vositalar amortizatsiyasi', 'Depreciation'));
T('osout', 'B', '🚚', t3('Выбытие, ремонт и переоценка ОС', 'Asosiy vositalarning chiqishi, ta’miri va qayta baholanishi', 'Disposal, repairs and revaluation'));
T('nma', 'B', '💡', t3('НСБУ 7 и 11: НМА и НИОКР', '7 va 11-BHMS: nomoddiy aktivlar va ITTKI', 'NAS 7 and 11: intangibles and R&D'));
T('tmz', 'B', '📦', t3('НСБУ 4: товарно-материальные запасы', '4-BHMS: tovar-moddiy zaxiralar', 'NAS 4: inventories'));
T('inv', 'B', '📋', t3('НСБУ 19: инвентаризация', '19-BHMS: inventarizatsiya', 'NAS 19: stocktaking (inventory count)'));
T('fin', 'B', '💼', t3('НСБУ 12: финансовые инвестиции', '12-BHMS: moliyaviy investitsiyalar', 'NAS 12: financial investments'));
T('cash', 'B', '💵', t3('Денежные средства: касса и банк', 'Pul mablag‘lari: kassa va bank', 'Cash: cash desk and bank'));
T('recv', 'C', '📥', t3('Дебиторская задолженность и авансы', 'Debitorlik qarzlari va bo‘naklar', 'Receivables and advances'));
T('pay', 'C', '📤', t3('Кредиторская задолженность, кредиты и займы', 'Kreditorlik qarzlari, kreditlar va qarzlar', 'Payables, bank loans and borrowings'));
T('wage', 'C', '👷', t3('Оплата труда и удержания', 'Mehnatga haq to‘lash va ushlanmalar', 'Payroll and deductions'));
T('tax', 'C', '🧾', t3('Расчёты с бюджетом: НДС и налог на прибыль', 'Byudjet bilan hisob-kitoblar: QQS va foyda solig‘i', 'Taxes: VAT and profit tax'));
T('fx', 'C', '💱', t3('НСБУ 22: иностранная валюта', '22-BHMS: xorijiy valyuta', 'NAS 22: foreign currency'));
T('lease', 'C', '📄', t3('НСБУ 6: аренда', '6-BHMS: ijara', 'NAS 6: leases'));
T('grant', 'C', '🎁', t3('НСБУ 10: государственная помощь', '10-BHMS: davlat yordami', 'NAS 10: government assistance'));
T('cap', 'D', '🏦', t3('Собственный капитал', 'Xususiy kapital', 'Equity'));
T('rev', 'D', '🤝', t3('НСБУ 2 и 17: доходы и договоры подряда', '2 va 17-BHMS: daromadlar va pudrat shartnomalari', 'NAS 2 and 17: revenue and construction contracts'));
T('cost', 'D', '🏭', t3('Затраты, себестоимость и расходы периода', 'Xarajatlar, tannarx va davr xarajatlari', 'Costs, cost of sales and period expenses'));
T('fr', 'D', '📈', t3('Финансовый результат и отчёт о нём', 'Moliyaviy natija va u haqidagi hisobot', 'Financial result and the income statement'));
T('rep', 'D', '🧮', t3('Отчётность: баланс, ДДС, НСБУ 8, 16', 'Hisobot: balans, pul oqimlari, 8 va 16-BHMS', 'Reporting: balance sheet, cash flows, NAS 8 and 16'));
