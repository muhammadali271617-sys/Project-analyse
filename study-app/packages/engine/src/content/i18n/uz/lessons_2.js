// O‘zbekcha darslar, 2-to‘plam: ias10, acc, err, inv, cap, int, cons, bank. Bloklar va savollar rus darslari bilan indeks bo‘yicha mos.
export default {
  ias10: {
    blocks: [
      { title: 'IAS 10 nima haqida', html: 'Hisobot sanasi (masalan, 31-dekabr) va direktorlar hisobotni tasdiqlaydigan sana (masalan, 20-mart) orasida vaqt o‘tadi. Bu vaqtda nimadir yuz beradi. <b>IAS 10</b> bilan nima qilishni hal qiladi: raqamlarni tuzatish yoki faqat izohlarda aytib o‘tish.<br>Faqat hisobotning <b>tasdiqlanish sanasigacha</b> bo‘lgan voqealar ko‘riladi.' },
      { title: 'Adjusting events', html: '<b>Adjusting event</b> hisobot sanasida <b>allaqachon mavjud bo‘lgan</b> sharoitlar haqida yangi ma’lumot beradi. Hisobot raqamlari <b>tuzatiladi</b>.<br>Misollar:<ul><li>hisobot sanasida qarzi bo‘lgan xaridorning bankrot bo‘lishi;</li><li>sanadan keyin zaxiralarning cost dan past narxda sotilishi (sanadagi NRV ni tasdiqlaydi);</li><li>sanagacha boshlangan da’vo bo‘yicha sud qarori;</li><li>sanagacha sotib olingan aktiv narxining aniqlanishi;</li><li>hisobot yilidagi firibgarlik yoki xatoning aniqlanishi.</li></ul>' },
      { title: 'Non-adjusting events', html: '<b>Non-adjusting event</b> — sharoit hisobot sanasidan <b>keyin</b> paydo bo‘lgan. Raqamlar o‘zgarmaydi; voqea muhim bo‘lsa, izohlarda uning <b>mohiyati</b> va <b>moliyaviy ta’sirining bahosi</b> ochib beriladi (yoki baholab bo‘lmasligi aytiladi).<br>Misollar: sanadan keyingi yong‘in yoki suv toshqini, investitsiyalar bozor qiymatining tushishi, aksiya chiqarish, boshqa kompaniyani sotib olish, qayta tuzilish e’loni, ish tashlash, sanadan keyin e’lon qilingan dividendlar.' },
      { title: 'Ikki alohida holat', html: '<ol><li>Hisobot sanasidan keyin e’lon qilingan <b>dividendlar</b> shu sanada majburiyat emas — faqat ochib beriladi.</li><li><b>Going concern</b>: agar sanadan keyin kompaniya faoliyatini davom ettira olmasligi aniq bo‘lsa, sabab sanadan keyin paydo bo‘lgan bo‘lsa ham, hisobotni going concern asosida tayyorlash <b>mumkin emas</b>.</li></ol>' },
      { title: 'Misol: foydani tuzatamiz', html: 'Draft profit $500,000. Tasdiqlashdan oldin ma’lum bo‘ldi:<ol><li>31.12 da $12,000 qarzi bo‘lgan xaridor bankrot bo‘ldi → adjusting: −12,000;</li><li>cost bo‘yicha $30,000 lik zaxiralar yanvarda $22,000 ga sotildi → adjusting: −8,000;</li><li>fevraldagi yong‘in $40,000 lik zaxiralarni yo‘q qildi → non-adjusting, ochib berish;</li><li>$50,000 dividend e’lon qilindi → majburiyat emas, ochib berish.</li></ol>Tuzatilgan foyda = 500,000 − 12,000 − 8,000 = <b>$480,000</b>.' },
      { title: 'Xaridorning bankrotligi (adjusting)', rows: ['Irrecoverable debts expense', 'Receivables'], note: 'Qarz hisobot sanasidayoq yomon edi — hisobot yilida hisobdan chiqaramiz.' },
      { title: 'Misol: da’vo', html: 'Da’vo noyabrda berilgan, 31.12 da provision $20,000. Fevralda sud $35,000 to‘lashni buyurdi. Bu adjusting: provision 15,000 ga oshiriladi, foyda −15,000.<br>Agar da’vo yanvardagi voqea uchun fevralda berilganida — non-adjusting bo‘lardi.' },
      { title: 'Tipik xatolar', items: ['Sanadan keyin e’lon qilingan dividendlarni majburiyat sifatida tan olish.', 'Sanadan keyingi yong‘in yoki bozor tushishi sababli raqamlarni tuzatish.', '<b>Sharoit</b> qachon paydo bo‘lganiga emas, voqea sanasiga qarash.', 'Going concern bo‘yicha alohida qoidani unutish.', 'Hisobot tasdiqlangan sanadan keyingi voqealarni ko‘rib chiqish.'] },
      { html: 'Bitta savol bering: «Bu sharoit hisobot sanasida mavjud edimi?» Ha → adjusting. Yo‘q → non-adjusting, muhim bo‘lsa ochib berish.' },
    ],
    check: [
      { q: 'Hisobot sanasidan keyin hisobot yilidagi firibgarlik aniqlandi. Bu:', o: ['Adjusting event', 'Non-adjusting event', 'IAS 10 voqeasi emas', 'Contingent asset'], ex: 'Hisobot yilidagi xatolar va firibgarlik — adjusting.' },
      { q: 'Hisobot sanasidan keyin suv toshqini omborni yo‘q qildi. Bu:', o: ['Non-adjusting — ochib berish', 'Adjusting — zaxiralarni hisobdan chiqarish', 'Provision', 'Hech narsa'], ex: 'Sharoit sanadan keyin paydo bo‘lgan.' },
      { q: 'Draft profit $200,000. Cost i $10,000 bo‘lgan zaxiralar sanadan keyin $7,000 ga sotildi. Foyda?', o: ['$197,000', '$190,000', '$200,000', '$193,000'], ex: 'NRV gacha 3,000 hisobdan chiqarish.' },
      { q: 'Hisobot sanasidan keyin e’lon qilingan dividendlar:', o: ['Ochib beriladi, lekin tan olinmaydi', 'Majburiyat sifatida tan olinadi', 'Foydani kamaytiradi', 'Tilga olinmaydi'], ex: 'Sanada majburiyat bo‘lmagan.' },
    ],
  },

  acc: {
    blocks: [
      { title: 'Hisoblash tamoyili', html: '<b>Accruals basis</b> bo‘yicha daromad va xarajatlar to‘lov paytiga emas, ular <b>yuzaga kelgan</b> davrga tegishli. Shuning uchun yil oxirida bank orqali «noto‘g‘ri» davrda o‘tgan summalarni tuzatish kerak.' },
      { title: 'To‘rt xil tuzatish', html: '<ul><li><b>Accrued expense</b> (accrual) — xarajat yuzaga kelgan, lekin to‘lanmagan: dekabr elektr energiyasi, hisob-faktura yanvarda keladi. Majburiyat.</li><li><b>Prepayment</b> — keyingi davr uchun oldindan to‘langan: yanvar–sentabr ijarasi. Aktiv.</li><li><b>Accrued income</b> — daromad topilgan, lekin olinmagan: depozit bo‘yicha dekabr foizlari. Aktiv.</li><li><b>Deferred income</b> — kelgusi davr uchun pul oldindan olingan: ijarachidan oldindan olingan ijara. Majburiyat.</li></ul>' },
      { title: 'Yil uchun xarajat', f: 'Xarajat = To‘langan − boshlang‘ich accrual + yakuniy accrual + boshlang‘ich prepayment − yakuniy prepayment', calc: 'To‘langan 14,000; boshlang‘ich prepayment 1,000; yakuniy prepayment 1,500 → 14,000 + 1,000 − 1,500 = <b>13,500</b>' },
      { title: 'Yil uchun ijara hisobi', name: 'Rent expense', dr: ['Boshlang‘ich prepayment (b/d)', 'Bank — to‘langan'], cr: ['P&L — yil xarajati', 'Yakuniy prepayment (c/d)'] },
      { title: 'Misol: yil o‘rtasidan sug‘urta', html: 'Yil 31-dekabrgacha. Boshida prepayment $600. 1-aprelda bir yil oldinga $3,000 to‘landi.<br>Yakuniy prepayment: 3,000 × 3/12 = 750 (keyingi yilning yanvar–marti).<br>Xarajat: 600 + 3,000 − 750 = <b>$2,850</b>.' },
      { title: 'Yil oxirida $700 elektr energiyasini hisoblaymiz', rows: ['Electricity expense', 'Accruals'], note: 'Yil xarajati oshadi, balansda current liability paydo bo‘ladi.' },
      { title: 'Dekabr uchun $2,000 komissiya yanvarda keladi', rows: ['Accrued income', 'Commission income'], note: 'Daromad topilgan — tan olamiz, accrued income aktivi.' },
      { title: 'Xatolarning ta’siri', html: 'Accrual unutilgan → xarajat kam → foyda <b>oshirilgan</b>, majburiyatlar kam.<br>Prepayment unutilgan → xarajat ko‘p → foyda <b>kamaytirilgan</b>, aktivlar kam.<br>$500 prepayment accrual sifatida yozilgan → xarajatga −500 o‘rniga +500 yozilgan → foyda <b>$1,000</b> ga kam.' },
      { title: 'Tipik xatolar', items: ['Accrued income (aktiv) va deferred income (majburiyat)ni adashtirish.', 'Boshlang‘ich qoldiqlarni unutish: boshlang‘ich accrual yil xarajatini kamaytiradi.', 'Prepayment oylarini noto‘g‘ri sanadan hisoblash.', 'Prepayment ni majburiyat sifatida ko‘rsatish.', 'Yil xarajatini to‘lov belgilaydi deb hisoblash.'] },
      { html: 'Xarajatning T-hisobini chizing: boshlang‘ich qoldiqlar, to‘lovlar, yakuniy qoldiqlar — P&L dagi xarajat esa balanslovchi raqam bo‘ladi. Imtihonda eng ishonchli usul.' },
    ],
    check: [
      { q: 'To‘langan $9,000, boshlang‘ich accrual $500, yakuniy accrual $800. Xarajat?', o: ['$9,300', '$8,700', '$10,300', '$9,000'], ex: '9,000 − 500 + 800.' },
      { q: 'Ijarachidan oldindan olingan ijara — bu:', o: ['Deferred income (majburiyat)', 'Accrued income (aktiv)', 'Prepayment', 'Revenue'], ex: 'Oldindan olingan.' },
      { q: 'Bir yillik $6,000 ijara 1-oktabrda to‘langan, yil 31.12 gacha. Prepayment?', o: ['$4,500', '$1,500', '$6,000', '$0'], ex: 'Keyingi yilning 9 oyi.' },
      { q: 'Accrual hisoblanmay qoldi. Foyda:', o: ['Oshirilgan', 'Kamaytirilgan', 'To‘g‘ri', 'Summaga bog‘liq'], ex: 'Xarajat tan olinmagan.' },
    ],
  },

  err: {
    blocks: [
      { title: 'Xatolarning ikki turi', html: 'Xatolar:<ul><li>TB tengligini <b>buzmaydigan</b>: omission, commission, principle, original entry, reversal, compensating;</li><li>tenglikni <b>buzadigan</b>: yozuvning faqat bir tomoni, debet va kreditda turli summalar, qoldiq ko‘chirilmagan yoki noto‘g‘ri tomonda, qo‘shishdagi xato.</li></ul>Ikkinchi tur uchun TB farqi vaqtincha <b>suspense account</b> ga qo‘yiladi.' },
      { title: 'Qanday tuzatish: uch qadam', html: '<ol><li>Nima <b>qilingan</b> (haqiqiy yozuv).</li><li>Nima <b>qilinishi kerak edi</b> (to‘g‘ri yozuv).</li><li>Tuzatish = farq. Agar xato faqat bir tomonga ta’sir qilgan bo‘lsa — tuzatishning ikkinchi tomoni suspense ga boradi.</li></ol>' },
      { title: 'Misol: suspense siz xato', html: '$5,000 lik dastgoh xaridi Dr Repairs / Cr Bank deb yozilgan.<br>Kerak: Dr PPE / Cr Bank. Tuzatish: <b>Dr PPE 5,000 / Cr Repairs 5,000</b>. TB avval ham teng edi, suspense kerak emas. Foyda 5,000 ga oshadi (agar amortizatsiya hisoblansa, undan minus).' },
      { title: 'Dastgohni tuzatish', rows: ['PPE', 'Repairs expense'], note: 'Error of principle: hisob turi noto‘g‘ri.' },
      { title: 'Misol: suspense bilan xatolar', html: 'TB: debet kreditdan $780 kam, farq suspense ga qo‘yilgan (Dr 780). Topildi:<ol><li>$4,750 lik sotuv receivables ga $4,570 deb yozilgan → 180 debet yetishmaydi;</li><li>$600 ijara to‘lovi faqat Bank da (Cr) yozilgan → 600 debet yetishmaydi.</li></ol>Tuzatishlar: Dr Receivables 180 / Cr Suspense 180; Dr Rent 600 / Cr Suspense 600. Suspense nolga tushadi. Foyda 600 ga kamayadi (ijara xarajati).' },
      { title: 'Tuzatishlardan keyin suspense account', name: 'Suspense account', dr: ['TB farqi'], cr: ['Receivables', 'Rent expense'] },
      { title: '$300 discount allowed debet o‘rniga kreditga yozilgan', rows: ['Discount allowed', 'Suspense'], note: 'Xato 300 kreditni olib tashlaymiz va kerakli 300 debetni qo‘yamiz — jami 600.' },
      { title: 'Foydaga ta’siri', f: 'Tuzatilgan foyda = Draft profit ± P&L hisoblari bo‘yicha tuzatishlar', calc: '50,000 − 600 (ijara) + 5,000 (repairs dan dastgoh) = <b>54,400</b>' },
      { title: 'Tipik xatolar', items: ['TB ni buzmagan xatoning tuzatishini suspense ga qo‘yish.', 'Xato tomonda bo‘lsa, bir summaga tuzatish — ikki baravari kerak.', 'Balans hisoblarining tuzatishlari foydani o‘zgartirmasligini unutish.', 'Commission (bir xil hisob turi) va principle (boshqa tur)ni adashtirish.', 'Suspense da qoldiq qoldirish.'] },
      { html: 'Har bir xato uchun yozing: «edi», «bo‘lishi kerak», «tuzatish». Barcha tuzatishlardan keyin suspense nolga tengligini tekshiring va qaysi qatorlar P&L ga ta’sir qilganini alohida hisoblang.' },
    ],
    check: [
      { q: 'Yetkazib beruvchiga to‘lov boshqa yetkazib beruvchining hisobiga yozilgan. Bu:', o: ['Error of commission', 'Error of principle', 'Error of omission', 'TB ni buzadigan xato'], ex: 'Hisob turi bir xil, hisob boshqa.' },
      { q: '$2,000 lik sotuv Dr Receivables 2,000 / Cr Revenue 200 deb yozilgan. Suspense?', o: ['$1,800 Cr', '$1,800 Dr', '$2,000 Cr', '$200 Dr'], ex: 'Debet 1,800 ga ko‘p.' },
      { q: 'Uskuna xaridi repairs ga yozilgan. Foydaning tuzatilishi (amortizatsiyasiz)?', o: ['Foyda oshadi', 'Foyda kamayadi', 'O‘zgarmaydi', 'Suspense kerak'], ex: 'Xarajatni olib tashlaymiz.' },
    ],
  },

  inv: {
    blocks: [
      { title: 'IAS 2 ning asosiy qoidasi', html: 'Zaxiralar ikki summaning <b>kichigi</b> bo‘yicha baholanadi: <b>cost</b> yoki <b>NRV</b> (net realisable value). Taqqoslash jami bo‘yicha emas, har bir pozitsiya (yoki o‘xshash guruhlar) bo‘yicha alohida qilinadi.' },
      { title: 'Cost ga nima kiradi', html: 'Kiradi: xarid narxi, import bojlari, omborgacha yetkazish (carriage inwards), qayta ishlash xarajatlari, normal quvvat bo‘yicha ishlab chiqarish ustama xarajatlari.<br>Kirmaydi: sotish xarajatlari, me’yordan ortiq yo‘qotishlar (abnormal wastage), tayyor mahsulotni saqlash, ma’muriy ustama xarajatlar.' },
      { title: 'NRV', f: 'NRV = Kutilayotgan sotish narxi − yakunlash xarajatlari − sotish xarajatlari', calc: 'Cost 5,000; narx 4,000; yakunlash 600 → NRV 3,400 → hisobdan chiqarish <b>1,600</b>' },
      { title: 'FIFO va AVCO', html: '<b>FIFO</b> — birinchi sotib olingan birinchi sotiladi; qoldiq — oxirgi narxlarda.<br><b>AVCO</b> — o‘rtacha tortilgan narx. Narxlar o‘sganda FIFO <b>kattaroq</b> zaxira qoldig‘i va <b>kattaroq</b> foyda beradi. IFRS bo‘yicha LIFO taqiqlangan.' },
      { title: 'Misol: FIFO va AVCO', html: '$10 dan 100 dona, keyin $13 dan 200 dona sotib olindi. 150 dona sotildi.<br><b>FIFO:</b> oxirgi 150 dona $13 dan qoldi = <b>$1,950</b>; COS = 1,000 + 2,600 − 1,950 = $1,650.<br><b>AVCO (davr uchun):</b> o‘rtacha (1,000 + 2,600)/300 = $12; qoldiq 150 × 12 = <b>$1,800</b>; COS = $1,800.' },
      { title: 'Cost of sales', f: 'COS = Opening inventory + Purchases + Carriage inwards − Purchase returns − Closing inventory', calc: '8,000 + 50,000 + 1,000 − 2,000 − 10,000 = <b>47,000</b>' },
      { title: 'Yakuniy zaxiralar $10,000', rows: ['Inventory (SOFP)', 'Cost of sales'], note: 'Keyingi yil 10,000 opening inventory bilan boshlanadi: Dr Cost of sales / Cr Inventory.' },
      { title: 'Misol: zaxiralardagi xato', html: '20X5 closing inventory $6,000 ga oshirilgan. 20X5 foydasi 6,000 ga oshirilgan. Lekin 20X6 opening inventory ham oshirilgan → 20X6 COS yuqori → 20X6 foydasi 6,000 ga <b>kamaytirilgan</b>. Ikki yilda xato o‘zini qoplaydi.' },
      { title: 'Misol: sanadan keyingi inventarizatsiya', html: '3-yanvardagi sanoq: $45,000. 1–3-yanvarda cost i $2,000 bo‘lgan tovar sotildi va $1,500 lik xarid qabul qilindi.<br>31.12 dagi zaxiralar = 45,000 + 2,000 − 1,500 = <b>$45,500</b>.' },
      { title: 'Tipik xatolar', items: ['Cost va NRV ni barcha zaxiralar jami bo‘yicha taqqoslash.', 'Sotish xarajatlarini cost ga kiritish.', 'Narxlar o‘sganda FIFO kamroq foyda beradi deb hisoblash.', 'Closing dagi xato keyingi yilga qanday o‘tishini hisobga olmaslik.', 'NRV uchun yakunlash xarajatlarini ayirishni unutish.'] },
      { html: 'Har bir pozitsiya uchun ikki ustun yozing — cost va NRV — va kichigini oling. «Kichigi» ustunining jami zaxiralar qiymati bo‘ladi.' },
    ],
    check: [
      { q: 'Cost $800, sotish narxi $900, sotish xarajatlari $150. Baho?', o: ['$750', '$800', '$900', '$650'], ex: 'NRV 750 < 800.' },
      { q: 'Narxlar o‘sganda kattaroq closing inventory beradi:', o: ['FIFO', 'AVCO', 'Bir xil', 'NRV ga bog‘liq'], ex: 'Qoldiq yangi narxlarda.' },
      { q: 'Zaxiralar cost iga nima KIRMAYDI?', o: ['Sotish xarajatlari', 'Import boji', 'Carriage inwards', 'Xarid narxi'], ex: 'Selling costs — xarajat.' },
      { q: 'Opening 5,000, purchases 40,000, closing 7,000. COS?', o: ['$38,000', '$52,000', '$40,000', '$33,000'], ex: '5 + 40 − 7.' },
    ],
  },

  cap: {
    blocks: [
      { title: 'Aksiyadorlik kapitali', html: 'Kompaniya aksiyadorlar va kreditorlar tomonidan moliyalashtiriladi. Aksiyalarning <b>nominali</b> (nominal value) bor, masalan $0.50. Aksiyalar nominaldan qimmatroq chiqarilsa, nominal <b>share capital</b> ga, ortig‘i esa <b>share premium</b> ga boradi.<br><b>Ordinary shares</b> ovoz va direktorlar qarori bilan dividend beradi. <b>Irredeemable preference shares</b> — equity; <b>redeemable</b> — majburiyat (ularning dividendlari — finance cost).' },
      { title: 'Nominali $0.50 bo‘lgan 100,000 aksiyani $1.20 dan chiqarish', rows: ['Bank', 'Share capital', 'Share premium'], note: 'Share premium = 100,000 × (1.20 − 0.50).' },
      { title: 'Bonus issue va rights issue', html: '<b>Bonus issue</b> — mavjud aksiyadorlarga zaxiralar (odatda share premium) hisobidan bepul aksiyalar. Pul yo‘q, total equity o‘zgarmaydi.<br><b>Rights issue</b> — aksiyalar mavjud aksiyadorlarga ulushiga mutanosib, odatda bozordan arzonroq sotiladi. Pul tushadi.' },
      { title: '$1 lik 400,000 aksiyada 4 ga 1 bonus issue', rows: ['Share premium', 'Share capital'], note: 'Equity ichida ko‘chirish.' },
      { title: 'Misol: avval bonus, keyin rights', html: '$1 lik 800,000 aksiya bor edi. 4 ga 1 bonus → +200,000 → 1,000,000 aksiya. Keyin $2 dan 5 ga 1 rights → +200,000 aksiya, $400,000 olindi: share capital +200,000, share premium +200,000.<br>Keyingi share capital = <b>$1,200,000</b>.' },
      { title: 'Loan notes va foizlar', html: 'Loan notes — uzoq muddatli qarz. Foizlar to‘lovdan qat’i nazar, qarz mavjud bo‘lgan davr uchun hisoblanadi.<br>Misol: 10% li $200,000 loan notes 1-aprelda chiqarilgan, yil 31.12 gacha. Hisoblangan 200,000 × 10% × 9/12 = 15,000. To‘langan 10,000 → accrual <b>5,000</b>.' },
      { title: 'Foyda solig‘i', f: 'Tax expense = Joriy yil bahosi + o‘tgan yilning under-provision i − o‘tgan yilning over-provision i', calc: 'Baho 25,000; o‘tgan yil 20,000 baholangan, 18,500 to‘langan → over 1,500 → xarajat <b>23,500</b>; balansda tax payable 25,000' },
      { title: 'Dividendlar', html: 'Dividendlar xarajat emas, foydani taqsimlash. SOCIE da retained earnings ning kamayishi sifatida ko‘rsatiladi. Majburiyat dividend <b>e’lon qilinganda</b> (declared) paydo bo‘ladi. Share premium dan dividend to‘lash mumkin emas.' },
      { title: 'Tipik xatolar', items: ['Butun emissiyani share capital ga yozib, share premium ni unutish.', 'Bonus issue pul olib keladi deb hisoblash.', 'Redeemable preference shares ni equity ga kiritish.', 'Yil o‘rtasida chiqarilgan qarz bo‘yicha butun yil uchun foiz hisoblash.', 'Under-provision da soliq xarajatini kamaytirish.'] },
      { html: 'Aksiya chiqarish masalalarida doim toping: nechta yangi aksiya, nominal va narx. Share capital = aksiyalar × nominal, share premium = aksiyalar × (narx − nominal).' },
    ],
    check: [
      { q: 'Nominali $1 bo‘lgan 50,000 aksiya $1.80 dan chiqarildi. Share premium oshadi:', o: ['$40,000', '$50,000', '$90,000', '$0'], ex: '50,000 × 0.80.' },
      { q: 'Bonus issue total equity ga qanday ta’sir qiladi:', o: ['O‘zgartirmaydi', 'Oshiradi', 'Kamaytiradi', 'Narxga bog‘liq'], ex: 'Equity ichida ko‘chirish.' },
      { q: 'O‘tgan yil soliq bahosi $10,000, to‘langan $11,000, joriy baho $15,000. Tax expense?', o: ['$16,000', '$14,000', '$15,000', '$26,000'], ex: '1,000 under-provision qo‘shiladi.' },
      { q: 'Redeemable preference shares — bu:', o: ['Majburiyat', 'Equity', 'Revenue', 'Zaxira'], ex: 'Qaytarib sotib olish majburiyati.' },
    ],
  },

  int: {
    blocks: [
      { title: 'Nomoddiy aktivlar', html: '<b>Intangible asset</b> (IAS 38) — jismoniy shakli yo‘q, identifikatsiya qilinadigan nomonetar aktiv: patentlar, litsenziyalar, dasturlar, brendlar, kapitallashtirilgan ishlanma xarajatlari. Kompaniya uni nazorat qilsa, iqtisodiy naf kutilsa va qiymati ishonchli baholansa, tan olinadi.' },
      { title: 'Research va development', html: '<b>Research</b> — aniq mahsulotsiz yangi bilim izlash. Har doim <b>xarajat</b>.<br><b>Development</b> — bilimni aniq mahsulot yaratishga qo‘llash. Barcha mezonlar bajarilsa, <b>majburiy</b> kapitallashtiriladi, aks holda — xarajat.' },
      { title: 'PIRATE mezonlari', html: '<ul><li><b>P</b>robable future economic benefits — ehtimoliy naf bo‘ladi (bozor yoki ichki foyda);</li><li><b>I</b>ntention — yakunlash va foydalanish yoki sotish niyati;</li><li><b>R</b>esources — loyihani yakunlash uchun resurslar bor;</li><li><b>A</b>bility — foydalanish yoki sotish qobiliyati;</li><li><b>T</b>echnical feasibility — texnik amalga oshirish mumkinligi isbotlangan;</li><li><b>E</b>xpenditure — xarajatlarni ishonchli baholash mumkin.</li></ul>' },
      { title: 'Misol: nimani kapitallashtirish', html: 'Yil xarajatlari $120,000: research $50,000, development $70,000. Mezonlar 1-iyuldan bajarilgan, bu sanagacha development ga $30,000 sarflangan.<br>Kapitallashtiramiz: 70,000 − 30,000 = <b>$40,000</b>. Xarajatga: 50,000 + 30,000 = $80,000. Avval hisobdan chiqarilgan xarajatlar keyin tiklanmaydi.' },
      { title: 'Development amortizatsiyasi', f: 'Kapitallashtirilgan xarajatlar / muddat × sotuv boshlanganidan beri oylar', calc: '200,000 / 5 yil × 6/12 = <b>20,000</b> (sotuv 1-iyuldan)' },
      { title: 'Ishlanma xarajatlarini kapitallashtirish', rows: ['Development costs (intangible asset)', 'Bank'], note: 'Amortizatsiya mahsulot tijoriy foydalanishga tayyor bo‘lganda boshlanadi.' },
      { title: 'Goodwill va brendlar', html: 'Ichki yaratilgan goodwill va ichki yaratilgan brendlar <b>tan olinmaydi</b> — ularning qiymatini ishonchli ajratib bo‘lmaydi. Sotib olingan goodwill (biznes sotib olinganda) tan olinadi.<br><b>Noaniq</b> muddatli aktivlar amortizatsiya qilinmaydi, lekin har yili impairment ga tekshiriladi.' },
      { title: 'Tipik xatolar', items: ['Research ni kapitallashtirish.', 'Development ni kapitallashtirish kompaniya tanlovi deb hisoblash — mezonlar bajarilsa, u majburiy.', 'Avval hisobdan chiqarilgan xarajatlarni tiklash.', 'Amortizatsiyani ishlanma boshidan boshlash.', 'O‘z brendi yoki goodwill ini tan olish.'] },
      { html: 'Xarajatlarni vaqt bo‘yicha bo‘ling: mezonlar bajarilgan sanagacha — xarajat, keyin — aktiv. Research sanadan qat’i nazar doim xarajat.' },
    ],
    check: [
      { q: 'Research costs:', o: ['Doim xarajat', 'Kapitallashtiriladi', 'Kompaniya tanloviga ko‘ra', '5 yilda amortizatsiya qilinadi'], ex: 'IAS 38.' },
      { q: 'Patent $60,000, muddat 10 yil, 3 yil o‘tdi. Carrying amount?', o: ['$42,000', '$60,000', '$18,000', '$48,000'], ex: '60 − 6 × 3.' },
      { q: 'Ichki yaratilgan brend:', o: ['Tan olinmaydi', 'Baho bo‘yicha tan olinadi', 'Xarajatlar bo‘yicha tan olinadi', 'Amortizatsiya qilinadi'], ex: 'Ishonchli baholab bo‘lmaydi.' },
    ],
  },

  cons: {
    blocks: [
      { title: 'Konsolidatsiyalangan balans', html: 'Konsolidatsiyalangan SOFP guruhni bitta kompaniya sifatida ko‘rsatadi. Tartib:<ol><li>P va S aktivlari va majburiyatlarini qatorma-qator qo‘shish (S ning 100%);</li><li>P ning S ga investitsiyasi va S ning share capital ini chiqarish — ularning o‘rniga goodwill;</li><li>equity da NCI ni ko‘rsatish;</li><li>guruh ichidagi qarzlarni chiqarish;</li><li>guruh ichidagi zaxiralardagi realizatsiya qilinmagan foydani (PURP) olib tashlash.</li></ol>' },
      { title: 'PURP', html: 'Agar guruhdagi bir kompaniya boshqasiga tovarni foyda bilan sotgan bo‘lsa va tovar hali tashqariga sotilmagan bo‘lsa, bu foyda guruh uchun <b>realizatsiya qilinmagan</b>. U zaxiralardan va foydadan olib tashlanadi.<ul><li>Sotuvchi P: guruh RE sini kamaytiramiz.</li><li>Sotuvchi S: S foydasini kamaytiramiz — guruh RE (P%) va NCI (NCI%) o‘rtasida bo‘linadi.</li></ul>' },
      { title: 'Mark-up va margin bo‘yicha PURP', f: 'Mark-up: qoldiq × MU/(100 + MU). Margin: qoldiq × margin%', calc: 'Qoldiq $50,000, mark-up 25% → 50,000 × 25/125 = <b>10,000</b>; margin 20% bo‘lsa → <b>10,000</b>' },
      { title: 'PURP, sotuvchi P', rows: ['Retained earnings (guruh)', 'Inventory'], note: 'Agar sotuvchi NCI 20% bo‘lgan S bo‘lsa: Dr RE 8,000, Dr NCI 2,000 / Cr Inventory 10,000.' },
      { title: 'Misol: konsolidatsiyalangan qatorlar', html: 'Inventory: P $50,000, S $30,000, PURP $2,000 → <b>$78,000</b>.<br>Payables: P $70,000, S $50,000, S ning payables ida P oldidagi $6,000 qarz → <b>$114,000</b>. P ning receivables i ham 6,000 ga kamayadi.<br>Share capital — faqat P.' },
      { title: 'PURP bilan guruh RE si', f: 'P ning RE si + P% × (S ning post-acq foydasi − PURP, agar sotuvchi S bo‘lsa) − PURP, agar sotuvchi P bo‘lsa − impairment ulushi', calc: 'S post-acq 80,000, PURP (S) 4,000, P 80% → guruh RE siga (80,000 − 4,000) × 80% = <b>60,800</b>' },
      { title: 'Guruh ichidagi qarzlar va yo‘ldagi pullar', html: 'Guruhdagi bir kompaniyaning receivable i va boshqasining payable i chiqariladi. Agar summalar yo‘ldagi pul yoki tovar sababli mos kelmasa, avval «yo‘ldagi»ni qabul qiluvchida aks ettiramiz (masalan, Dr Cash / Cr Receivables), keyin mos kelgan summalarni chiqaramiz.' },
      { title: 'Tipik xatolar', items: ['S ning share capital ini guruh share capital iga qo‘shish.', 'Mark-up dan PURP ni qoldiq × MU% deb hisoblash (MU/(100+MU) kerak).', 'Sotuvchi P bo‘lganda PURP ni NCI bilan bo‘lish.', 'Guruh ichidagi qarzga ham receivables, ham payables ni kamaytirishni unutish.', 'Goodwill ni S dividendlariga kamaytirish.'] },
      { html: 'Hisoblashdan oldin guruh ichidagi sotuvda kim sotuvchi ekanini belgilang. PURP qayerda bo‘lishi shunga bog‘liq: faqat guruhda yoki qisman NCI da.' },
    ],
    check: [
      { q: 'Guruh ichidagi tovarlar qoldig‘i $40,000, mark-up 25%. PURP?', o: ['$8,000', '$10,000', '$32,000', '$5,000'], ex: '40,000 × 25/125.' },
      { q: 'PURP $5,000, sotuvchi S, P 75%. Guruh RE si kamayadi:', o: ['$3,750', '$5,000', '$1,250', '$0'], ex: '5,000 ning 75%.' },
      { q: 'Konsolidatsiyalangan balansda S ning share capital i:', o: ['Ko‘rsatilmaydi', 'P ga qo‘shiladi', 'NCI da ko‘rsatiladi', 'Share premium da ko‘rsatiladi'], ex: 'Goodwill hisoblashda chiqariladi.' },
    ],
  },

  bank: {
    blocks: [
      { title: 'Bank bilan solishtirish nima uchun kerak', html: 'Cash book dagi va bank ko‘chirmasidagi qoldiq deyarli hech qachon mos kelmaydi. Sabablari:<ul><li>bank biz hali yozmagan narsalarni biladi (komissiyalar, foizlar, standing orders, direct debits, BACS tushumlari, qaytarilgan cheklar);</li><li>biz bank hali o‘tkazmagan narsalarni yozganmiz (yozilgan, lekin taqdim etilmagan cheklar; kiritilgan, lekin hisobga tushmagan pullar);</li><li>xatolar — bizniki yoki bankniki.</li></ul>' },
      { title: 'Ikki qadam', html: '<ol><li><b>Cash book ni tuzatish</b>: bank biladigan, biz bilmaydigan hamma narsani va o‘z xatolarimizni yozish. Tuzatilgan qoldiq balansga boradi.</li><li>Ko‘chirmani tuzatilgan cash book bilan <b>timing differences</b> orqali <b>solishtirish</b>: unpresented cheques va outstanding lodgements (va bank xatolari).</li></ol>' },
      { title: 'Cash book ni tuzatish', name: 'Cash book (bank)', dr: ['Tuzatishgacha qoldiq', 'Xaridordan BACS tushumi'], cr: ['Bank komissiyasi', 'Xaridorning qaytarilgan cheki', 'Tuzatilgan qoldiq (c/d)'] },
      { title: 'Solishtirish', f: 'Ko‘chirma qoldig‘i + outstanding lodgements − unpresented cheques ± bank xatolari = tuzatilgan cash book', calc: 'Ko‘chirma 10,250 + lodgements 1,200 − unpresented 3,000 = <b>8,450</b>' },
      { title: 'Ishoralar va overdraft', html: 'Ko‘chirmadagi «credit balance» — bank uchun bu uning bizga qarzi, ya’ni bizda <b>pul</b> bor. «Overdrawn» — biz bankka qarzdormiz.<br>Overdraft da minus ishorasi bilan ishlash qulay: ko‘chirma −3,000; + lodgements 6,000; − unpresented 4,500 = −1,500 → overdraft $1,500.' },
      { title: 'Misol: nima qayerga', html: 'Sug‘urta uchun $250 standing order ko‘chirmada bor, bizda yo‘q → <b>cash book ga</b>.<br>Yetkazib beruvchiga $900 lik chek 30.12 da yozilgan, bank uni olmagan → <b>solishtirishga</b> (unpresented).<br>31.12 da $1,200 kiritildi, bank 2.01 da hisobga oldi → <b>solishtirishga</b> (outstanding lodgement).<br>Bank xato bilan $200 yechib oldi → bank xatosi sifatida <b>solishtirishga</b>.' },
      { title: 'Tipik xatolar', items: ['Unpresented cheques ni cash book ga kiritish — ular u yerda allaqachon bor.', 'Outstanding lodgements ni ko‘chirmaga qo‘shish o‘rniga ayirish.', 'Ko‘chirmadagi credit balance ni overdraft bilan adashtirish.', 'Balansda tuzatilgan cash book o‘rniga ko‘chirma qoldig‘ini ko‘rsatish.', 'Qaytarilgan (dishonoured) chekni unutish — u cash book ni kamaytiradi.'] },
      { html: 'Har bir qator haqida so‘rang: «Bu haqda kim hali bilmaydi?» Biz bilmasak — cash book ga. Bank bilmasa — solishtirishga.' },
    ],
    check: [
      { q: 'Cash book $5,000 Dr. Yozilmagan: direct debit $600, olingan foizlar $50. Tuzatilgan cash book?', o: ['$4,450', '$5,550', '$4,350', '$5,650'], ex: '5,000 − 600 + 50.' },
      { q: 'Solishtirishda unpresented cheque:', o: ['Ko‘chirma qoldig‘idan ayiriladi', 'Cash book ga yoziladi', 'Ko‘chirmaga qo‘shiladi', 'E’tiborga olinmaydi'], ex: 'Bank hali yechib olmagan.' },
      { q: 'Tuzatilgan cash book $8,000, unpresented $3,000, outstanding lodgements $1,200. Ko‘chirma?', o: ['$9,800', '$6,200', '$12,200', '$4,200'], ex: '8,000 + 3,000 − 1,200.' },
      { q: 'Cash book da yo‘q bank komissiyasi:', o: ['Cash book ga yozish (kredit)', 'Solishtirishga qo‘shish', 'E’tiborga olmaslik', 'Bankka xabar berish'], ex: 'Bank biladi, biz bilmaymiz.' },
    ],
  },
};
