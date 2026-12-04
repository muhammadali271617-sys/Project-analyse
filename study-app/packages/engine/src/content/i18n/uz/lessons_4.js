// O‘zbekcha darslar, 4-to‘plam: ctl, fs, de, ppe, bpe, cf, ctx. Bloklar va savollar rus darslari bilan indeks bo‘yicha mos.
export default {
  ctl: {
    blocks: [
      { title: 'Control accounts', html: 'Xaridor va yetkazib beruvchilar ko‘p bo‘lsa, har birining shaxsiy hisobi alohida kitoblarda yuritiladi: <b>receivables ledger</b> va <b>payables ledger</b>. Bosh kitobda — hammasi uchun bitta jami hisob: <b>receivables ledger control account (RLCA)</b> va <b>payables ledger control account (PLCA)</b>.<br>Control account ikki tomonlama yozuvga kiradi, shaxsiy hisoblar esa — memorandum. Shaxsiy hisoblar qoldiqlari yig‘indisi (list of balances) control account qoldig‘iga teng bo‘lishi kerak.' },
      { title: 'Yil uchun receivables control', name: 'Receivables ledger control account', dr: ['Boshlang‘ich qoldiq', 'Kreditga sotuvlar', 'Xaridorning qaytarilgan cheki'], cr: ['Xaridorlardan olingan', 'Discounts allowed', 'Hisobdan chiqarilgan umidsiz qarzlar', 'Payables bilan contra', 'Yakuniy qoldiq'] },
      { title: 'PLCA da nima qayerga', html: '<b>PLCA krediti</b>: boshlang‘ich qoldiq, kreditga xaridlar (purchase day book jami).<br><b>PLCA debeti</b>: yetkazib beruvchilarga to‘lovlar, discounts received, purchase returns, receivables bilan contra, yakuniy qoldiq.' },
      { title: 'Contra: xaridor bir vaqtda bizning yetkazib beruvchimiz', rows: ['Payables control', 'Receivables control'], note: 'O‘zaro hisob-kitob ikkala hisobni ham kamaytiradi.' },
      { title: 'Control account ni ro‘yxat bilan solishtirish', html: 'Summalar mos kelmasa, xatolar qidiriladi. Xato qayerdaligini tushunish muhim:<ul><li><b>control account da</b>: day books jamilaridagi xatolar (overcast/undercast), bosh kitobda tushib qolgan yozuvlar — jurnal yozuvi bilan tuzatiladi;</li><li><b>ro‘yxatda</b>: shaxsiy hisobga o‘tkazishdagi xato, tushib qolgan qoldiq, qo‘shishdagi xato — faqat ro‘yxat tuzatiladi.</li></ul>' },
      { title: 'Misol: solishtirish', html: 'Control $48,500, ro‘yxat $47,900.<ol><li>$600 qoldiq ro‘yxatda tushib qolgan → ro‘yxat +600.</li><li>Sales day book $500 ga oshirib yozilgan → control −500.</li><li>$250 hisob-faktura shaxsiy hisobga ikki marta o‘tkazilgan → ro‘yxat −250.</li></ol>Control: 48,500 − 500 = <b>48,000</b>. Ro‘yxat: 47,900 + 600 − 250 = 48,250 — hali mos emas, qidirishda davom etamiz (farq 250).' },
      { title: 'Supplier statement reconciliation', html: 'Yetkazib beruvchining ko‘chirmasi bizdagi shu yetkazib beruvchi hisobi bilan solishtiriladi. Farqlar vaqt sababli (bizning to‘lovimiz yo‘lda, biz hali olmagan hisob-faktura, yetkazib beruvchi hali hisobga olmagan qaytarish) va xatolar sababli (tuzatish kerak) bo‘ladi.' },
      { title: 'Tipik xatolar', items: ['Xaridorning qaytarilgan chekini RLCA kreditiga qo‘yish — u qarzni oshiradi (debet).', 'Shaxsiy hisobdagi xato tufayli control account ni tuzatish.', 'Discounts received ni PLCA kreditiga qo‘yish.', 'Solishtirish butunlay tushib qolgan hisob-fakturani topadi deb o‘ylash — ikkala tomon bir xil kamaytirilgan.', 'Allowance for receivables ni RLCA ga kiritish.'] },
      { html: 'Har bir xato uchun hal qiling: u day book jamilariga tushganmi (→ control account) yoki faqat shaxsiy hisobga o‘tkazishgami (→ ro‘yxat)? Ba’zan ikkalasiga ham ta’sir qiladi.' },
    ],
    check: [
      { q: 'Sales day book jami $400 ga kam yozilgan. Tuzatish:', o: ['RLCA +400', 'Ro‘yxat −400', 'RLCA −400', 'Hech narsa'], ex: 'Jamilar control account ga boradi.' },
      { q: 'PLCA debetiga nima boradi?', o: ['Purchase returns', 'Kreditga xaridlar', 'Boshlang‘ich qoldiq', 'Interest charged'], ex: 'Qarzni kamaytiradi.' },
      { q: 'Receivables ledger dagi credit balance balansda qanday ko‘rsatiladi:', o: ['Payables', 'Receivables', 'Revenue', 'Ko‘rsatilmaydi'], ex: 'Biz xaridorga qarzdormiz.' },
    ],
  },

  fs: {
    blocks: [
      { title: 'IAS 1 bo‘yicha hisobotlar to‘plami', html: 'To‘liq to‘plam:<ul><li><b>Statement of financial position</b> (SOFP, balans);</li><li><b>Statement of profit or loss and other comprehensive income</b>;</li><li><b>Statement of changes in equity</b> (SOCIE);</li><li><b>Statement of cash flows</b>;</li><li><b>Notes</b> — hisob siyosati va izohlar;</li><li>o‘tgan yil uchun qiyosiy ma’lumotlar.</li></ul>Agar standart talab qilmasa yoki ruxsat bermasa, aktiv va majburiyatlar o‘zaro yopilmaydi (no offsetting).' },
      { title: 'Balans: current va non-current', html: '<b>Current</b> — 12 oy (yoki operatsion sikl) ichida so‘ndirilishi yoki ishlatilishi kutiladi: zaxiralar, debitorlik qarzi, prepayments, pul; kreditorlik qarzi, accruals, overdraft, soliq, kreditning 12 oyda qaytariladigan qismi.<br><b>Non-current</b> — qolgan hammasi: PPE, intangibles, uzoq muddatli kreditlar, loan notes, redeemable preference shares.' },
      { title: 'Funksiyalar bo‘yicha P&L', html: 'Revenue<br>− Cost of sales (xaridlar, zaxiralar, ishlab chiqarish amortizatsiyasi, carriage inwards)<br>= <b>Gross profit</b><br>− Distribution costs (xaridorlarga yetkazish, sotuv, reklama)<br>− Administrative expenses (ofis, direktorlar, buxgalteriya, umidsiz qarzlar)<br>+ Other income<br>= <b>Profit from operations</b><br>− Finance costs<br>= <b>Profit before tax</b><br>− Income tax expense<br>= <b>Profit for the year</b><br>+ OCI (revaluation surplus) = <b>Total comprehensive income</b>.' },
      { title: 'P&L va balansdagi soliq', f: 'Tax expense = joriy yil bahosi ± o‘tgan yilning under/over-provision i; balansda — faqat joriy yil bahosi', calc: 'Baho 30,000, over-provision 2,000 → expense 28,000, tax payable 30,000' },
      { title: 'Misol: SOCIE', html: 'Boshida: share capital 100,000, share premium 20,000, revaluation surplus 15,000, retained earnings 80,000 (jami 215,000).<br>Yil davomida: aksiya chiqarish 40,000 (nominal 25,000, premium 15,000); foyda 35,000; qayta baholash +10,000; dividendlar 12,000.<br>Yil oxiridagi total equity: 215,000 + 40,000 + 35,000 + 10,000 − 12,000 = <b>288,000</b>.' },
      { title: '$100,000 lik 8% loan notes bo‘yicha yarim yillik foizni hisoblash', rows: ['Finance costs', 'Accruals (interest payable)'], note: 'Finance cost — to‘lovdan qat’i nazar, butun yil uchun.' },
      { title: 'IAS 8 qisqacha', html: '<b>Change in accounting policy</b> (masalan, cost → revaluation, FIFO → AVCO) retrospektiv qo‘llaniladi. <b>Change in accounting estimate</b> (foydalanish muddati, zaxira foizi) — perspektiv. O‘tgan yillarning muhim xatolari retrospektiv tuzatiladi.' },
      { title: 'Tipik xatolar', items: ['Dividendlarni P&L da ko‘rsatish — ular SOCIE da.', '12 oyda qaytariladigan qismni ajratmay, butun kreditni non-current ga qo‘yish.', 'Over-provision ni balansdagi tax payable ga kiritish.', 'Revaluation surplus ni profit for the year da ko‘rsatish — bu OCI.', 'Distribution va administrative expenses ni adashtirish.'] },
      { html: 'Section B masalasida avval ishchi hisob-kitoblarni qiling (COS, amortizatsiya, zaxira, accruals, soliq), keyin jamilarni hisobot shabloniga o‘tkazing. Shunda xatoni topish osonroq.' },
    ],
    check: [
      { q: 'Kompaniya dividendlari qayerda ko‘rsatiladi?', o: ['SOCIE da', 'P&L da xarajat sifatida', 'OCI da', 'Faqat cash flow da'], ex: 'Bu foydani taqsimlash.' },
      { q: '$500,000 kredit yiliga $100,000 dan qaytariladi. Current liabilities da:', o: ['$100,000', '$500,000', '$400,000', '$0'], ex: '12 oydagi qismi.' },
      { q: 'Yil uchun revaluation surplus ko‘rsatiladi:', o: ['OCI da', 'Revenue da', 'P&L dagi other income da', 'Current liabilities da'], ex: 'Other comprehensive income.' },
    ],
  },

  de: {
    blocks: [
      { title: 'Balans tenglamasi', html: 'Hisobning asosi: <b>Assets = Capital + Liabilities</b>. Har qanday operatsiya kamida ikki moddani tenglik saqlanadigan qilib o‘zgartiradi. Masalan, dastgohni pulga sotib oldik: bir aktiv o‘sdi, boshqasi kamaydi. Kredit oldik: aktivlar va majburiyatlar bir xil summaga o‘sdi.' },
      { title: 'Debet va kredit', html: 'Har bir yozuvning <b>debeti</b> (hisobning chap tomoni) va <b>krediti</b> (o‘ng tomoni) bor va ular doim teng.<ul><li><b>Debet oshiradi:</b> aktivlar, xarajatlar, drawings.</li><li><b>Kredit oshiradi:</b> majburiyatlar, kapital, daromadlar.</li></ul>Eslatma DEAD CLIC: Debit — Expenses, Assets, Drawings; Credit — Liabilities, Income, Capital.' },
      { title: '$40,000 ga yuk mashinasi sotib olindi: $10,000 bankdan, qolgani kreditga', rows: ['Non-current assets (vehicle)', 'Bank', 'Other payables'], note: 'Murakkab yozuv: bitta debet, ikkita kredit.' },
      { title: '$2,000 ga tovar kreditga sotildi', rows: ['Receivables', 'Revenue'], note: 'Xaridor to‘laganda: Dr Bank / Cr Receivables.' },
      { title: 'Oy uchun Bank hisobini yopamiz', name: 'Bank', dr: ['Egasining hissasi', 'Xaridorlardan'], cr: ['Yetkazib beruvchilarga to‘lov', 'Ijara', 'Yakuniy qoldiq (c/d)'] },
      { title: 'Yil oxirida hisoblarni yopish', html: 'Daromad va xarajat hisoblari (<b>temporary</b>) yil oxirida P&L ga yopiladi: ularning qoldig‘i o‘tkaziladi va yil noldan boshlanadi. Aktiv, majburiyat va kapital hisoblari qoldig‘ini keyingi yilga o‘tkazadi (balance b/d).' },
      { title: 'Misol: yozuv tomonidagi xato', html: 'Xaridor avval yozilgan kreditga sotuv uchun $2,000 to‘ladi, lekin buxgalter Dr Bank / Cr Revenue deb yozdi. Tushum ikkinchi marta hisobga olindi (2,000 ga oshirilgan), debitorlik qarzi esa kamaytirilmadi (2,000 ga oshirilgan). Cr Receivables kerak edi.' },
      { title: 'Tipik xatolar', items: ['Debet doim «yaxshi», kredit esa «yomon» deb hisoblash.', 'Asosiy aktiv sotuvini revenue deb yozish — bu chiqib ketishdan foyda.', 'Sales returns — debet hisob ekanini unutish.', 'Egasining shaxsiy xarajatlarini biznes xarajatlari sifatida yuritish.', 'Purchases qoldig‘ini keyingi yilga o‘tkazish.'] },
      { html: 'Yozuvdan oldin so‘rang: «Qaysi ikki modda va qaysi tomonga o‘zgaradi?» Keyin qoidani qo‘llang: aktiv yoki xarajat o‘sishi — debet; majburiyat, kapital yoki daromad o‘sishi — kredit.' },
    ],
    check: [
      { q: 'Assets $120,000, liabilities $45,000. Capital?', o: ['$75,000', '$165,000', '$45,000', '$120,000'], ex: '120 − 45.' },
      { q: 'Yetkazib beruvchiga bankdan to‘lov:', o: ['Dr Payables / Cr Bank', 'Dr Bank / Cr Payables', 'Dr Purchases / Cr Bank', 'Dr Payables / Cr Purchases'], ex: 'Qarz ham, pul ham kamayadi.' },
      { q: 'Qaysi qoldiq odatda debet?', o: ['Drawings', 'Capital', 'Revenue', 'Payables'], ex: 'DEAD.' },
    ],
  },

  ppe: {
    blocks: [
      { title: 'PPE nima', html: '<b>Property, plant and equipment</b> (IAS 16) — bir davrdan ortiq ishlatiladigan moddiy aktivlar: binolar, dastgohlar, transport, mebel. <b>Cost</b> bo‘yicha tan olinadi, so‘ng foydali xizmat muddati davomida amortizatsiya qilinadi. Yer odatda amortizatsiya qilinmaydi.' },
      { title: 'Cost ga nima kiradi', html: 'Kiradi: xarid narxi (trade discount ayirilgan holda), bojlar, qaytarilmaydigan soliqlar, yetkazish, maydonni tayyorlash, o‘rnatish, sinov, professional haq (arxitektor, muhandis).<br>Kirmaydi: xodimlarni o‘qitish, umumiy ma’muriy xarajatlar, holatni shunchaki saqlab turadigan ta’mir (revenue expenditure).' },
      { title: 'Straight line', f: '(Cost − Residual value) / Useful life', calc: '(50,000 − 5,000) / 5 = yiliga <b>9,000</b>' },
      { title: 'Reducing balance', f: 'Yil boshidagi carrying amount × %', calc: 'Cost 50,000, 20%: 1-yil — 10,000 (CA 40,000); 2-yil — 20% × 40,000 = <b>8,000</b>' },
      { title: 'Misol: yil o‘rtasida xarid', html: '$60,000 lik dastgoh 1-aprelda sotib olingan, 10% straight line, amortizatsiya oylik. Yil 31-dekabrgacha.<br>60,000 × 10% × 9/12 = <b>$4,500</b>. Agar siyosat «xarid yilida to‘liq yil» bo‘lsa — 6,000.' },
      { title: 'Yil uchun amortizatsiya', rows: ['Depreciation expense', 'Accumulated depreciation'], note: 'Balansda: cost − accumulated depreciation = carrying amount.' },
      { title: 'Baholarning o‘zgarishi', html: 'Agar foydalanish muddati yoki residual value qayta ko‘rib chiqilsa, bu <b>change in accounting estimate</b>: o‘tgan yillar qayta hisoblanmaydi. Yangi amortizatsiya joriy CA dan qolgan muddatga hisoblanadi.<br>Misol: CA $36,000, 4 yil qoldi (6 yil edi) → 36,000 / 4 = yiliga <b>9,000</b>.' },
      { title: 'Dastgoh sotuvi: cost 60,000, amortizatsiya 45,000, 12,000 ga sotildi', name: 'Disposal account', dr: ['Cost'], cr: ['Accumulated depreciation', 'Proceeds', 'Loss on disposal'] },
      { title: 'Tipik xatolar', items: ['Xodimlarni o‘qitishni cost ga kiritish.', 'Yerni amortizatsiya qilish.', 'Reducing balance da foizni CA dan emas, cost dan olish.', 'Foydalanish muddati o‘zgarganda o‘tgan yillarni qayta hisoblash.', 'Chiqib ketishdan foydani proceeds − cost deb hisoblash.'] },
      { html: 'Masalada xarid va sotuv yilida amortizatsiya qanday hisoblanishiga doim qarang: oylik yoki to‘liq yil. Bu shartdagi bir qator, lekin javobni o‘zgartiradi.' },
    ],
    check: [
      { q: 'Cost $80,000, residual $8,000, muddat 6 yil. Yiliga straight line?', o: ['$12,000', '$13,333', '$14,667', '$10,000'], ex: '72,000/6.' },
      { q: 'Reducing balance 25%, cost $40,000. 2-yil uchun amortizatsiya?', o: ['$7,500', '$10,000', '$5,000', '$8,750'], ex: '25% × 30,000.' },
      { q: 'Dastgoh cost iga nima KIRMAYDI?', o: ['Xodimlarni o‘qitish', 'Yetkazish', 'O‘rnatish', 'Boj'], ex: 'Davr xarajati.' },
    ],
  },

  bpe: {
    blocks: [
      { title: 'Operatsiyaning hisobdagi yo‘li', html: '<ol><li><b>Hujjat</b>: hisob-faktura (invoice), credit note, debit note, goods received note, remittance advice, petty cash voucher.</li><li><b>Book of prime entry</b>: operatsiyalar avval birlamchi yozuv kitoblariga — ro‘yxat bilan, turi bo‘yicha yoziladi.</li><li><b>Ledger</b>: kitoblar jamilari bosh kitobga (nominal ledger), alohida summalar esa xaridor va yetkazib beruvchilarning shaxsiy hisoblariga o‘tkaziladi.</li><li><b>Trial balance</b> va hisobot.</li></ol>' },
      { title: 'Birlamchi yozuv kitoblari', html: '<ul><li><b>Sales day book</b> — kreditga sotuvlar (xaridorlarga hisob-fakturalar bo‘yicha).</li><li><b>Purchase day book</b> — kreditga xaridlar.</li><li><b>Sales returns day book</b> va <b>purchase returns day book</b> — qaytarishlar (credit notes bo‘yicha).</li><li><b>Cash book</b> — pul tushumlari va to‘lovlari.</li><li><b>Petty cash book</b> — mayda naqd xarajatlar.</li><li><b>Journal</b> — barcha nostandart narsalar: xatolarni tuzatish, amortizatsiya, zaxiralar, asosiy vositani kreditga xarid qilish, hisoblarni yopish.</li></ul>' },
      { title: 'Hujjatlar', html: '<b>Invoice</b> — sotuvchining hisob-fakturasi. <b>Credit note</b> — sotuvchi xaridor qarzini kamaytiradi (qaytarish, brak). <b>Debit note</b> — xaridor yetkazib beruvchidan credit note so‘raydi. <b>Goods received note</b> — tovar olinganini tasdiqlaydi. <b>Remittance advice</b> — to‘lovga ilova qilinadi va qaysi hisob-fakturalar to‘langanini aytadi.<br>Buyurtma, GRN va hisob-fakturani solishtirish (<b>three-way match</b>) yetkazilmagan tovar uchun to‘lashdan himoya qiladi.' },
      { title: 'Oy uchun purchase day book jamini o‘tkazish', rows: ['Purchases', 'Sales tax (input tax)', 'Payables control'], note: 'Har bir yetkazib beruvchi bo‘yicha alohida summalar payables ledger dagi shaxsiy hisoblarga ham boradi.' },
      { title: 'Yetkazib beruvchidan $600 lik credit note olindi', rows: ['Payables control', 'Purchase returns'], note: 'Purchase returns day book orqali yoziladi.' },
      { title: 'Misol: qaysi kitobga?', html: 'Kreditga sotuv → sales day book. Yetkazib beruvchiga to‘lov → cash book. Amortizatsiya hisoblash → journal. Dastgohni kreditga xarid qilish → journal. Xaridor tovarni qaytardi → sales returns day book. $15 lik taksi → petty cash book.' },
      { title: 'Tipik xatolar', items: ['Credit note va debit note ni adashtirish: debit note ni xaridor yozadi.', 'Kreditga sotuvni cash book ga yozish.', 'Amortizatsiyani journal orqali yozmaslik.', 'Control account bo‘lganda ledger dagi shaxsiy hisoblarni ikki tomonlama yozuvning qismi deb hisoblash.', 'Purchase day book ni o‘tkazishda input tax ni unutish.'] },
      { html: 'Ikki savol bering: «Pul harakati bormi?» (ha → cash book) va «Uchinchi tomondan hujjat bormi?» (yo‘q → journal).' },
    ],
    check: [
      { q: 'Amortizatsiya qaysi kitobga yoziladi?', o: ['Journal', 'Cash book', 'Purchase day book', 'Petty cash book'], ex: 'Nostandart yozuv.' },
      { q: 'Debit note ni yuboradi:', o: ['Xaridor yetkazib beruvchiga', 'Yetkazib beruvchi xaridorga', 'Bank', 'Auditor'], ex: 'Credit note so‘rash.' },
      { q: 'Purchase day book jami: net $40,000, soliq $8,000. Payables control krediti?', o: ['$48,000', '$40,000', '$8,000', '$32,000'], ex: 'Gross.' },
    ],
  },

  cf: {
    blocks: [
      { title: 'Conceptual Framework', html: '<b>Conceptual Framework</b> — IASB standartlarni quradigan asos. U standart emas va IFRS ni bekor qilmaydi, lekin qoidalar nega shunday ekanini tushunishga va standart bo‘lmagan masalalarni hal qilishga yordam beradi.<br>Umumiy maqsadli hisobotning maqsadi — mavjud va potensial investorlar, kreditorlar va qarz beruvchilarga kompaniya resurslari haqida qarorlar uchun <b>foydali</b> ma’lumot berish.' },
      { title: 'Fundamental xususiyatlar', html: '<b>Relevance</b> — ma’lumot qarorlarga ta’sir qiladi (predictive va confirmatory value). Uning jihati — <b>materiality</b>: tushirib qoldirish yoki buzib ko‘rsatish qarorlarga ta’sir qilishi mumkin; chegara kompaniyaga bog‘liq, yagona raqam yo‘q.<br><b>Faithful representation</b> — to‘liq (complete), neytral (neutral), xatosiz (free from error). Bunga <b>substance over form</b> ham kiradi: yuridik shaklni emas, iqtisodiy mohiyatni aks ettiramiz. Prudence (mulohazalarda ehtiyotkorlik) neytrallikni qo‘llab-quvvatlaydi, lekin ataylab kamaytirishga ruxsat bermaydi.' },
      { title: 'Kuchaytiruvchi xususiyatlar', html: '<ul><li><b>Comparability</b> — davrlar va kompaniyalarni solishtirish mumkin; bir xil narsa bir xil, turlisi — turlicha ko‘rinadi.</li><li><b>Verifiability</b> — mustaqil kuzatuvchilar o‘xshash xulosaga keladi.</li><li><b>Timeliness</b> — ma’lumot o‘z vaqtida.</li><li><b>Understandability</b> — oqilona bilimga ega foydalanuvchi uchun tushunarli.</li></ul>' },
      { title: 'Hisobot elementlari', html: '<b>Asset</b> — o‘tgan voqealar natijasida kompaniya tomonidan <b>nazorat qilinadigan</b> present economic resource.<br><b>Liability</b> — o‘tgan voqealar natijasida economic resource ni topshirish bo‘yicha present obligation.<br><b>Equity</b> — majburiyatlar ayirilgandan keyin aktivlardagi qoldiq ulush.<br><b>Income</b> va <b>expenses</b> — egalarning hissalari va ularga to‘lovlardan tashqari, equity ni o‘zgartiradigan aktiv yoki majburiyatlarning ko‘payishi va kamayishi.' },
      { title: 'Misol: substance over form', html: 'Kompaniya omborni bankka «sotadi» va undan foydalanishda davom etib, bir yildan keyin qimmatroqqa qaytarib sotib olish majburiyatini oladi. Yuridik jihatdan — sotuv. Mohiyatan — <b>ombor garovi ostidagi qarz</b>: ombor aktiv bo‘lib qoladi, olingan pul — majburiyat, narxdagi farq — foiz.' },
      { title: 'Going concern va accruals', html: '<b>Going concern</b> — asosiy taxmin: kompaniya yaqin kelajakda ishlaydi. Agar yo‘q bo‘lsa — hisobot <b>break-up basis</b> da tayyorlanadi.<br><b>Accruals</b> — operatsiyalar pul to‘langan paytda emas, ular yuz bergan davrda aks ettiriladi.<br>Baholash (measurement): historical cost va current value (fair value, value in use, current cost).' },
      { title: 'Tipik xatolar', items: ['Prudence ni fundamental xususiyat deb hisoblash.', 'Aktiv mulk bo‘lishini talab qilish — nazorat kerak.', 'Comparability ni bir xillik (uniformity) bilan adashtirish.', 'Materiality — foydaning qat’iy 5% i deb o‘ylash.', 'Timeliness ni faithful representation ning qismi deb hisoblash.'] },
      { html: 'Tuzilmani eslab qoling: 2 ta fundamental (relevance, faithful representation) + 4 ta kuchaytiruvchi (comparability, verifiability, timeliness, understandability). Savollar ko‘pincha xususiyat qaysi guruhga tegishli ekanini tekshiradi.' },
    ],
    check: [
      { q: 'Qaysi xususiyat kuchaytiruvchi?', o: ['Timeliness', 'Relevance', 'Faithful representation', 'Materiality'], ex: 'Enhancing.' },
      { q: 'Framework bo‘yicha aktiv bo‘lishi kerak:', o: ['Kompaniya nazoratida', 'Kompaniya mulkida', 'Moddiy', 'To‘langan'], ex: 'Controlled.' },
      { q: 'Nazoratni saqlagan holda omborni butun xizmat muddatiga ijaraga olish — misol:', o: ['Substance over form', 'Going concern', 'Timeliness', 'Consistency'], ex: 'Mohiyat shakldan muhimroq.' },
    ],
  },

  ctx: {
    blocks: [
      { title: 'Moliyaviy hisobot nima uchun kerak', html: 'Moliyaviy hisobot tashqi foydalanuvchilarga kompaniyaning <b>moliyaviy holati</b> (balans), <b>natijasi</b> (foyda) va <b>pul</b> qanday harakatlangani haqida aytadi. Uning asosiy foydalanuvchilari — mavjud va potensial <b>investorlar, kreditorlar va qarz beruvchilar</b>. Rahbariyat asosiy foydalanuvchi hisoblanmaydi: u ma’lumotni kompaniya ichida oladi.' },
      { title: 'Foydalanuvchilar va ularning manfaatlari', html: '<ul><li><b>Investorlar</b> — rentabellik, dividendlar, qiymat o‘sishi.</li><li><b>Banklar va qarz beruvchilar</b> — kredit va foizlarni qaytarish qobiliyati.</li><li><b>Yetkazib beruvchilar</b> — o‘z vaqtida to‘lanadimi.</li><li><b>Xaridorlar</b> — kompaniya ishlashda davom etadimi (kafolatlar, yetkazib berish).</li><li><b>Xodimlar</b> — barqarorlik, ish haqi.</li><li><b>Davlat va soliq organlari</b> — soliqlar, statistika.</li><li><b>Jamiyat</b> — mahalliy iqtisodiyot va muhitga ta’sir.</li></ul>' },
      { title: 'Biznes shakllari', html: '<b>Sole trader</b> — bitta egasi, cheklanmagan javobgarlik, yuridik jihatdan ajratilmagan (lekin hisobda ajratilgan — business entity concept).<br><b>Partnership</b> — bir nechta egasi.<br><b>Limited liability company</b> — alohida yuridik shaxs, o‘z nomidan sudlasha oladi, aksiyadorlar faqat kiritgan mablag‘i bilan javob beradi, hisob yuritishi va hisobotni e’lon qilishi shart.' },
      { title: 'Hisobot uchun kim javob beradi', html: 'Kompaniya hisobotini <b>direktorlar</b> tayyorlaydi va imzolaydi. <b>Tashqi auditor</b> uni tayyorlamaydi, balki u <b>true and fair view</b> berishi haqida oqilona (mutlaq emas) ishonch bilan fikr bildiradi. True and fair — tsentgacha aniqlik emas, muhim buzilishlarning yo‘qligi.' },
      { title: 'Corporate governance', html: '<b>Corporate governance</b> — kompaniyani boshqarish va nazorat qilish tizimi. Direktorlar aksiyadorlar oldida javob beradi. <b>Audit committee</b> (odatda mustaqil non-executive directors) hisobot tayyorlanishi, ichki nazorat va tashqi auditorlar ishini kuzatib boradi.' },
      { title: 'Qoidalarni kim belgilaydi', html: '<b>IFRS Foundation</b> — kuzatuvchi tashkilot. Uning tarkibiga kiradi:<ul><li><b>IASB</b> — IFRS standartlarini ishlab chiqadi va chiqaradi;</li><li><b>IFRS Interpretations Committee</b> — tushuntirishlar (IFRIC) chiqaradi;</li><li><b>IFRS Advisory Council</b> — maslahat beradi, lekin hech narsa chiqarmaydi.</li></ul>' },
      { title: 'Misol: financial va management accounting', html: '<b>Financial accounting</b> — tashqi foydalanuvchilar uchun, standartlar (IFRS) bo‘yicha, o‘tgan davr uchun, kompaniyalar uchun majburiy.<br><b>Management accounting</b> — rahbariyat uchun, shakli erkin, ko‘pincha prognoz va byudjetlar, standartlar bilan tartibga solinmaydi. Ishlab chiqarish byudjeti — management accounting, IAS 1 to‘plamiga kirmaydi.' },
      { title: 'Tipik xatolar', items: ['Hisobotni auditor tayyorlaydi deb hisoblash.', 'Auditor xatolar yo‘qligiga kafolat beradi deb o‘ylash.', 'Rahbariyatni umumiy maqsadli hisobotning asosiy foydalanuvchisi deb atash.', 'Interpretatsiyalarni chiqarishni Advisory Council ga nisbat berish.', 'Sole trader hisobda egasidan ajratilmagan deb hisoblash.'] },
      { html: 'Foydalanuvchilar haqidagi savollarda «kim → qanday qaror» bog‘lanishini qidiring. Bank kredit haqida qaror qiladi → likvidlik va to‘lov qobiliyati; investor aksiya sotib olish haqida qaror qiladi → foyda va o‘sish.' },
    ],
    check: [
      { q: 'Kompaniya hisobotini tayyorlash uchun kim javob beradi?', o: ['Direktorlar', 'Auditorlar', 'Aksiyadorlar', 'IASB'], ex: 'Auditor fikr bildiradi.' },
      { q: 'IFRIC interpretatsiyalarini chiqaradi:', o: ['IFRS Interpretations Committee', 'IFRS Advisory Council', 'IASB', 'Auditorlar'], ex: 'Advisory Council faqat maslahat beradi.' },
      { q: 'Auditor beradi:', o: ['Reasonable assurance', 'Absolute assurance', 'Xatolar yo‘qligiga kafolat', 'Soliq deklaratsiyasi'], ex: 'Oqilona ishonch.' },
    ],
  },
};
