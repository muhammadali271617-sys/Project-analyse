// O‘zbekcha darslar, 3-to‘plam: scf, incr, consPL, tax, rec, ratio, prov, sp. Bloklar va savollar rus darslari bilan indeks bo‘yicha mos.
export default {
  scf: {
    blocks: [
      { title: 'Pul oqimlari hisoboti nima uchun', html: 'Foyda va pul — turli narsalar: kompaniya foydali bo‘lib, shu bilan birga pulsiz qolishi mumkin (hammasi zaxira va debitorlik qarziga ketgan). <b>Statement of cash flows</b> (IAS 7) yil davomida pul qayerdan kelgani va qayerga ketganini uch bo‘limda ko‘rsatadi:<ul><li><b>Operating</b> — asosiy faoliyat;</li><li><b>Investing</b> — PPE va investitsiyalarni sotib olish va sotish;</li><li><b>Financing</b> — aksiyalar, kreditlar, dividendlar.</li></ul>' },
      { title: 'Indirect method', html: '<b>Profit before tax</b> dan boshlaymiz va uni pulga aylantiramiz:<ol><li>+ pulsiz xarajatlar (amortizatsiya, chiqib ketishdan zarar), − pulsiz daromadlar (chiqib ketishdan foyda);</li><li>+ finance costs (ularni alohida to‘lov sifatida ko‘rsatamiz);</li><li>aylanma kapital o‘zgarishlari: zaxira va debitorlik qarzining o‘sishi — minus, kamayishi — plyus; kreditorlik qarzining o‘sishi — plyus, kamayishi — minus;</li><li>− to‘langan foizlar va soliq.</li></ol>' },
      { title: 'Misol: cash from operating activities', html: 'PBT 50,000; amortizatsiya 12,000; dastgoh sotuvidan foyda 2,000; receivables 5,000 ga o‘sdi; inventory 4,000 ga kamaydi; payables 3,000 ga o‘sdi; to‘langan foizlar 1,500 va soliq 8,000.<br>50,000 + 12,000 − 2,000 − 5,000 + 4,000 + 3,000 = 62,000<br>62,000 − 1,500 − 8,000 = <b>52,500</b>' },
      { title: 'Qancha soliq to‘langan', name: 'Tax payable', dr: ['To‘langan (Bank) — balanslovchi', 'Yakuniy qoldiq'], cr: ['Boshlang‘ich qoldiq', 'P&L dagi xarajat'] },
      { title: 'Qancha PPE sotib olingan', name: 'PPE (carrying amount)', dr: ['Boshlang‘ich qoldiq', 'Xaridlar — balanslovchi'], cr: ['Amortizatsiya', 'CA bo‘yicha chiqib ketishlar', 'Yakuniy qoldiq'] },
      { title: 'PPE xaridlari', f: 'Xaridlar = yakuniy CA − boshlang‘ich CA + amortizatsiya + chiqib ketishlar CA si − qayta baholash', calc: '130,000 − 100,000 + 15,000 + 5,000 − 0 = <b>50,000</b>' },
      { title: 'Investing va financing', html: '<b>Investing:</b> PPE xaridi (−), PPE sotuvidan tushum (+, foyda emas, to‘liq proceeds), olingan foizlar va dividendlar (ko‘pincha shu yerda).<br><b>Financing:</b> aksiya chiqarish (+), kredit olish va qaytarish, to‘langan dividendlar (IAS 7 bo‘yicha operating da ham mumkin).<br>Pulsiz operatsiyalar (bonus issue, qayta baholash) hisobotga kirmaydi.' },
      { title: 'Tipik xatolar', items: ['Chiqib ketishdan foydani ayirish o‘rniga qo‘shish.', 'Investing da proceeds emas, sotuvdan foydani ko‘rsatish.', 'Debitorlik qarzi o‘zgarishining ishorasini adashtirish: uning o‘sishi — minus.', 'Bonus issue yoki revaluation ni cash flow ga kiritish.', 'To‘langan soliq o‘rniga soliq xarajatini olish.'] },
      { html: 'Soliq, foizlar, PPE va kreditlar uchun T-hisob chizing: boshlang‘ich + hisoblangan − yakuniy = to‘lov. Bu vaqtni tejaydi va ishoralardagi xatolardan saqlaydi.' },
    ],
    check: [
      { q: 'Receivables $5,000 ga o‘sdi. Indirect method da:', o: ['$5,000 ni ayirish', '$5,000 ni qo‘shish', 'Hisobga olmaslik', 'Investing da ko‘rsatish'], ex: 'Pul debitorlik qarziga bog‘langan.' },
      { q: 'Tax payable boshida $6,000, oxirida $9,000, xarajat $14,000. Qancha to‘langan?', o: ['$11,000', '$14,000', '$17,000', '$5,000'], ex: '6 + 14 − 9.' },
      { q: 'Dastgoh $7,000 ga sotildi (foyda $2,000), investing da:', o: ['+$7,000', '+$2,000', '+$5,000', '−$2,000'], ex: 'Proceeds ko‘rsatiladi.' },
    ],
  },

  incr: {
    blocks: [
      { title: 'To‘liq bo‘lmagan yozuvlar', html: 'Ko‘p kichik bizneslar ikki tomonlama yozuv yuritmaydi. Faqat bank ko‘chirmalari, qoldiqlar va alohida hujjatlar bor. Vazifa — yetishmayotgan raqamlarni tiklash (sotuvlar, xaridlar, drawings, foyda). Vositalar:<ul><li>balans tenglamasi va <b>net assets approach</b>;</li><li>receivables, payables, cash, bank <b>T-hisoblari</b> — balanslovchi raqam bilan;</li><li><b>mark-up va margin</b>.</li></ul>' },
      { title: 'Net assets orqali foyda', f: 'Profit = Net assets o‘sishi + Drawings − Capital introduced', calc: 'Net assets 40,000 → 52,000; drawings 16,000; kiritilgan 5,000 → 12,000 + 16,000 − 5,000 = <b>23,000</b>' },
      { title: 'Receivables T-hisobidan kreditga sotuvlar', name: 'Receivables', dr: ['Boshlang‘ich qoldiq', 'Credit sales — balanslovchi'], cr: ['Xaridorlardan olingan', 'Hisobdan chiqarilgan umidsiz qarzlar', 'Yakuniy qoldiq'] },
      { title: 'Mark-up va margin', html: '<b>Mark-up</b> — foyda cost ga nisbatan %. <b>Margin</b> — foyda tushumga nisbatan %.<br>Mark-up 25%: cost 100, GP 25, sales 125 → margin 25/125 = 20%.<br>O‘tkazish: margin = MU/(100 + MU); MU = margin/(100 − margin).' },
      { title: 'Misol: yo‘qolgan zaxiralar', html: 'Omborda yong‘in. Opening inventory $12,000, purchases $96,000, yong‘ingacha sotuvlar $120,000, margin 25%. $8,000 lik zaxira saqlanib qoldi.<br>COS = 120,000 × 75% = 90,000. Bo‘lishi kerak: 12,000 + 96,000 − 90,000 = 18,000. Yo‘qolgan: 18,000 − 8,000 = <b>$10,000</b>.' },
      { title: 'Misol: kassadan drawings', html: 'Kassa: boshida $500, oxirida $700. Naqd tushum $60,000; kassadan $4,000 xarajat to‘langan; bankka $50,000 kiritilgan; qolganini egasi olgan.<br>500 + 60,000 − 4,000 − 50,000 − 700 = <b>$5,800</b> drawings.' },
      { title: 'Boshlang‘ich kapital', f: 'Opening capital = Boshlang‘ich aktivlar − Boshlang‘ich majburiyatlar', calc: 'Furgon 8,000 + zaxiralar 3,000 + debitorlik 2,000 + bank 1,000 − kreditorlik 2,500 = <b>11,500</b>' },
      { title: 'Tipik xatolar', items: ['Mark-up va margin ni adashtirish.', 'Net assets approach da capital introduced ni unutish.', 'Boshlang‘ich debitorlik qarzini T-hisobning kreditiga qo‘yish.', 'Egasi olgan tovarni drawings da hisobga olmaslik.', 'Boshlang‘ich kapitalni hisoblashda overdraft ni aktiv deb hisoblash.'] },
      { html: 'Avval qaysi raqam noma’lumligini aniqlang va u yagona balanslovchi bo‘lgan hisobni tanlang. Bu hisobdagi qolgan barcha summalar ma’lum bo‘lishi kerak.' },
    ],
    check: [
      { q: 'Mark-up 50%. Bu qanday margin?', o: ['33⅓%', '50%', '25%', '66⅔%'], ex: '50/150.' },
      { q: 'Net assets $10,000 ga o‘sdi, drawings $8,000, kiritilgan $3,000. Foyda?', o: ['$15,000', '$21,000', '$5,000', '$10,000'], ex: '10 + 8 − 3.' },
      { q: 'Receivables: boshida 4,000, oxirida 6,000, olingan 30,000. Credit sales?', o: ['$32,000', '$28,000', '$30,000', '$36,000'], ex: '30 + 6 − 4.' },
    ],
  },

  consPL: {
    blocks: [
      { title: 'Konsolidatsiyalangan P&L', html: 'Konsolidatsiyalangan statement of profit or loss P va S daromad va xarajatlarini <b>qatorma-qator 100%</b> qo‘shadi, so‘ng:<ul><li>guruh ichidagi sotuv va xaridlarni chiqaradi;</li><li>PURP ni cost of sales ga qo‘shadi;</li><li>guruh ichidagi foizlar va dividendlarni chiqaradi;</li><li>fair value adjustments bo‘yicha qo‘shimcha amortizatsiya va goodwill impairment ini hisobga oladi;</li><li>pastda foydani <b>owners of P</b> va <b>NCI</b> o‘rtasida bo‘ladi.</li></ul>' },
      { title: 'Yil o‘rtasida sotib olish', html: 'S natijalari faqat <b>sotib olingan sanadan</b> boshlab kiritiladi. Agar S 1-oktabrda sotib olingan, yil esa 31-dekabrgacha bo‘lsa, uning tushum va xarajatlarining 3/12 qismini olamiz. S ning sotib olishgacha foydasi — pre-acquisition, guruh P&L iga kirmaydi.' },
      { title: 'Misol: revenue va COS', html: 'Revenue: P $500,000, S $300,000. COS: P $300,000, S $200,000. S P ga $40,000 ga tovar sotdi, P da 50% mark-up bilan $15,000 lik tovar qoldi → PURP 15,000 × 50/150 = $5,000.<br>Revenue = 500 + 300 − 40 = <b>$760,000</b>. COS = 300 + 200 − 40 + 5 = <b>$465,000</b>.' },
      { title: 'Guruh ichidagi sotuv va PURP ni chiqaramiz', rows: ['Revenue', 'Cost of sales', 'Cost of sales (PURP)', 'Inventory'], note: 'Guruh ichidagi sotuv va xarid bir-birini yopadi; PURP COS ni oshiradi.' },
      { title: 'NCI ga tegishli foyda', f: 'NCI share = NCI% × (S ning sotib olishdan keyingi foydasi − PURP, agar sotuvchi S bo‘lsa − FV bo‘yicha qo‘shimcha amortizatsiya − FV usulida impairment)', calc: 'S foydasi 80,000, PURP (S) 5,000, NCI 25% → 25% × 75,000 = <b>18,750</b>' },
      { title: 'P&L da associate', html: 'Associate qatorma-qator konsolidatsiya qilinmaydi. P&L da bitta qator bilan <b>share of profit of associate</b> ko‘rsatiladi = P% × associate foydasi (PURP va impairment ulushini ayirib). Qator profit from operations dan keyin va profit before tax dan oldin keladi. Associate dan dividendlar daromad hisoblanmaydi.' },
      { title: 'Misol: associate', html: 'P A ning 30% iga egalik qiladi. A foydasi $50,000. A P ga $6,000 foyda bilan tovar sotdi, butun tovar P da.<br>PURP ulushi: 30% × 6,000 = 1,800. Share of profit = 15,000 − 1,800 = <b>$13,200</b>.' },
      { title: 'Tipik xatolar', items: ['Yil o‘rtasida sotib olinganda S ni butun yil uchun kiritish.', 'PURP uchun COS ni oshirish o‘rniga kamaytirish.', 'S yoki associate dan dividendlarni guruh daromadi sifatida ko‘rsatish.', 'Sotuvchi P bo‘lganda PURP ni NCI ga taqsimlash.', 'Guruh ichidagi foizlarni chiqarishni unutish.'] },
      { html: 'Avval vaqt nisbatini qiling (S guruhda necha oy), keyin guruh ichidagi tuzatishlar va faqat oxirida NCI share.' },
    ],
    check: [
      { q: 'S 1-iyulda sotib olingan, yil 31.12 gacha, S ning yillik tushumi $600,000. Consolidated revenue ga (guruh ichisiz):', o: ['$300,000', '$600,000', '$150,000', '$0'], ex: '6/12.' },
      { q: 'Guruh ichidagi sotuvlar $50,000. Consolidated revenue va COS:', o: ['Ikkalasi ham $50,000 ga kamayadi', 'Faqat revenue −$50,000', 'Faqat COS +$50,000', 'O‘zgarmaydi'], ex: 'Dr Revenue / Cr COS.' },
      { q: 'Guruh foydasi $120,000, NCI share $15,000. Attributable to owners of P?', o: ['$105,000', '$120,000', '$135,000', '$15,000'], ex: '120 − 15.' },
    ],
  },

  tax: {
    blocks: [
      { title: 'Sales tax qanday ishlaydi', html: 'Sales tax (QQS) — bilvosita soliq. Ro‘yxatdan o‘tgan biznes:<ul><li>o‘z sotuvlariga <b>output tax</b> hisoblaydi va uni xaridorlardan oladi;</li><li>yetkazib beruvchilarga <b>input tax</b> to‘laydi va uni qaytarib oladi;</li><li>davlatga farqni o‘tkazadi: output − input.</li></ul>Biznes uchun bu daromad ham, xarajat ham emas: soliq balans orqali o‘tadi. Revenue va purchases <b>soliqsiz</b> (net), receivables va payables — soliq bilan (gross) yoziladi.' },
      { title: 'Summadan soliq', f: 'Net dan: net × stavka. Gross dan: gross × stavka/(100 + stavka)', calc: '20% da gross 4,800: 4,800 × 20/120 = <b>800</b>; net = 4,000' },
      { title: 'Kreditga sotuv $1,000 + 20%', rows: ['Receivables', 'Revenue', 'Sales tax (output)'], note: 'Xaridor gross summani qarzdor; tushum — net.' },
      { title: 'Kreditga xarid $500 + 20%', rows: ['Purchases', 'Sales tax (input)', 'Payables'], note: 'Input tax davlat oldidagi qarzni kamaytiradi.' },
      { title: 'Chorak uchun sales tax hisobi', name: 'Sales tax', dr: ['Input tax', 'To‘langan (Bank)', 'Yakuniy qoldiq (to‘lanadigan)'], cr: ['Boshlang‘ich qoldiq', 'Output tax'] },
      { title: 'Qoldiq va balans', html: 'Kredit qoldiq — <b>to‘lanadigan</b> soliq: current liability. Debet qoldiq — <b>qaytariladigan</b>: current asset (davlatdan receivable).' },
      { title: 'Alohida holatlar', html: '<ul><li><b>Ro‘yxatdan o‘tmagan</b> — input tax qaytarilmaydi va xaridlar yoki aktiv qiymatiga kiritiladi.</li><li><b>Qaytarilmaydigan soliq</b> (masalan, yengil avtomobil bo‘yicha) aktiv cost iga kiritiladi va amortizatsiya qilinadi.</li><li><b>Trade discount</b> soliq hisoblanadigan summani kamaytiradi.</li><li>Tovarni yetkazib beruvchiga qaytarish input tax ni kamaytiradi; xaridorga credit note output tax ni kamaytiradi.</li></ul>' },
      { title: 'Misol: to‘lanadigan soliq', html: 'Stavka 20%. Soliq bilan sotuvlar $360,000; soliqsiz xaridlar $200,000; xaridorlardan soliqsiz qaytarishlar $6,000.<br>Output: 360,000 × 20/120 = 60,000; qaytarishlar bo‘yicha 1,200 soliqni ayiramiz → 58,800. Input: 40,000. To‘lanadigan: <b>$18,800</b>.' },
      { title: 'Tipik xatolar', items: ['Gross dan soliqni gross × stavka deb hisoblash.', 'Tushumni soliq bilan yozish.', 'Ro‘yxatdan o‘tmagan biznesda soliqni qaytarib olish.', 'Qoldiqni adashtirish: kredit — to‘lanadigan, debet — qaytariladigan.', 'Sales tax ro‘yxatdan o‘tgan biznesning gross profit iga ta’sir qiladi deb hisoblash.'] },
      { html: 'Avval summa net yoki gross berilganini tushuning. «Soliq bilan», «soliqni o‘z ichiga olgan», «gross» so‘zlari 20% emas, 20/120 degani.' },
    ],
    check: [
      { q: 'Gross $2,400, stavka 20%. Soliq?', o: ['$400', '$480', '$2,000', '$200'], ex: '2,400 × 20/120.' },
      { q: 'Davr oxirida sales tax ning debet qoldig‘i:', o: ['Current asset', 'Current liability', 'Xarajat', 'Daromad'], ex: 'Qaytariladigan.' },
      { q: 'Ro‘yxatdan o‘tmagan biznes $5,000 + 12% ga tovar sotib oldi. Purchases?', o: ['$5,600', '$5,000', '$600', '$4,400'], ex: 'Soliq qaytarilmaydi.' },
      { q: 'Output $30,000, input $22,000. To‘lanadigan:', o: ['$8,000', '$52,000', '$22,000', '$30,000'], ex: 'Farq.' },
    ],
  },

  rec: {
    blocks: [
      { title: 'Umidsiz va shubhali qarzlar', html: 'Hamma xaridorlar ham to‘lamaydi. Hisob ikki bosqichda yuritiladi:<ul><li><b>Irrecoverable debt</b> — qarz aniq qaytarilmaydi (bankrotlik). U <b>hisobdan chiqariladi</b>: receivables dan olib tashlanadi, P&L da xarajat.</li><li><b>Allowance for receivables</b> — qaytarilmasligi mumkin bo‘lgan qarzlar uchun zaxira. Bu balansda receivables ni kamaytiradigan kredit qoldiq. P&L ga faqat zaxiraning <b>o‘zgarishi</b> boradi.</li></ul>' },
      { title: '$2,000 umidsiz qarzni hisobdan chiqarish', rows: ['Irrecoverable debts expense', 'Receivables'], note: 'Avval hisobdan chiqarish, keyin zaxira qolgan debitorlik qarzidan hisoblanadi.' },
      { title: 'Misol: yil xarajati', html: '$2,000 hisobdan chiqarishgacha receivables $50,000. Zaxira 5%, boshida $1,800.<br>1) Hisobdan chiqarish: 2,000.<br>2) Yangi zaxira: 5% × 48,000 = 2,400; o‘sish 600.<br>3) P&L dagi xarajat: 2,000 + 600 = <b>$2,600</b>.<br>Balansda: receivables 48,000 − allowance 2,400 = <b>$45,600</b>.' },
      { title: 'Zaxirani $600 ga oshirish', rows: ['Irrecoverable debts expense', 'Allowance for receivables'], note: 'Agar zaxira kamaysa — yozuv teskari, xarajat kamayadi.' },
      { title: 'Specific va general allowance, ageing', html: '<b>Specific</b> — aniq shubhali xaridor bo‘yicha zaxira. <b>General</b> — qolgan debitorlik qarzidan foiz. <b>Ageing analysis</b> — qarz qanchalik eski bo‘lsa, foiz shuncha yuqori: masalan, 30 kungacha 1%, 31–90 kun 5%, 90 dan ortiq — 30%.' },
      { title: 'Xaridor o‘tgan yili hisobdan chiqarilgan qarzni to‘ladi ($700)', rows: ['Bank', 'Irrecoverable debts expense'], note: 'Qarz receivables da endi yo‘q — xarajatning kamayishini tan olamiz.' },
      { title: 'Irrecoverable debts bo‘yicha xarajat', f: 'Hisobdan chiqarishlar + (yakuniy zaxira − boshlang‘ich zaxira) − hisobdan chiqarilgan qarzlarning qaytishi', calc: '2,000 + (3,800 − 5,000) − 400 = <b>400</b>' },
      { title: 'Tipik xatolar', items: ['Zaxirani umidsiz qarzlarni hisobdan chiqarishdan oldin hisoblash.', 'Xarajatga o‘zgarishni emas, butun zaxirani kiritish.', 'Receivables control account ni zaxiraga kamaytirish — zaxira alohida hisob.', 'Aniq umidsiz bo‘lgan qarzga specific allowance yaratish (u hisobdan chiqariladi).', 'Qaytgan qarzni revenue orqali tiklash.'] },
      { html: 'Tartib doim bir xil: 1) umidsizlarini hisobdan chiqarish; 2) qoldiqdan yangi zaxirani hisoblash; 3) xarajat = hisobdan chiqarishlar + zaxira o‘zgarishi.' },
    ],
    check: [
      { q: 'Zaxira $8,000 dan $6,500 ga kamaydi. Foydaga ta’siri:', o: ['+$1,500', '−$1,500', '−$6,500', 'Yo‘q'], ex: 'Zaxiraning kamayishi xarajatni kamaytiradi.' },
      { q: 'Receivables $80,000 (hisobdan chiqarishdan keyin), zaxira 5%, boshida $3,000. P&L dagi o‘zgarish:', o: ['Xarajat $1,000', 'Xarajat $4,000', 'Daromad $1,000', 'Xarajat $3,000'], ex: '4,000 − 3,000.' },
      { q: 'Balansda allowance for receivables:', o: ['Receivables ni kamaytiradi', 'Liabilities da ko‘rsatiladi', 'Receivables ni oshiradi', 'Equity da ko‘rsatiladi'], ex: 'Contra-aktiv.' },
    ],
  },

  ratio: {
    blocks: [
      { title: 'Koeffitsiyentlar nima uchun', html: 'Koeffitsiyentlar kompaniyani o‘tgan yil va raqobatchilar bilan solishtirishga yordam beradi. Ularning to‘rt guruhi bor: <b>rentabellik</b>, <b>likvidlik</b>, <b>aylanma kapital samaradorligi</b> va <b>qarz yuki</b>. Imtihonda faqat hisoblash emas, o‘zgarishni <b>tushuntirish</b> ham muhim.' },
      { title: 'Rentabellik', f: 'ROCE = PBIT / (Equity + Non-current liabilities) × 100; GP margin = GP / Revenue × 100; Operating margin = PBIT / Revenue × 100; Asset turnover = Revenue / Capital employed', calc: 'Revenue 5,000; GP 1,500; PBIT 600; CE 4,000 → ROCE 15%, GP margin 30%, operating margin 12%, asset turnover 1.25 (12% × 1.25 = 15%)' },
      { title: 'Likvidlik', f: 'Current ratio = CA / CL; Quick ratio = (CA − Inventory) / CL', calc: 'CA 900, inventory 400, CL 500 → current 1.8, quick 1.0' },
      { title: 'Aylanma kapital', f: 'Inventory days = Inventory / COS × 365; Receivables days = Receivables / Revenue × 365; Payables days = Payables / COS × 365', calc: 'Revenue 5,000, receivables 600 → 43.8 kun' },
      { title: 'Qarz yuki', f: 'Gearing = Debt / (Debt + Equity) × 100; Interest cover = PBIT / Finance costs', calc: 'Debt 1,000, equity 3,000 → gearing 25%; PBIT 600, foizlar 80 → cover 7.5' },
      { title: 'Misol: o‘zgarishlarni tushuntiramiz', html: 'Tushum o‘sganda <b>GP margin tushdi</b> → hajm uchun chegirmalar, xaridlar qimmatlashgani, assortiment o‘zgargani.<br><b>Receivables days</b> 30 dan 55 ga <b>o‘sdi</b> → yirik mijozlarga muddat berilgan yoki qarzlar yomonroq undirilmoqda.<br><b>Payables days o‘sdi</b>, pul esa kamaydi → kompaniya pul yetishmagani sababli to‘lovni kechiktirmoqda.<br>Binolar qayta baholangandan keyin <b>ROCE tushdi</b> → kapital o‘sdi, foyda esa yo‘q.' },
      { title: 'Tahlil cheklovlari', html: 'Turli hisob siyosatlari (qayta baholash yoki cost, FIFO yoki AVCO), tarixiy ma’lumotlar, hisobot sanasidagi mavsumiylik, bir martalik operatsiyalar, turli sohalar. Koeffitsiyent — xulosa emas, <b>signal</b>.' },
      { title: 'Tipik xatolar', items: ['ROCE ni foizlardan keyingi foydadan hisoblash — PBIT kerak.', 'Capital employed ga current liabilities ni kiritish.', 'Inventory va payables days uchun COS o‘rniga revenue ni olish.', 'GP margin o‘zgarishini reklama xarajatlari o‘sishi bilan tushuntirish (bu distribution costs).', 'Koeffitsiyent o‘sishini sabab va oqibatsiz tasvirlash.'] },
      { html: 'Yozma javoblarda sxemadan foydalaning: nima o‘zgardi → shartdan mumkin bo‘lgan sabab → bu nima uchun muhim. Umumiy so‘zlarga emas, masaladagi faktlarga tayaning.' },
    ],
    check: [
      { q: 'PBIT 800, equity 3,000, non-current liabilities 1,000. ROCE?', o: ['20%', '26.7%', '16%', '80%'], ex: '800/4,000.' },
      { q: 'CA 600, inventory 200, CL 400. Quick ratio?', o: ['1.0', '1.5', '0.5', '2.0'], ex: '(600 − 200)/400.' },
      { q: 'Aksiya chiqarish va kreditni qaytarish. Gearing:', o: ['Kamayadi', 'O‘sadi', 'O‘zgarmaydi', 'Manfiy bo‘ladi'], ex: 'Qarz ↓, equity ↑.' },
    ],
  },

  prov: {
    blocks: [
      { title: 'Provision nima', html: '<b>Provision</b> (IAS 37) — muddati yoki summasi noaniq majburiyat. Faqat <b>uchala</b> shart bajarilsa tan olinadi:<ol><li><b>o‘tgan voqea</b> natijasida <b>present obligation</b> (huquqiy yoki constructive);</li><li>resurslarning <b>probable</b> chiqib ketishi (bo‘lmasligidan ko‘ra bo‘lishi ehtimoliyroq);</li><li>summani <b>ishonchli baholash</b> mumkin.</li></ol>' },
      { title: 'Constructive obligation', html: 'Majburiyat faqat shartnoma yoki qonundan emas, balki boshqalarda kutish uyg‘otadigan <b>shakllangan amaliyot</b> yoki <b>ommaviy bayonotlar</b>dan ham paydo bo‘lishi mumkin. Misol: do‘kon doim chek bo‘lmasa ham pulni qaytaradi va xaridorlar buni biladi; kompaniya ifloslangan yerni tozalashni ochiq va’da qilgan.' },
      { title: 'Contingent liabilities va assets', html: '<b>Contingent liability</b> — mumkin bo‘lgan majburiyat yoki chiqib ketish probable emas (possible): faqat <b>ochib berish</b>; agar remote bo‘lsa — hech narsa.<br><b>Contingent asset</b>: virtually certain → aktiv tan olinadi; probable → ochib berish; aks holda — hech narsa.' },
      { title: 'Baholash: expected value', f: 'Provision = ko‘p holatlar uchun Σ (ehtimollik × summa)', calc: '1,000 ta tovar: 10% $50 dan ta’mir va 2% $400 dan almashtirish → 100 × 50 + 20 × 400 = <b>13,000</b>' },
      { title: 'Kafolat provizionini yaratish', rows: ['Warranty expense', 'Provision for warranties'], note: 'Provizion har yili qayta ko‘rib chiqiladi; P&L ga uning o‘zgarishi boradi.' },
      { title: 'Misol: provizion o‘zgarishi', html: 'Boshida provizion $20,000; yil davomida $8,000 ishlatilgan; oxirida $25,000 kerak.<br>Ishlatilgandan keyingi qoldiq 12,000 → 13,000 qo‘shish kerak → P&L dagi xarajat <b>$13,000</b>.<br>Agar provizion ishlatilmasdan 80,000 dan 65,000 ga kamaysa — foyda <b>+15,000</b>.' },
      { title: 'Nima mumkin emas', html: 'Kelgusi operatsion zararlar, rejali ta’mir (present obligation yo‘q) va reja batafsil tasdiqlanmaguncha hamda ta’sirlangan odamlarga e’lon qilinmaguncha qayta tuzilish uchun provizion yaratish mumkin emas. Sug‘urta kompaniyasidan qoplama faqat virtually certain bo‘lsa alohida aktiv sifatida tan olinadi — provizion kamaytirilmaydi.' },
      { title: 'Tipik xatolar', items: ['Provizionni tan olish uchun shartnoma talab qilish.', 'Probable ehtimollikda contingent asset ni tan olish.', 'Foydani «tekislash» uchun kelgusi zararlarga provizion yaratish.', 'Balansda sug‘urta qoplamasini provizionidan ayirish.', 'P&L ga provizion o‘zgarishi o‘rniga butun provizionni olish.'] },
      { html: 'Ehtimolliklar jadvalidan foydalaning: probable → provision; possible → ochib berish; remote → hech narsa. Aktivlar uchun chegara yuqoriroq: faqat virtually certain tan olinadi.' },
    ],
    check: [
      { q: 'Da’vo, yutqazish possible, summa baholangan. Bu:', o: ['Contingent liability — ochib berish', 'Provision', 'Hech narsa', 'Contingent asset'], ex: 'Chiqib ketish probable emas.' },
      { q: 'Probable ehtimollikdagi contingent asset:', o: ['Ochib beriladi', 'Tan olinadi', 'Aks ettirilmaydi', 'Provizionlarni kamaytiradi'], ex: 'Tan olish — faqat virtually certain.' },
      { q: 'Boshida provizion $10,000, ishlatilgan $4,000, kerak $9,000. Xarajat?', o: ['$3,000', '$9,000', '$5,000', '$1,000'], ex: '9 − (10 − 4).' },
    ],
  },

  sp: {
    blocks: [
      { title: 'Sotuvlar va xaridlar', html: 'Tushum (revenue) — asosiy tovar sotuvi minus qaytarishlar (sales returns). Xaridlar (purchases) — qayta sotish uchun tovar minus yetkazib beruvchilarga qaytarishlar (purchase returns). Bizgacha yetkazish (<b>carriage inwards</b>) cost of sales ga kiradi; xaridorlarga yetkazish (<b>carriage outwards</b>) — distribution costs.' },
      { title: 'Ikki xil chegirma', html: '<b>Trade discount</b> — prays-varaqdan chegirma (ulgurji, doimiy mijoz). To‘g‘ridan-to‘g‘ri hisob-fakturada ayiriladi, alohida hisobga olinmaydi.<br><b>Settlement discount</b> — erta to‘lov uchun chegirma. IFRS 15 bo‘yicha sotuvchida bu <b>variable consideration</b>: agar xaridor undan foydalanishi kutilsa, tushum darhol chegirma ayirilgan holda tan olinadi.<br>Xaridorda olingan chegirma — <b>discount received</b>, chegirma haqiqatda olinganda boshqa daromad.' },
      { title: 'Misol: ikkala chegirma', html: 'Prays $10,000, trade discount 10%, settlement 5% (xaridor olishi kutiladi).<br>Trade dan keyin: 9,000. Tushum: 9,000 × 95% = <b>$8,550</b>.' },
      { title: '$20,000 lik sotuv, kutilgan chegirma 5%', rows: ['Receivables', 'Revenue'], note: 'Agar xaridor baribir to‘liq to‘lasa: Dr Bank 20,000 / Cr Receivables 19,000 / Cr Revenue 1,000.' },
      { title: 'Xaridor (biz) yetkazib beruvchiga chegirma bilan to‘laymiz', rows: ['Payables', 'Bank', 'Discount received'], note: 'Discount received — xaridorda daromad.' },
      { title: 'Cost of sales', f: 'COS = Opening inventory + Purchases + Carriage inwards − Purchase returns − Closing inventory', calc: '8,000 + 50,000 + 1,500 − 2,000 − 10,000 = <b>47,500</b>' },
      { title: 'Misol: tasniflash xatosi', html: 'Gross profit $60,000, lekin $3,000 carriage outwards xato bilan COS da. Tuzatilgan GP: <b>$63,000</b>. Net profit o‘zgarmaydi — xarajat distribution costs ga ko‘chadi.' },
      { title: 'Tipik xatolar', items: ['Trade discount ni alohida qator qilib yozish.', 'Kutilgan settlement discount ni sotuvchida xarajat sifatida ko‘rsatish.', 'Carriage outwards ni cost of sales ga kiritish.', 'Purchase returns ni xaridlarga qo‘shish.', 'Sale or return tovarlari bo‘yicha tushumni xaridor qabul qilmasdan tan olish.'] },
      { html: 'Har bir chegirma uchun so‘rang: «u kimniki va qachon ma’lum?» Trade — darhol narxda. Sotuvchida settlement — sotuv paytidagi kutish bo‘yicha. Xaridorda discount received — to‘lovda.' },
    ],
    check: [
      { q: 'Prays $5,000, trade 20%, settlement 4% (kutiladi). Revenue?', o: ['$3,840', '$4,000', '$4,800', '$5,000'], ex: '5,000 × 0.8 × 0.96.' },
      { q: 'Carriage outwards tegishli:', o: ['Distribution costs', 'Cost of sales', 'Administrative expenses', 'Revenue'], ex: 'Xaridorlarga yetkazish.' },
      { q: 'Opening 6,000, purchases 40,000, purchase returns 1,000, closing 8,000. COS?', o: ['$37,000', '$39,000', '$35,000', '$45,000'], ex: '6 + 40 − 1 − 8.' },
    ],
  },
};
