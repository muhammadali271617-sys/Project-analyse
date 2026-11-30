// O‘zbekcha darslar, 1-to‘plam: etb, grp, gw, sole, reval, rev, cash, tb. Bloklar va savollar rus darslari bilan indeks bo‘yicha mos.
export default {
  etb: {
    blocks: [
      { title: 'Yil oxiridagi tuzatishlar nima uchun kerak', html: 'Sinov balansi (TB) hisoblar qoldig‘ini yil yopilishidan <b>oldin</b> ko‘rsatadi. Unda odatda hujjatlar orqali o‘tmagan narsalar yetishmaydi: amortizatsiya, accruals, prepayments, debitorlik zaxirasi o‘zgarishi, soliq va yakuniy zaxiralar.<br><br>Yil oxiridagi tuzatishlar (<b>year-end adjustments</b>) «xom» TB ni to‘g‘ri hisobotga aylantiradi. Har bir tuzatish — oddiy ikki tomonlama yozuv: bir tomoni deyarli har doim P&L da, ikkinchisi balansda (SOFP).' },
      { title: 'Extended trial balance qanday tuzilgan', html: 'ETB — quyidagi ustunlarga ega ishchi jadval:<ul><li><b>TB</b> (Dr/Cr) — boshlang‘ich qoldiqlar;</li><li><b>Adjustments</b> (Dr/Cr) — tuzatishlar;</li><li><b>P&L</b> (Dr/Cr) — tuzatishlardan keyingi daromad va xarajatlar;</li><li><b>SOFP</b> (Dr/Cr) — aktivlar, majburiyatlar, kapital.</li></ul>Har bir qator to‘liq yo P&L ga, yo SOFP ga o‘tadi. P&L ustunlari farqi — foyda; u SOFP ga ham qo‘shiladi va balans ustunlari tenglashadi.' },
      { title: 'Yakuniy zaxiralar', rows: ['Inventory (SOFP)', 'Cost of sales (P&L)'], note: 'Sotilmagan tovar — aktiv. Cost of sales kamayadi, foyda 12,000 ga oshadi.' },
      { title: 'Yillik amortizatsiya', rows: ['Depreciation expense (P&L)', 'Accumulated depreciation (SOFP)'], note: 'Foyda −5,000; net assets jamg‘arilgan amortizatsiya orqali −5,000.' },
      { title: 'Hisoblangan xarajat va avans', rows: ['Electricity expense', 'Accruals', 'Prepayments', 'Rent expense'], note: 'Accrual — xarajat bor, hisob-faktura hali yo‘q (majburiyat). Prepayment — keyingi yil uchun oldindan to‘langan (aktiv).' },
      { title: 'Misol: dastlabki foydani tuzatamiz', html: 'Draft profit $50,000. Yil oxirida aniqlandi:<ol><li>$6,000 amortizatsiya hisoblanmagan;</li><li>$900 sug‘urta prepayment i aks ettirilmagan;</li><li>elektr uchun $700 accrual yozilmagan;</li><li>debitorlik zaxirasini $400 ga oshirish kerak;</li><li>yakuniy zaxiralar $2,000 ga kam ko‘rsatilgan.</li></ol>Hisoblaymiz: 50,000 − 6,000 + 900 − 700 − 400 + 2,000 = <b>$45,800</b>.<br>Net assets ham shuncha (−4,200) o‘zgaradi, chunki har bir yozuvning ikkinchi tomoni balansda.' },
      { title: 'Tuzatish ta’siri', f: 'Foyda o‘zgarishi = net assets o‘zgarishi (ikkinchi tomon balansda bo‘lsa)', calc: 'Zaxira +400: foyda −400, receivables (net) −400. Prepayment +900: foyda +900, current assets +900.' },
      { title: 'Net current assets', html: 'Tuzatishlardan keyin ko‘pincha <b>net current assets</b> so‘raladi = current assets − current liabilities.<br>Current assets: zaxiralar, zaxira chegirilgan debitorlik, prepayments, pul. Current liabilities: kreditorlik, accruals, overdraft, to‘lanadigan soliq, kreditning 12 oy ichida so‘ndiriladigan qismi. Uzoq muddatli kredit bunga <b>kirmaydi</b>.' },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Prepayment ni foydadan ayirish — aslida u xarajatni <b>kamaytiradi</b> va foydani oshiradi.', 'Yakuniy zaxiralar cost of sales ni kamaytirishini unutish.', 'Zaxira <b>o‘zgarishi</b> o‘rniga butun zaxirani xarajatga kiritish.', 'Overdraft ni aktiv deb hisoblash yoki uzoq muddatli kreditni current liabilities ga kiritish.', 'Contra-hisoblar tomonini adashtirish: accumulated depreciation va allowance — kredit qoldiqlar.'] },
      { html: 'Imtihonda tuzatishlarni foydaga nisbatan «+/−» belgilari bilan ustun qilib yozing. Har biri uchun so‘rang: «ikkinchi tomon balansdami?» — unda net assets ham shuncha o‘zgaradi.' },
    ],
    check: [
      { q: 'Draft profit $30,000. $1,000 prepayment aks ettirilmagan va $3,000 amortizatsiya hisoblanmagan. Tuzatilgan foyda?', o: ['$28,000', '$32,000', '$26,000', '$34,000'], ex: '30,000 + 1,000 − 3,000 = 28,000.' },
      { q: 'Yakuniy zaxiralar qaysi yozuv bilan aks ettiriladi?', o: ['Dr Inventory / Cr Cost of sales', 'Dr Cost of sales / Cr Inventory', 'Dr Purchases / Cr Inventory', 'Dr Inventory / Cr Revenue'], ex: 'Aktiv oshadi, cost of sales kamayadi.' },
      { q: 'Net current assets ga nima KIRMAYDI?', o: ['5 yildan keyin so‘ndiriladigan kredit', 'Prepayments', 'Accruals', 'Overdraft'], ex: 'Uzoq muddatli kredit — non-current.' },
      { q: '$500 accrual hisoblanmagan. Tuzatishdan keyin:', o: ['Foyda −500, liabilities +500', 'Foyda +500, assets +500', 'Foyda −500, assets −500', 'Hech narsa o‘zgarmaydi'], ex: 'Dr Expense / Cr Accruals.' },
    ],
  },

  grp: {
    blocks: [
      { title: 'Guruh nima', html: 'Agar bir kompaniya (<b>parent, P</b>) boshqasini (<b>subsidiary, S</b>) nazorat qilsa, ular birgalikda <b>guruh</b> hosil qiladi. Yuridik jihatdan ular alohida shaxslar, lekin iqtisodiy jihatdan — bir butun. Shuning uchun P o‘z hisobotidan tashqari <b>konsolidatsiyalangan</b> hisobot tayyorlaydi: guruh aktivlari, majburiyatlari, daromad va xarajatlarini go‘yo bitta kompaniyadek ko‘rsatadi (<b>single entity concept</b>).' },
      { title: 'IFRS 10 bo‘yicha nazorat', html: 'Investor kompaniyani nazorat qiladi, agar bir vaqtda quyidagilar bo‘lsa:<ol><li><b>power</b> — uning muhim faoliyatini boshqarish huquqlari (odatda ovozlar ko‘pchiligi yoki kengash ko‘pchiligini tayinlash huquqi);</li><li><b>o‘zgaruvchan daromadga duchor bo‘lish</b> (variable returns) — dividendlar, qiymat o‘sishi;</li><li>ular orasidagi <b>bog‘liqlik</b> — o‘z daromadiga ta’sir qilish uchun power dan foydalanish imkoniyati.</li></ol>Asosiysi — foiz emas, nazorat. Kengash ko‘pchiligini tayinlash huquqi bilan 45% — bu nazorat; ovoz berish huquqisiz aksiyalarning 60% i — yo‘q.' },
      { title: 'Investitsiyalarning uch darajasi', html: '<ul><li><b>Subsidiary</b> — nazorat (odatda ovozlarning &gt;50% i). Qatorma-qator konsolidatsiya qilinadi: S aktivlari va majburiyatlarining 100% i + equity da NCI.</li><li><b>Associate</b> — significant influence (odatda 20–50%): nazoratsiz qarorlarda ishtirok etish, masalan kengashdagi o‘rin, xodimlar va texnologiyalar almashinuvi. <b>Equity method</b> bo‘yicha bitta qator bilan hisobga olinadi.</li><li><b>Trade investment</b> — na nazorat, na ta’sir (odatda &lt;20%). Moliyaviy aktiv sifatida hisobga olinadi (IFRS 9).</li></ul>' },
      { title: 'Misol: investitsiyalarni tasniflaymiz', html: 'P quyidagilarga egalik qiladi:<ul><li>A ning ovoz beruvchi aksiyalarining 70% i → <b>subsidiary</b>;</li><li>B aksiyalarining 25% i va kengashdagi beshta o‘rindan bittasi → <b>associate</b>;</li><li>C aksiyalarining 12% i, kengashda vakili yo‘q → <b>trade investment</b>;</li><li>D aksiyalarining 40% i, lekin shartnoma bo‘yicha kengash ko‘pchiligini tayinlaydi → <b>subsidiary</b> (power bor).</li></ul>' },
      { title: 'NCI ulushi', f: 'NCI % = 100% − P ulushi', calc: 'S da 100,000 aksiya, P ulardan 75,000 tasiga egalik qiladi → P 75%, NCI 25%.' },
      { title: 'Konsolidatsiya nima qiladi', html: 'P ning S ga investitsiyasi konsolidatsiyalangan balansda <b>chiqarib tashlanadi</b>. Uning o‘rniga ko‘rsatiladi:<ul><li>S aktivlari va majburiyatlarining 100% i (sotib olish sanasidagi fair value bo‘yicha);</li><li><b>goodwill</b>;</li><li>equity da <b>NCI</b> — boshqa aksiyadorlar ulushi.</li></ul>S ning share capital i konsolidatsiyalangan balansda ko‘rinmaydi: guruh equity si — P ning share capital i, guruh zaxiralari va NCI. Guruh ichidagi qarzlar va sotuvlar chiqarib tashlanadi — guruh o‘ziga o‘zi qarzdor bo‘lolmaydi.' },
      { title: 'Misol: guruh ichidagi qarz', html: 'Receivables: P $60,000 (shundan $8,000 — S qarzi), S $40,000. S ning payables ida P oldidagi $8,000 bor.<br>Consolidated receivables = 60,000 + 40,000 − 8,000 = <b>$92,000</b>. Payables ham 8,000 ga kamayadi.<br>Agar S pul yuborgan, P esa hali olmagan bo‘lsa (<b>cash in transit</b>), avval uni guruh puliga qo‘shamiz, keyin mos kelgan summalarni chiqarib tashlaymiz.' },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Faqat foizga qarash: nazorat va ta’sir muhim.', 'Konsolidatsiyalangan balansga S aktivlaridan faqat P ulushini olish — <b>100%</b> olinadi, boshqalar ulushi NCI orqali ko‘rsatiladi.', 'NCI ni majburiyatlarda ko‘rsatish — NCI <b>equity</b> ga kiradi.', 'Guruh ichidagi qarzlarni chiqarib tashlashni unutish.', 'Associate ni qatorma-qator konsolidatsiya qilish — unga equity method qo‘llanadi.'] },
      { html: '«Qanday hisobga olinadi?» savolida kalit so‘zlarni qidiring: «kengash ko‘pchiligini tayinlaydi» → control; «kengashda o‘rin», «xodimlar almashinuvi», 20–50% → significant influence; «ovozsiz aksiyalar», «yirik aksiyador e’tiborsiz qoldiradi» → nazorat yo‘q.' },
    ],
    check: [
      { q: 'P S ning 30% iga egalik qiladi va kengashdagi 7 o‘rindan 2 tasiga ega. Guruh uchun S:', o: ['Associate', 'Subsidiary', 'Trade investment', 'Joint venture'], ex: 'Nazoratsiz significant influence.' },
      { q: 'Konsolidatsiyalangan balansda NCI qayerda ko‘rsatiladi?', o: ['Equity da', 'Non-current liabilities da', 'Current liabilities da', 'Aktivlardan ayiriladi'], ex: 'Bu qarz emas, egalar ulushi.' },
      { q: 'P receivables $50,000 (shu jumladan S dan $5,000), S $30,000. Consolidated receivables?', o: ['$75,000', '$80,000', '$70,000', '$45,000'], ex: '50 + 30 − 5 = 75.' },
      { q: 'Qaysi element control ta’rifiga KIRMAYDI?', o: ['Aksiyalarning aynan 100% iga egalik', 'Power', 'Variable returns', 'Daromadga ta’sir qilish imkoniyati'], ex: '100% shart emas.' },
    ],
  },

  gw: {
    blocks: [
      { title: 'Goodwill qayerdan paydo bo‘ladi', html: 'Kompaniyani sotib olayotganda P faqat uning sof aktivlari uchun to‘lamaydi. Narxga mijozlar, obro‘, jamoa, sinergiya kiradi — balansda alohida ko‘rsatib bo‘lmaydigan narsalar. Ana shu ortiqcha to‘lov <b>goodwill</b> dir.<br>Goodwill <b>bir marta — sotib olish sanasida</b> hisoblanadi. Keyin u amortizatsiya qilinmaydi, balki har yili qadrsizlanishga (impairment) tekshiriladi.' },
      { title: 'Goodwill formulasi', f: 'Goodwill = Consideration + sotib olish sanasidagi NCI − sotib olish sanasidagi S net assets ning fair value si', calc: 'Consideration 500,000 + NCI 120,000 − net assets 480,000 = <b>140,000</b>' },
      { title: 'Sotib olish sanasidagi S net assets', html: 'S net assets = share capital + share premium + <b>sotib olish sanasidagi</b> retained earnings + fair value adjustments (masalan, yer S kitoblaridagidan qimmatroq turadi).<br>Fair value adjustment net assets ni oshiradi — shuning uchun goodwill ni <b>kamaytiradi</b>. S ning sotib olingandan keyingi foydasi goodwill ga ta’sir qilmaydi.' },
      { title: 'NCI ni baholashning ikki usuli', html: '<ul><li><b>Proportionate share</b> — NCI = NCI% × S net assets ning fair value si. Goodwill faqat «guruh ulushi» bo‘ladi.</li><li><b>Fair value</b> — NCI = NCI aksiyalari soni × S aksiyasining bozor narxi. Goodwill NCI ulushini ham o‘z ichiga oladi, shuning uchun odatda kattaroq.</li></ul>' },
      { title: 'Misol: goodwill ning to‘liq hisobi', html: 'P S ning 80% ini ($1 dan 100,000 aksiya) $300,000 naqd pulga sotib oldi. Sotib olish sanasida S ning retained earnings i $150,000, S yeri balans qiymatidan $20,000 qimmatroq. NCI — fair value bo‘yicha, S aksiyasi narxi $3.40.<br>1) Net assets: 100,000 + 150,000 + 20,000 = 270,000.<br>2) NCI: 20,000 aksiya × 3.40 = 68,000.<br>3) Goodwill: 300,000 + 68,000 − 270,000 = <b>$98,000</b>.<br>Proportionate usulda NCI = 20% × 270,000 = 54,000 va goodwill = 84,000.' },
      { title: 'Aksiyalar bilan to‘lash', html: 'Agar P o‘z aksiyalari bilan to‘lasa (<b>share exchange</b>), consideration = berilgan aksiyalar soni × P aksiyasining <b>bozor</b> narxi (nominal emas).<br>Misol: P S ning 80,000 aksiyasini sotib oldi, har 2 tasi uchun o‘zining 1 ta aksiyasini berdi → 40,000 aksiya × $3 = $120,000.' },
      { title: 'Consolidated retained earnings', f: 'Guruh RE = P RE + P% × (S ning hozirgi RE − sotib olish sanasidagi RE) − tuzatishlar', calc: '400,000 + 80% × (150,000 − 90,000) = <b>448,000</b>' },
      { title: 'Yil oxiridagi NCI', f: 'NCI = sotib olishdagi NCI + NCI% × S ning post-acquisition foydasi − impairment ning NCI% (FV usuli)', calc: '90,000 + 25% × 60,000 = <b>105,000</b>' },
      { title: 'Goodwill impairment', html: 'Qadrsizlanish balansdagi goodwill ni kamaytiradi.<ul><li>NCI proportionate: butun zarar guruh retained earnings iga.</li><li>NCI fair value bo‘yicha: zarar bo‘linadi — P% guruh RE ga, NCI% NCI ga.</li></ul>Agar goodwill manfiy bo‘lsa (<b>bargain purchase</b>), hisob qayta tekshirilgandan keyin u darhol P&L da foyda sifatida tan olinadi.' },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Sotib olish sanasi o‘rniga S ning yil oxiridagi retained earnings ini olish.', 'P aksiyalarini bozor narxi o‘rniga nominal bo‘yicha baholash.', 'Fair value adjustment ni goodwill ga qo‘shish: u goodwill ni <b>kamaytiradi</b>.', 'S ning pre-acquisition foydasini guruh RE ga kiritish.', 'Yuristlar xarajatlarini consideration ga kiritish — bu P&L da xarajat.'] },
      { html: 'Beshta ishchi jadvalni bir xil tartibda tuzing: 1) guruh tuzilmasi, 2) S net assets (sotib olishda va hozir), 3) goodwill, 4) NCI, 5) guruh RE. 2-jadval raqamlari qolgan hammasida kerak.' },
    ],
    check: [
      { q: 'Consideration $600,000, NCI $150,000, S net assets $640,000. Goodwill?', o: ['$110,000', '$40,000', '$750,000', '$90,000'], ex: '600 + 150 − 640 = 110.' },
      { q: 'S yeri bo‘yicha yuqoriga fair value adjustment:', o: ['Goodwill ni kamaytiradi', 'Goodwill ni oshiradi', 'Ta’sir qilmaydi', 'Guruh RE ni oshiradi'], ex: 'Net assets oshadi.' },
      { q: 'P S aksiyalari uchun o‘zining 50,000 aksiyasini (nominal $1, bozor $4) berdi. Consideration?', o: ['$200,000', '$50,000', '$250,000', '$150,000'], ex: 'Bozor narxida: 50,000 × 4.' },
      { q: 'P RE $300,000; S hozir $120,000, sotib olishda $70,000; P 60%. Guruh RE?', o: ['$330,000', '$372,000', '$342,000', '$300,000'], ex: '300 + 60% × 50 = 330.' },
    ],
  },

  sole: {
    blocks: [
      { title: 'Sole trader va kompaniya', html: '<b>Sole trader</b> — bitta egasi biznesni o‘zi yuritadi. Yuridik jihatdan u va biznes — bir shaxs, shuning uchun javobgarlik <b>cheksiz</b>: biznes qarzlari uchun u shaxsiy mol-mulki bilan javob beradi. Lekin hisobda biznes baribir alohida yuritiladi (business entity concept).<br><b>Limited company</b> — alohida yuridik shaxs. Aksiyadorlar faqat kiritgan summasi doirasida javob beradi (limited liability). Kompaniya qonun bo‘yicha hisobotni e’lon qilishi shart.' },
      { title: 'Sole trader kapitali', html: 'Sole trader ning butun equity si — bitta <b>capital account</b>. Unga boshlang‘ich kapital, yangi badallar (capital introduced), yillik foyda kiradi; undan zarar va <b>drawings</b> ayiriladi — egasi o‘zi uchun olgan hamma narsa (pul, tovar, biznesdan shaxsiy xarajatlarni to‘lash).' },
      { title: 'Yil oxiridagi kapital', f: 'Closing capital = Opening capital + Capital introduced + Profit − Drawings', calc: '30,000 + 5,000 + 18,000 − 12,000 = <b>41,000</b>' },
      { title: 'Egasi tovar oldi', rows: ['Drawings', 'Purchases'], note: 'Tovar xaridorga ketmadi, shuning uchun tushum tan olinmaydi, purchases cost bo‘yicha kamaytiriladi.' },
      { title: 'Biznes egasining shaxsiy solig‘ini to‘ladi', rows: ['Drawings', 'Bank'], note: 'Egasining daromad solig‘i — biznes xarajati emas.' },
      { title: 'Kompaniya equity si', html: 'Kompaniya equity si quyidagilardan iborat:<ul><li><b>share capital</b> — chiqarilgan aksiyalar nominali;</li><li><b>share premium</b> — chiqarish narxining nominaldan oshgan qismi;</li><li><b>revaluation surplus</b> — qayta baholashdan o‘sish;</li><li><b>retained earnings</b> — jamg‘arilgan taqsimlanmagan foyda.</li></ul>Egalar <b>dividends</b> oladi (SOCIE orqali, xarajat emas). Kompaniyaning foyda solig‘i — P&L da xarajat. Kreditlar — majburiyat, equity emas.' },
      { title: 'Misol: kompaniyaning total equity si', html: 'Share capital: $0.50 dan 200,000 aksiya = $100,000. Share premium $40,000, revaluation surplus $25,000, retained earnings $85,000. Kredit $60,000.<br>Total equity = 100,000 + 40,000 + 25,000 + 85,000 = <b>$250,000</b>. Kreditni qo‘shmaymiz.' },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Sole trader ning o‘ziga «ish haqi» sini xarajat deb hisoblash — bu drawings.', 'Egasi olgan tovarni sotish narxida revenue orqali yozish.', 'Sole trader solig‘ini biznes xarajati deb hisoblash.', 'Kreditni kompaniya equity siga kiritish.', 'Dividends (kompaniya) va drawings (sole trader) ni adashtirish.'] },
      { html: 'Sole trader masalasi deyarli har doim bitta qatorga keladi: opening + introduced + profit − drawings. Drawings xarajatlar ichida yashirinmaganini tekshiring (shaxsiy mashina, soliq, ta’til).' },
    ],
    check: [
      { q: 'Opening capital $20,000, foyda $15,000, drawings $9,000, kiritilgan $3,000. Closing capital?', o: ['$29,000', '$26,000', '$35,000', '$23,000'], ex: '20 + 3 + 15 − 9 = 29.' },
      { q: 'Sole trader biznesdan oilaviy ta’tilni to‘ladi. Provodka:', o: ['Dr Drawings / Cr Bank', 'Dr Travel expense / Cr Bank', 'Dr Capital / Cr Drawings', 'Yozilmaydi'], ex: 'Shaxsiy xarajat — drawings.' },
      { q: 'Kompaniya equity siga nima KIRMAYDI?', o: ['Bank loan', 'Share premium', 'Retained earnings', 'Revaluation surplus'], ex: 'Kredit — majburiyat.' },
    ],
  },

  reval: {
    blocks: [
      { title: 'Cost model va revaluation model', html: 'IAS 16 bo‘yicha kompaniya asosiy vositalarning har bir <b>klassi</b> uchun model tanlaydi:<ul><li><b>Cost model</b> — cost minus jamg‘arilgan amortizatsiya va impairment;</li><li><b>Revaluation model</b> — qayta baholash sanasidagi fair value minus keyingi amortizatsiya.</li></ul>Revaluation model da <b>butun klass</b> (masalan, barcha binolar) qayta baholanadi va bu muntazam qilinadi, toki qiymat fair value dan ko‘p farq qilmasin.' },
      { title: 'Yuqoriga qayta baholash', html: 'Qadamlar:<ol><li>jamg‘arilgan amortizatsiyani olib tashlash (nolga tushirish);</li><li>cost ni yangi qiymatgacha yetkazish;</li><li>fair value va carrying amount farqini OCI orqali <b>revaluation surplus</b> ga yozish.</li></ol>Yillik foyda (P&L) oshmaydi: o‘sish amalga oshmagan.' },
      { title: 'Bino: cost 400,000 (muddati 40 yil), 8 yil o‘tgan, jamg‘arilgan amortizatsiya 80,000, fair value 480,000', rows: ['Accumulated depreciation', 'Building (cost)', 'Revaluation surplus (OCI)'], note: 'Carrying amount 320,000 edi; 480,000 bo‘ldi; o‘sish 160,000.' },
      { title: 'Qayta baholashdan keyingi amortizatsiya va excess depreciation', html: 'Qayta baholashdan keyin amortizatsiya yangi qiymatdan qolgan muddatga hisoblanadi, shuning uchun odatda oshadi. Yangi va eski amortizatsiya farqini (<b>excess depreciation</b>) kompaniya har yili revaluation surplus dan retained earnings ga o‘tkazishi mumkin. Bu equity ichidagi ko‘chirish — P&L ga ta’sir qilmaydi.' },
      { title: 'Excess depreciation transfer', f: 'Yangi amortizatsiya − dastlabki cost bo‘yicha amortizatsiya', calc: '480,000 / 32 qolgan yil = 15,000; cost bo‘yicha 400,000 / 40 = 10,000 edi; ko‘chirish = yiliga <b>5,000</b>' },
      { title: 'Pastga qayta baholash', html: 'Avval <b>aynan shu aktiv bo‘yicha</b> revaluation surplus kamaytiriladi (OCI orqali). Surplus yetmasa, qolgani — P&L da xarajat.<br>Misol: CA 500,000, bino bo‘yicha surplus 80,000, yangi qiymat 380,000. 120,000 pasayish: 80,000 — surplus dan, <b>40,000 — P&L ga</b>.' },
      { title: 'Chiqib ketish va disposal account', html: 'Sotilganda aktiv <b>disposal</b> hisobi orqali hisobdan chiqariladi: debetga — cost, kreditga — jamg‘arilgan amortizatsiya va tushum (proceeds). Qoldiq — chiqib ketishdan foyda yoki zarar. Qolgan revaluation surplus P&L orqali emas, to‘g‘ridan-to‘g‘ri retained earnings ga o‘tkaziladi.' },
      { title: 'Disposal: cost 50,000, amortizatsiya 32,000, 15,000 ga sotilgan', name: 'Disposal account', dr: ['Aktiv cost i'], cr: ['Accumulated depreciation', 'Proceeds (Bank)', 'Loss on disposal (P&L)'] },
      { title: 'Misol: part exchange', html: 'Yangi mashina $30,000. Eskisi uchun (cost $20,000, amortizatsiya $14,000) diler $5,000 trade-in beradi, qolganini to‘laymiz.<br>Yangi mashina cost i — to‘liq narx <b>$30,000</b>. Trade-in — eskisidan proceeds: 5,000 − (20,000 − 14,000) = <b>$1,000 zarar</b>.' },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Qayta baholashdan o‘sishni P&L ga yozish.', 'Butun klass o‘rniga bitta qulay aktivni qayta baholash.', 'Surplus qoldig‘ini chiqib ketishdan foydaga kiritish.', 'Yangi aktiv cost ini trade-in allowance ga kamaytirish.', 'Qayta baholashda jamg‘arilgan amortizatsiyani nolga tushirmaslik.'] },
      { html: 'Qayta baholashda avval qayta baholash sanasidagi carrying amount ni toping. Surplus = fair value − CA. Chiqib ketishda: natija = proceeds − CA.' },
    ],
    check: [
      { q: 'Bino CA $250,000, fair value $320,000. Revaluation surplus?', o: ['$70,000', '$320,000', '$250,000', '$0'], ex: '320 − 250.' },
      { q: 'Cost $40,000, amortizatsiya $25,000, $12,000 ga sotilgan. Natija?', o: ['Zarar $3,000', 'Foyda $12,000', 'Foyda $3,000', 'Zarar $15,000'], ex: '12,000 − 15,000.' },
      { q: '$50,000 ga pastga qayta baholash, aktiv bo‘yicha surplus $30,000. P&L dagi xarajat?', o: ['$20,000', '$50,000', '$30,000', '$0'], ex: 'Avval surplus, qolgani P&L ga.' },
      { q: 'Excess depreciation qayerga o‘tkaziladi:', o: ['Revaluation surplus dan retained earnings ga', 'P&L ga daromad sifatida', 'Share premium ga', 'OCI ga'], ex: 'Equity ichidagi ko‘chirish.' },
    ],
  },

  rev: {
    blocks: [
      { title: 'Tushum qachon tan olinadi', html: 'IFRS 15 bo‘yicha tushum kompaniya va’da qilingan tovar yoki xizmatlar ustidan <b>nazoratni xaridorga o‘tkazganda</b>, olishni kutayotgan summada tan olinadi. Pul olish yoki hisob-faktura yozishning o‘zi hech narsani hal qilmaydi.' },
      { title: 'IFRS 15 ning besh qadami', html: '<ol><li><b>Contract</b> — tijorat mohiyatiga ega shartnoma bor, huquqlar va to‘lov shartlari aniq.</li><li><b>Performance obligations</b> — alohida va’dalar: tovar, o‘rnatish, servis.</li><li><b>Transaction price</b> — qancha olishni kutamiz (kutilgan chegirmalar, qaytarishlar, moliyalashtirish elementi hisobga olinadi).</li><li><b>Allocate</b> — narxni majburiyatlar o‘rtasida standalone selling prices ga mutanosib bo‘lamiz.</li><li><b>Recognise</b> — har bir majburiyat bajarilganda tushumni tan olamiz: <b>point in time</b> yoki <b>over time</b>.</li></ol>' },
      { title: 'Misol: paket narxini taqsimlash', html: 'Stanok + 2 yillik servis $9,000 ga sotiladi. Alohida stanok $8,000, servis $2,000 turadi (jami $10,000).<br>Stanok: 9,000 × 8/10 = <b>$7,200</b> — topshirilganda darhol.<br>Servis: 9,000 × 2/10 = <b>$1,800</b> — 24 oy davomida oyiga $75 dan.' },
      { title: 'Point in time va over time', html: '<b>Point in time</b> — odatda tovarlar: nazorat o‘tgan paytda tushum (xaridor tovarni qabul qilgan, mulk huquqini olgan, xavflarni ko‘taradi).<br><b>Over time</b> — odatda davr uchun xizmatlar va qurilish shartnomalari: bajarilishiga qarab tushum (masalan, 30% bajarilgan → narxning 30% i).' },
      { title: '2 yillik servis uchun $12,000 oldindan to‘lov olindi (1 iyul)', rows: ['Bank', 'Contract liability'], note: '31 dekabrda 6/24 tan olinadi: Dr Contract liability 3,000 / Cr Revenue 3,000. Qoldiq 9,000 — majburiyat.' },
      { title: 'Contract liability va contract asset', html: '<b>Contract liability</b> — pul olingan, tovar yoki xizmat hali berilmagan (majburiyat).<br><b>Contract asset</b> — ish bajarilgan, lekin to‘lov huquqi hali vaqtdan boshqa narsaga bog‘liq. Huquq shartsiz bo‘lganda bu receivable bo‘ladi.' },
      { title: 'Misol: o‘zgaruvchan to‘lov', html: 'Qaytarish huquqi bilan $10,000 lik tovar sotildi; kutilayotgan qaytarishlar 5%. Tushum = <b>$9,500</b>.<br>Xaridor foydalanishi kutilayotgan 5% erta to‘lov chegirmasi bilan $20,000 lik sotuv: tushum = <b>$19,000</b>.' },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Pul olinganda butun yillik obunani tan olish.', 'Paket narxini standalone selling prices bo‘yicha emas, teng bo‘lish.', 'Hisob-faktura yozishni alohida performance obligation deb hisoblash.', 'Kutilgan qaytarishlar va chegirmalarni e’tiborsiz qoldirish.', 'Contract liability (oldindan olingan) ni accrued income bilan adashtirish.'] },
      { html: 'Paket masalasida avval har bir elementning standalone narxlar jamidagi ulushini toping, keyin shartnoma narxiga ko‘paytiring va shundan keyingina hisobot sanasigacha qanchasini tan olishni hal qiling.' },
    ],
    check: [
      { q: '$1,200 lik yillik obuna 1 sentyabrda to‘langan, yil 31.12 da tugaydi. Shu yilgi revenue?', o: ['$400', '$1,200', '$800', '$100'], ex: '4/12 × 1,200.' },
      { q: '$5,400 lik paket: tovar (alohida $5,000) + servis (alohida $1,000). Tovar uchun tushum?', o: ['$4,500', '$5,000', '$4,400', '$5,400'], ex: '5,400 × 5/6.' },
      { q: 'Pul olingan, xizmat hali ko‘rsatilmagan. Bu:', o: ['Contract liability', 'Contract asset', 'Revenue', 'Receivable'], ex: 'Xaridor oldidagi majburiyat.' },
      { q: 'IFRS 15 ning uchinchi qadami qaysi?', o: ['Transaction price ni aniqlash', 'Narxni taqsimlash', 'Tushumni tan olish', 'Shartnomani aniqlash'], ex: 'Contract → obligations → price → allocate → recognise.' },
    ],
  },

  cash: {
    blocks: [
      { title: 'Cash book', html: '<b>Cash book</b> — bank (ba’zan kassa) bo‘yicha barcha pul tushumlari va to‘lovlari yoziladigan kitob. Chapda (debet) — tushumlar, o‘ngda (kredit) — to‘lovlar. Cash book ko‘pincha bir vaqtda ham <b>book of prime entry</b>, ham bosh kitobdagi Bank hisobi.<br>Kredit qoldiq <b>overdraft</b> ni anglatadi — kompaniya bankka qarzdor.' },
      { title: 'Cash book ga nima tushadi', html: 'Faqat pul bilan bog‘liq operatsiyalar: xaridorlardan tushumlar, yetkazib beruvchilarga to‘lovlar, bank komissiyalari, foizlar, standing orders va direct debits. Kreditga sotish yoki sotib olish cash book ga <b>tushmaydi</b> — u day books ga yoziladi.<br>Chegirmalar ba’zan alohida memorandum ustunida yuritiladi: bu pul emas, ularning jami bosh kitobga alohida o‘tkaziladi.' },
      { title: 'Petty cash va imprest system', html: 'Mayda xarajatlar (taksi, kanselyariya, pochta) <b>petty cash</b> dan to‘lanadi. <b>Imprest system</b> da kassirda doim qat’iy summa (imprest) turadi. Har bir xarajat <b>petty cash voucher</b> bilan tasdiqlanadi.<br>Davr oxirida kassa aynan sarflangan summaga to‘ldiriladi va yana imprest ga teng bo‘ladi. Istalgan paytda: naqd pul + voucher lar = imprest.' },
      { title: 'Kassani to‘ldirish', f: 'To‘ldirish = Imprest − Kassadagi naqd pul', calc: 'Imprest 400, kassada 95 → to‘ldirish <b>305</b>' },
      { title: 'Misol: kamomad', html: 'Imprest $400. Kassada $95 naqd pul va $290 lik voucher lar. Jami 385 — <b>$15</b> yetmaydi: buni tekshirish kerak.<br>To‘ldirish: 400 − 95 = <b>$305</b>. Agar imprest $500 gacha oshirilsa, yana $100 qo‘shiladi.' },
      { title: 'Oy uchun petty cash xarajatlari', rows: ['Stationery', 'Postage', 'Travel', 'Petty cash'], note: 'Xarajatlar moddalar bo‘yicha yoziladi. To‘ldirish: Dr Petty cash / Cr Bank 125.' },
      { title: 'Egasi shaxsiy taksi uchun kassadan $30 oldi', rows: ['Drawings', 'Petty cash'], note: 'Shaxsiy xarajatlar — travel expense emas, drawings.' },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Kassani sarflangan summaga emas, butun imprest ga to‘ldirish.', 'Kreditga sotuvlarni cash book ga yozish.', 'Cash book ning kredit qoldig‘ini pul deb hisoblash — bu overdraft.', 'Egasining kassadan shaxsiy xarajatlarini biznes xarajati deb hisoblash.', 'Voucher (petty cash voucher) ni remittance advice bilan adashtirish.'] },
      { html: 'Imprest masalalarida tenglikni tekshiring: naqd pul + voucher lar = imprest. Teng bo‘lmasa — bu kamomad yoki xato, lekin to‘ldirish baribir imprest − naqd pul deb hisoblanadi.' },
    ],
    check: [
      { q: 'Imprest $300, kassada $70. To‘ldirish?', o: ['$230', '$300', '$70', '$370'], ex: '300 − 70.' },
      { q: 'Imprest $200, naqd pul $40, voucher lar $150. Kamomad?', o: ['$10', '$0', '$40', '$50'], ex: '40 + 150 = 190.' },
      { q: 'Cash book ning kredit qoldig‘i nimani anglatadi:', o: ['Overdraft', 'Hisobdagi pul', 'Xato', 'Daromad'], ex: 'Bankka qarzdormiz.' },
    ],
  },

  tb: {
    blocks: [
      { title: 'Trial balance nima', html: '<b>Trial balance (TB)</b> — bosh kitobdagi barcha hisoblar qoldiqlarining ma’lum sanadagi ro‘yxati, ikki ustunga ajratilgan: debet va kredit qoldiqlar. Agar ikki tomonlama yozuv to‘g‘ri yuritilgan bo‘lsa, ustunlar jamilari <b>teng</b> bo‘ladi. TB — hisobot tayyorlash uchun boshlang‘ich nuqta.' },
      { title: 'Qaysi qoldiq qayerda', html: '<b>Debet:</b> aktivlar (PPE, zaxiralar, debitorlik, pul, prepayments), xarajatlar (purchases, wages, carriage inwards va outwards, sales returns), drawings.<br><b>Kredit:</b> majburiyatlar (payables, kreditlar, overdraft, accruals), daromadlar (revenue, discounts received, purchase returns), kapital, contra-aktivlar (accumulated depreciation, allowance for receivables).' },
      { title: 'Misol: TB tuzamiz', html: 'Qoldiqlar: capital 20,000 Cr; PPE 18,000 Dr; inventory 4,000 Dr; receivables 6,000 Dr; bank 2,000 Dr; payables 5,000 Cr; revenue 40,000 Cr; purchases 25,000 Dr; wages 9,000 Dr; drawings 3,000 Dr; loan 2,000 Cr.<br>Debet: 18 + 4 + 6 + 2 + 25 + 9 + 3 = <b>67,000</b>. Kredit: 20 + 5 + 40 + 2 = <b>67,000</b>. TB teng.' },
      { title: 'TB topa olmaydigan xatolar', html: 'Jamilar tengligi xato yo‘q degani emas. Quyidagi xatolarda TB <b>teng</b> bo‘ladi:<ul><li><b>omission</b> — operatsiya umuman yozilmagan;</li><li><b>commission</b> — hisob turi to‘g‘ri, lekin boshqa hisob (masalan, boshqa xaridor);</li><li><b>principle</b> — noto‘g‘ri turdagi hisob (stanok xaridi repairs sifatida);</li><li><b>original entry</b> — ikkala tomonda noto‘g‘ri summa;</li><li><b>reversal</b> — debet va kredit o‘rni almashgan;</li><li><b>compensating</b> — ikki xato bir-birini yo‘qqa chiqaradi.</li></ul>' },
      { title: 'Tenglikni buzadigan xatolar', html: 'TB jamilari teng bo‘lmaydi, agar:<ul><li>yozuvning faqat bir tomoni yozilgan bo‘lsa;</li><li>yozuvdagi debet va kredit summalari har xil bo‘lsa (masalan, bir tomonda raqamlar transpozitsiyasi);</li><li>qoldiq TB ga o‘tkazilmagan yoki noto‘g‘ri tomonga qo‘yilgan bo‘lsa;</li><li>bitta hisobni qo‘shishda xato bo‘lsa (overcast/undercast).</li></ul>Farq vaqtincha <b>suspense account</b> ga qo‘yiladi.' },
      { title: 'Noto‘g‘ri tomondagi qoldiq', f: 'TB farqi = 2 × qoldiq', calc: 'Drawings 6,000 kreditga qo‘yilgan → kredit <b>12,000</b> ga ko‘p' },
      { title: 'Transpozitsiya belgisi', f: 'Raqamlar o‘rnini almashtirishdan farq 9 ga karrali', calc: '2,370 o‘rniga 2,730 yozilgan: farq 360 = 40 × 9' },
      { title: 'Suspense: TB debeti kreditdan 900 ga ko‘p, sababi — 900 lik tushum Revenue ga yozilmagan', name: 'Suspense account', dr: ['Tuzatish: Dr Suspense / Cr Revenue'], cr: ['TB farqi (kichik tomonga qo‘yiladi)'] },
      { title: 'Ko‘p uchraydigan xatolar', items: ['Teng TB xato yo‘qligini anglatadi deb o‘ylash.', 'Accumulated depreciation va allowance ni debetga qo‘yish.', 'Purchase returns (kredit) va sales returns (debet) ni adashtirish.', 'Noto‘g‘ri tomondagi qoldiq ikki barobar emas, qoldiqqa teng farq beradi deb hisoblash.', 'Suspense ni hisobotda qoldirish.'] },
      { html: 'TB farqi 9 ga karrali bo‘lsa — transpozitsiyalarni tekshiring. Farq qandaydir qoldiqdan ikki barobar katta bo‘lsa — shu qoldiqni noto‘g‘ri tomonda qidiring.' },
    ],
    check: [
      { q: 'Qaysi qoldiq kredit?', o: ['Allowance for receivables', 'Drawings', 'Carriage inwards', 'Prepayments'], ex: 'Contra-aktiv.' },
      { q: 'Qaysi xato TB tengligini BUZMAYDI?', o: ['Error of principle', 'Faqat bir tomon yozilgan', 'Qoldiq TB da tushib qolgan', 'Faqat debetdagi transpozitsiya'], ex: 'Ikkala tomon teng.' },
      { q: '$3,000 discount received qoldig‘i debetga qo‘yilgan. TB farqi:', o: ['Dr $6,000 ga ko‘p', 'Cr $6,000 ga ko‘p', 'Dr $3,000 ga ko‘p', 'Farq yo‘q'], ex: 'Debet +3,000, kredit −3,000.' },
      { q: 'Dr $120,500, Cr $119,700. Suspense qoldig‘i:', o: ['$800 Cr', '$800 Dr', '$400 Cr', '$0'], ex: 'Kichik tomonga.' },
    ],
  },
};
