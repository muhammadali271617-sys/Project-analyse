// FR (F7) syllabus map: 4 areas, 30 topics. Registered first so topic order never depends on content files.
import { T, area, t3 } from '../kit.js';

area('A', t3('Концептуальная и нормативная основа', 'Konseptual va me’yoriy asos', 'Conceptual and regulatory framework'));
area('B', t3('Учёт операций в отчётности', 'Operatsiyalarni hisobotda aks ettirish', 'Accounting for transactions'));
area('C', t3('Анализ и интерпретация', 'Tahlil va talqin', 'Analysing and interpreting'));
area('D', t3('Подготовка отчётности и группы', 'Hisobot tayyorlash va guruhlar', 'Preparing financial statements and groups'));

T('cf', 'A', '🧭', t3('Conceptual Framework', 'Konseptual asos (Conceptual Framework)', 'Conceptual Framework'));
T('reg', 'A', '🏛️', t3('Регулирование и IFRS, fair value (IFRS 13)', 'Tartibga solish, IFRS va fair value (IFRS 13)', 'Regulatory framework and fair value (IFRS 13)'));
T('ppe', 'B', '🏗️', t3('Основные средства (IAS 16, IAS 23)', 'Asosiy vositalar (IAS 16, IAS 23)', 'Property, plant and equipment (IAS 16, IAS 23)'));
T('grant', 'B', '🎁', t3('Государственные гранты (IAS 20)', 'Davlat grantlari (IAS 20)', 'Government grants (IAS 20)'));
T('invp', 'B', '🏢', t3('Инвестиционная недвижимость (IAS 40)', 'Investitsion ko‘chmas mulk (IAS 40)', 'Investment property (IAS 40)'));
T('int', 'B', '💡', t3('Нематериальные активы (IAS 38)', 'Nomoddiy aktivlar (IAS 38)', 'Intangible assets (IAS 38)'));
T('imp', 'B', '📉', t3('Обесценение активов (IAS 36)', 'Aktivlarning qadrsizlanishi (IAS 36)', 'Impairment of assets (IAS 36)'));
T('hfs', 'B', '🏷️', t3('Активы для продажи и прекращённая деятельность (IFRS 5)', 'Sotish uchun aktivlar va to‘xtatilgan faoliyat (IFRS 5)', 'Held for sale and discontinued operations (IFRS 5)'));
T('inv', 'B', '🌾', t3('Запасы и биологические активы (IAS 2, IAS 41)', 'Zaxiralar va biologik aktivlar (IAS 2, IAS 41)', 'Inventories and biological assets (IAS 2, IAS 41)'));
T('fil', 'B', '🏦', t3('Финансовые обязательства и долевые инструменты', 'Moliyaviy majburiyatlar va ulush instrumentlari', 'Financial liabilities and equity'));
T('fia', 'B', '💹', t3('Финансовые активы (IFRS 9)', 'Moliyaviy aktivlar (IFRS 9)', 'Financial assets (IFRS 9)'));
T('lease', 'B', '📄', t3('Аренда (IFRS 16)', 'Ijara (IFRS 16)', 'Leases (IFRS 16)'));
T('prov', 'B', '⚠️', t3('Резервы и условные статьи (IAS 37)', 'Rezervlar va shartli moddalar (IAS 37)', 'Provisions and contingencies (IAS 37)'));
T('ias10', 'B', '📅', t3('События после отчётной даты (IAS 10)', 'Hisobot sanasidan keyingi voqealar (IAS 10)', 'Events after the reporting period (IAS 10)'));
T('tax', 'B', '🧾', t3('Налог на прибыль: текущий и отложенный (IAS 12)', 'Foyda solig‘i: joriy va kechiktirilgan (IAS 12)', 'Income taxes: current and deferred (IAS 12)'));
T('pol', 'B', '🔁', t3('Учётная политика, оценки и ошибки (IAS 8)', 'Hisob siyosati, baholar va xatolar (IAS 8)', 'Accounting policies, estimates and errors (IAS 8)'));
T('eps', 'B', '➗', t3('Прибыль на акцию (IAS 33)', 'Aksiyaga foyda (IAS 33)', 'Earnings per share (IAS 33)'));
T('rev', 'B', '🤝', t3('Выручка по договорам (IFRS 15)', 'Shartnomalar bo‘yicha tushum (IFRS 15)', 'Revenue from contracts with customers (IFRS 15)'));
T('fx', 'B', '💱', t3('Иностранная валюта (IAS 21)', 'Xorijiy valyuta (IAS 21)', 'Foreign currency transactions (IAS 21)'));
T('ratio', 'C', '📊', t3('Коэффициенты: расчёт', 'Koeffitsiyentlar: hisoblash', 'Ratios: calculation'));
T('interp', 'C', '🔍', t3('Интерпретация и ограничения анализа', 'Talqin va tahlil cheklovlari', 'Interpretation and limitations'));
T('scf', 'C', '💧', t3('Отчёт о движении денежных средств (IAS 7)', 'Pul oqimlari hisoboti (IAS 7)', 'Statement of cash flows (IAS 7)'));
T('nfp', 'C', '🏥', t3('Специализированные и некоммерческие организации', 'Ixtisoslashgan va notijorat tashkilotlar', 'Specialised and not-for-profit entities'));
T('fs', 'D', '🧮', t3('Отчётность одной компании (IFRS 18, IAS 1)', 'Bitta kompaniya hisoboti (IFRS 18, IAS 1)', 'Single entity financial statements (IFRS 18)'));
T('grp', 'D', '🧩', t3('Группы: контроль и принципы (IFRS 10, IFRS 3)', 'Guruhlar: nazorat va tamoyillar (IFRS 10, IFRS 3)', 'Group principles (IFRS 10, IFRS 3)'));
T('cons', 'D', '🏢', t3('Консолидированный баланс (SFP)', 'Konsolidatsiyalangan balans (SFP)', 'Consolidated statement of financial position'));
T('consPL', 'D', '📈', t3('Консолидированный P&L и OCI', 'Konsolidatsiyalangan P&L va OCI', 'Consolidated profit or loss and OCI'));
T('assoc', 'D', '🔗', t3('Ассоциированные компании (IAS 28)', 'Assotsiatsiyalangan kompaniyalar (IAS 28)', 'Associates (IAS 28)'));
T('disp', 'D', '✂️', t3('Выбытие дочерней компании', 'Sho‘ba kompaniyaning chiqib ketishi', 'Disposal of a subsidiary'));
