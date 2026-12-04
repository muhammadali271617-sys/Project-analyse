// O‘zbekcha nazariya, 5-to‘plam: err, tb, incr, fs.
export default {
  err: {
    hint: 'Qadamlar: nima qilingan → nima bo‘lishi kerak edi → farq. Ikkinchi tomon yo‘q — suspense ishlatamiz. Omission/commission/principle/original entry/reversal/compensating xatolari TB ni buzmaydi.',
    theory: `
<h3>TB balansini BUZMAYDIGAN xatolar</h3>
<table class="tbl"><tr><th>Turi</th><th>Misol</th></tr>
<tr><td><b>Omission</b> (tushirib qoldirish)</td><td>Yetkazib beruvchi hisob-fakturasi umuman yozilmagan</td></tr>
<tr><td><b>Commission</b> (shu turdagi boshqa hisob)</td><td>A mijozdan to‘lov B mijozga yozilgan; telefon elektr energiyasiga yozilgan</td></tr>
<tr><td><b>Principle</b> (boshqa turdagi hisob)</td><td>Stanok xaridi ta’mir sifatida yozilgan (capital vs revenue)</td></tr>
<tr><td><b>Original entry</b> (ikkala tomonda noto‘g‘ri summa)</td><td>$1,520 lik hisob-faktura ikkala tomonda $1,250 deb yozilgan</td></tr>
<tr><td><b>Reversal of entries</b></td><td>Dr va Cr o‘rni almashgan</td></tr>
<tr><td><b>Compensating</b></td><td>Teng summali ikki xato bir-birini yo‘qqa chiqaradi</td></tr></table>
<h3>Balansni buzadigan xatolar → suspense account</h3>
<ul><li>Faqat bitta tomon yozilgan (single-sided entry);</li><li>Ikkala yozuv bir tomonda (ikki debet);</li><li>Dr va Cr da turli summalar (bir tomonda raqamlar o‘rni almashgan);</li><li>Hisobni noto‘g‘ri qo‘shish (casting); TB tuzishda qoldiq tushib qolgan.</li></ul>
<p>Agar TB mos kelmasa, farq vaqtincha <b>suspense account</b>ga qo‘yiladi: debet ko‘p bo‘lsa — suspense <b>kredit</b>, va aksincha. Barcha xatolar tuzatilgach suspense = 0.</p>
<h3>Tuzatuvchi jurnalni qanday yozish kerak</h3>
<ol><li>Nima qilingan? 2. Nima bo‘lishi kerak edi? 3. Farq → provodka. Agar bir tomon “yo‘q” bo‘lsa — ikkinchi tomon suspense bo‘ladi.</li></ol>
<div class="plant"><b>Zavod misoli.</b> Butlovchi qismlar yetkazib beruvchisiga $7,450 to‘lov cash book’da to‘g‘ri, payables hisobida esa $7,540 deb yozilgan. Debet $90 ga oshib ketgan → TB da suspense Cr $90. Tuzatish: <b>Dr Suspense 90 / Cr Payables 90</b>.</div>
<h3>Foydaga ta’siri</h3>
<p>Tuzatish faqat P&L hisobiga (daromad/xarajat, COS, yakuniy zaxira) tegsa foydaga ta’sir qiladi. Balans hisoblari orasidagi o‘tkazma foydani o‘zgartirmaydi.</p>
<div class="trap"><b>Imtihon tuzog‘i:</b> “$200 discount received discount received hisobining debetiga yozilgan” — xato 2 × 200 = $400 (kredit o‘rniga debet). Raqamlar o‘rni almashish xatosi esa doim 9 ga karrali (masalan, 7,540 − 7,450 = 90).</div>
<div class="hack"><b>Eslab qolish usuli:</b> TB farqini 9 ga bo‘ling — bo‘linsa, raqamlar o‘rni almashganini qidiring; 2 ga bo‘ling — noto‘g‘ri tomonga yozilgan yozuvni qidiring.</div>
`,
  },
  tb: {
    hint: 'Debet qoldiqlar: aktivlar, xarajatlar, drawings. Kredit: majburiyatlar, kapital, daromadlar. TB dagi inventory — opening.',
    theory: `
<h3>Trial balance (sinov balansi)</h3>
<p>Bosh kitobdagi barcha hisoblar qoldiqlari ro‘yxati: debetlar bir ustunda, kreditlar boshqasida. Jamlar teng bo‘lishi kerak — bu ikki tomonlama yozuv arifmetikasini tekshiradi, lekin xato yo‘qligini <b>kafolatlamaydi</b>.</p>
<p><b>Debet qoldiqlar</b>: aktivlar, xarajatlar, drawings, purchases, sales returns, carriage. <b>Kredit qoldiqlar</b>: majburiyatlar, kapital, daromad (revenue), purchase returns, accumulated depreciation, allowance, revaluation surplus, retained earnings.</p>
<h3>TB dan hisobotgacha</h3>
<ol><li>TB tuzish, suspense bilan shug‘ullanish.</li><li>Yil oxiri tuzatishlari (year-end adjustments): yakuniy zaxira, amortizatsiya, accruals/prepayments, umidsiz qarzlar va allowance, provisions, soliq, foizlar.</li><li>P&L va SOFP tayyorlash (ko‘pincha <b>extended trial balance</b> orqali).</li><li>Daromad va xarajat hisoblarini P&L ga yopish, foyda — retained earnings’ga (sole trader’da capital’ga).</li></ol>
<p><b>Closing inventory</b>: Dr Inventory (SOFP) / Cr Cost of sales (P&L). TB dagi <b>opening inventory</b> COS ga boradi.</p>
<p><b>Closing entries</b>: Dr Revenue / Cr P&L; Dr P&L / Cr Expenses; foyda: Dr P&L / Cr Retained earnings.</p>
<div class="plant"><b>Zavod misoli.</b> “TechnoDom” TB sida inventory $95,000 — bu <b>opening</b> inventory (yil boshidagi). Yil oxiridagi inventarizatsiya bo‘yicha — $112,000. P&L da: COS = 95,000 + purchases − 112,000; SOFP da — 112,000.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> TB dagi inventory deyarli doim <b>opening</b>. Closing inventory izohlarda beriladi va TB ga kirmaydi (aks holda TB mos kelmaydi).</div>
<div class="hack"><b>Eslab qolish usuli:</b> har bir tuzatishni Dr/Cr provodka sifatida yozing — shunda u hisobotning qaysi ikki qatorini o‘zgartirishi ko‘rinadi.</div>
`,
  },
  incr: {
    hint: 'Profit = ΔNA − capital introduced + drawings. Mark-up — cost’dan; margin — sales’dan. Receivables/payables/cash T-hisoblarini tuzing.',
    theory: `
<h3>Hisob to‘liq bo‘lmaganda</h3>
<p>Kichik bizneslarda (sole traders) ko‘pincha to‘liq ikki tomonlama yozuv yo‘q. Vazifa — yetishmayotgan raqamlarni tiklash.</p>
<h3>1-usul — Net assets (accounting equation)</h3>
<p><b>Closing net assets − Opening net assets = Profit + Capital introduced − Drawings</b>.<br>Bundan: <b>Profit = ΔNet assets − Capital introduced + Drawings</b>.</p>
<h3>2-usul — Hisoblarni tiklash (T-accounts)</h3>
<ul><li><b>Receivables</b>: Opening + Credit sales = Cash received + Discounts + Irrecoverable debts + Returns + Closing → credit sales’ni topamiz.</li>
<li><b>Payables</b>: Opening + Credit purchases = Cash paid + Discounts received + Returns + Closing → purchases’ni topamiz.</li>
<li><b>Cash/Bank</b>: drawings yoki o‘g‘irlangan pulni balanslovchi son sifatida topamiz.</li></ul>
<h3>3-usul — Mark-up va margin</h3>
<p><b>Mark-up</b> — tannarxdan %; <b>margin</b> — sotuvdan %.<br>Mark-up 25% ⇒ Cost 100, GP 25, Sales 125 ⇒ margin = 25/125 = 20%.<br>Formulalar: margin = mark-up/(100+mark-up); mark-up = margin/(100−margin).</p>
<h3>Yo‘qotilgan zaxiralar (yong‘in, o‘g‘irlik)</h3>
<p>Kutilgan yakuniy zaxira = Opening + Purchases − COS (sotuvdan margin orqali). Yo‘qotish = kutilgan − haqiqiy.</p>
<div class="plant"><b>Misol.</b> Texnika ta’mirlash servis markazi (sole trader) — ehtiyot qismlar omborida yong‘in. Opening $12,000, purchases $70,000, sales $96,000, margin 25%. COS = 96,000 × 75% = 72,000. Kutilgan zaxira = 12,000 + 70,000 − 72,000 = 10,000. $2,500 saqlanib qoldi → yo‘qotish <b>$7,500</b>.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> margin va mark-up’ni chalkashtirish — 1-raqamli xato. Margin 20% ≠ mark-up 20%! Foiz nimadan olinganini tekshiring.</div>
<div class="hack"><b>Eslab qolish usuli:</b> doim “Cost — GP — Sales” qatorini foizlarda yozing (masalan, 100 / 25 / 125) va proporsiya bilan hisoblang.</div>
<h3>To‘liq bo‘lmagan yozuvlar uchun asboblar to‘plami</h3>
<p>Tasavvur qiling, do‘kon egasi sizga cheklar va ko‘chirmalar solingan paket olib keldi. To‘liq hisob yo‘q. Nima qilamiz:</p>
<p>1) <b>Opening capital</b> = boshidagi aktivlar − boshidagi majburiyatlar (accounting equation).<br>2) <b>Receivables T-hisobi</b> → credit sales’ni topamiz. <b>Payables T-hisobi</b> → credit purchases.<br>3) <b>Cash/bank account</b> → yetishmayotganini topamiz: drawings, o‘g‘irlangan pul, naqd tushum.<br>4) <b>Mark-up / margin</b> → sales va cost of sales’ni bog‘laymiz, closing inventory yoki yo‘qotishlarni topamiz.</p>
<p><b>Mark-up</b> cost’dan, <b>margin</b> — sales’dan hisoblanadi. Mark-up 25% = margin 20%. Formula: margin = mark-up ÷ (100 + mark-up).</p>
<p>Egasi tovarni o‘ziga olgan — bu <b>drawings</b> (tannarx bo‘yicha Dr Drawings / Cr Purchases). Biznesga o‘z mashinasini olib kirgan — bu <b>capital introduced</b>.</p>
`,
  },
  fs: {
    hint: 'Tartib: Revenue − COS = GP; − distribution − admin = operating profit; − finance costs = PBT; − tax = profit for the year. Dividends — SOCIE; revaluation — OCI.',
    theory: `
<h3>Statement of profit or loss (IAS 1, xarajatlar funksiya bo‘yicha)</h3>
<table class="calc"><tr><td>Revenue</td><td>X</td></tr><tr><td>Cost of sales</td><td>(X)</td></tr><tr class="tot"><td>Gross profit</td><td>X</td></tr><tr><td>Distribution costs</td><td>(X)</td></tr><tr><td>Administrative expenses</td><td>(X)</td></tr><tr><td>Other income</td><td>X</td></tr><tr class="tot"><td>Profit from operations</td><td>X</td></tr><tr><td>Finance costs</td><td>(X)</td></tr><tr class="tot"><td>Profit before tax</td><td>X</td></tr><tr><td>Income tax expense</td><td>(X)</td></tr><tr class="tot"><td>Profit for the year</td><td>X</td></tr><tr><td>Other comprehensive income: revaluation gain</td><td>X</td></tr><tr class="tot"><td>Total comprehensive income</td><td>X</td></tr></table>
<h3>Statement of financial position</h3>
<p><b>Non-current assets</b> (PPE, intangibles, investments) → <b>Current assets</b> (inventories, trade receivables, prepayments, cash) → <b>Equity</b> (share capital, share premium, revaluation surplus, retained earnings) → <b>Non-current liabilities</b> (loan notes, long-term loans, redeemable preference shares) → <b>Current liabilities</b> (trade payables, accruals, tax payable, overdraft, interest payable, current portion of loans).</p>
<p>Aktiv/majburiyat 12 oy ichida yoki operatsion sikl doirasida realizatsiya/so‘ndirilishi kutilsa, u <b>joriy (current)</b> hisoblanadi.</p>
<h3>Statement of changes in equity (SOCIE)</h3>
<p>Ustunlar: Share capital | Share premium | Revaluation surplus | Retained earnings | Total. Qatorlar: opening balance, issue of shares, total comprehensive income (profit → RE, revaluation → RS), dividends paid, transfer of excess depreciation (RS → RE), closing balance.</p>
<div class="plant"><b>Zavod misoli.</b> “TechnoDom” P&L ida: press liniyasi amortizatsiyasi → cost of sales; muzlatkichlarni dilerlarga yetkazish → distribution costs; buxgalteriya maoshi → administrative expenses; kredit foizlari → finance costs; sex binosini qayta baholash → OCI.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> dividendlar — SOCIE da, P&L da emas. Revaluation gain — OCI da, profit’da emas. Qismlab to‘lanadigan kredit: keyingi 12 oyda to‘lanadigan qismi — current liability.</div>
<div class="hack"><b>Eslab qolish usuli:</b> Section B da avval “oson” qatorlarni to‘ldiring (revenue, share capital), keyin COS, xarajatlar va PPE uchun ishchi hisob-kitoblarni (workings) qiling — ball har bir qator uchun beriladi.</div>
<h3>Kompaniya hisobotida income tax</h3>
<p>Yil oxirida kompaniya foyda solig‘ini baholaydi va Dr Tax expense / Cr Tax payable qiladi. Keyingi yili haqiqiy summa ko‘pincha farq qiladi. <b>Underprovision</b> (kam baholangan) → bu yil xarajat ko‘proq. <b>Overprovision</b> → xarajat kamroq.</p>
<p>Tax expense = joriy yil solig‘i + o‘tgan yilgi underprovision (yoki − overprovision). Balansdagi tax payable = faqat joriy yil bahosi.</p>
<h3>Aksiya chiqarish</h3>
<p>Nominaldan yuqori narxdagi aksiyalar: nominal → <b>share capital</b>, oshgan qismi → <b>share premium</b>. Bonus issue — zaxiralardan, pulsiz. Rights issue — pulga, bozor narxidan chegirma bilan.</p>
`,
  },
};
