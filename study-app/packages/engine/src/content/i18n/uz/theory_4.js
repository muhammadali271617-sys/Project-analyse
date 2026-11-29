// O‘zbekcha nazariya, 4-to‘plam: cap, prov, ctl, bank.
export default {
  cap: {
    hint: 'Aksiyalar soni = share capital / nominal. Bonus: Dr SP/RE, Cr SC. Rights: pul, SC + SP. Tax charge = estimate + under − over.',
    theory: `
<h3>Kompaniya kapitali (equity)</h3>
<ul><li><b>Share capital</b> — aksiyalar soni × <b>nominal (par) value</b>.</li>
<li><b>Share premium</b> — chiqarish narxining nominaldan oshgan qismi.</li>
<li><b>Revaluation surplus</b> — PPE ni qayta baholash.</li>
<li><b>Retained earnings</b> — jamg‘arilgan foyda minus dividendlar.</li></ul>
<h3>Aksiya chiqarish</h3>
<p><b>Issue at full price</b>: Dr Bank (soni × narx) / Cr Share capital (soni × nominal) / Cr Share premium (farq).</p>
<p><b>Rights issue</b> — mavjud aksiyadorlarga ulushiga mutanosib ravishda (masalan, 4 taga 1 ta) bozordan arzon narxda yangi aksiya taklif qilinadi. Oddiy pulga chiqarish kabi hisobga olinadi.</p>
<p><b>Bonus issue</b> (capitalisation) — zaxiralar hisobidan bepul aksiyalar: <b>Dr Share premium (yoki Retained earnings) / Cr Share capital</b>. Pul yo‘q!</p>
<h3>Dividendlar</h3>
<p>Ordinary dividends — foydani taqsimlash: <b>Dr Retained earnings / Cr Bank</b> (<b>SOCIE</b> da ko‘rsatiladi, P&L da emas). Hisobot sanasidan <b>keyin</b> e’lon qilingan dividendlar majburiyat emas (IAS 10), oshkor qilinadi. Bir aksiyaga dividend nominal kapitalga emas, aksiyalar <b>soniga</b> hisoblanadi.</p>
<p><b>Preference shares</b>: redeemable — <b>liability</b>, dividendlar — finance cost; irredeemable — odatda equity.</p>
<h3>Loan notes va finance costs</h3>
<p>Foizlar to‘langan-to‘lanmaganidan qat’i nazar davr uchun hisoblanadi: <b>Dr Finance costs / Cr Interest payable (accrual)</b>.</p>
<h3>Income tax</h3>
<p>P&L da: joriy yil soliq bahosi ± o‘tgan yilning kam/ortiqcha hisoblangani.<br>O‘tgan yilgi <b>under-provision</b> (hisoblanganidan ko‘p to‘langan) bu yilgi xarajatni <b>oshiradi</b>. <b>Over-provision</b> — kamaytiradi. Balansda — joriy yil bahosi.</p>
<div class="plant"><b>Zavod misoli.</b> $0.50 lik 2,000,000 aksiya. 4 taga 1 ta rights issue $1.20 dan → 500,000 aksiya: Share capital +250,000, Share premium +350,000, Bank +600,000. Keyin share premium hisobidan 5 taga 1 ta bonus issue: 2,500,000/5 = 500,000 aksiya × 0.50 = 250,000: Dr Share premium / Cr Share capital.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> (1) nominal har doim ham $1 emas — doim aksiyalar soni = share capital / nominal deb hisoblang; (2) rights va bonus tartibi muhim; (3) dividendlar P&L xarajati emas.</div>
<div class="hack"><b>Eslab qolish usuli:</b> soliq: “Tax charge = joriy baho + under − over”. Under — “hisobda kam ko‘rsatilgan”, hozir xarajat sifatida qo‘shamiz.</div>
`,
  },
  prov: {
    hint: 'Provision: present obligation + probable + reliable estimate. Contingent liability (possible) — oshkor qilish; remote — hech narsa. Contingent asset: probable — oshkor qilish, virtually certain — tan olish.',
    theory: `
<h3>Provision (baholanadigan majburiyat)</h3>
<p><b>Provision</b> — muddati yoki summasi noaniq majburiyat. <b>Uchala</b> shart bajarilganda tan olinadi:</p>
<ol><li><b>Past event</b> natijasida <b>present obligation</b> (legal yoki <b>constructive</b> — shakllangan amaliyot, ommaviy bayonot);</li>
<li>Iqtisodiy naf chiqib ketishi <b>probable</b> (ehtimoli ko‘proq, &gt;50%);</li>
<li><b>Reliable estimate</b> qilish mumkin.</li></ol>
<p>Baholash — <b>best estimate</b>: ko‘p sonli bir xil holatlar uchun (kafolatlar) — <b>expected value</b> (ehtimollar bilan tortilgan); yagona majburiyat uchun — <b>most likely outcome</b>.</p>
<p>Provodkalar: yaratish/oshirish — <b>Dr Expense / Cr Provision</b>; kamaytirish — <b>Dr Provision / Cr Expense</b>. P&L ga provision’ning <b>o‘zgarishi</b> boradi.</p>
<h3>Contingent liabilities and assets</h3>
<table class="tbl"><tr><th>Ehtimollik</th><th>Majburiyat</th><th>Aktiv</th></tr>
<tr><td>Virtually certain</td><td>Provision (tan olish)</td><td>Tan olish (endi contingent emas)</td></tr>
<tr><td>Probable</td><td>Provision (tan olish)</td><td>Oshkor qilish (disclose)</td></tr>
<tr><td>Possible</td><td>Oshkor qilish (contingent liability)</td><td>Hech narsa</td></tr>
<tr><td>Remote</td><td>Hech narsa</td><td>Hech narsa</td></tr></table>
<p><b>Future operating losses</b> va kelajakdagi ta’mirlar uchun provision yaratib bo‘lmaydi (present obligation yo‘q). Restructuring — faqat constructive obligation bo‘lsa (batafsil reja manfaatdor tomonlarga e’lon qilingan).</p>
<div class="plant"><b>Zavod misoli — kafolat.</b> Yil davomida 1 yillik kafolat bilan 20,000 ta kir yuvish mashinasi sotilgan. Tajriba: 90% nuqsonsiz, 8% — kichik ta’mir $40, 2% — katta ta’mir $250.<br>Expected value = 20,000 × (8% × 40 + 2% × 250) = 20,000 × (3.2 + 5) = <b>$164,000</b>. Yil boshida provision $150,000 bo‘lgan bo‘lsa → o‘zgarish bo‘yicha yil xarajati $14,000.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> “possible” → faqat oshkor qilish; “probable” → tan olish. Probable contingent asset — faqat oshkor qilinadi, tan olinmaydi! Shuningdek, provision — bu majburiyat, “kapitaldagi zaxira” emas.</div>
<div class="hack"><b>Eslab qolish usuli:</b> majburiyatlar uchun “VC va P — provision, Possible — yoz, Remote — jim tur”. Aktivlar uchun bir qadam suriladi: VC — tan ol, P — yoz, qolgani — jim tur.</div>
<h3>IAS 37 bo‘yicha oddiy qaror jadvali</h3>
<p><b>Majburiyatlar:</b> probable (ehtimoli &gt;50%) va baholash mumkin → <b>provision</b>. Possible (ehtimoli bor) → izohlarda contingent liability’ni <b>oshkor qilish</b>. Remote (ehtimoli juda past) → <b>hech narsa</b>.</p>
<p><b>Aktivlar:</b> virtually certain (deyarli aniq) → bu allaqachon oddiy <b>aktiv</b>. Probable → contingent asset’ni <b>oshkor qilish</b>. Possible yoki remote → <b>hech narsa</b>.</p>
<p><b>Provision summasi</b> — best estimate. Ko‘p o‘xshash holatlar uchun (minglab konditsionerlarga kafolat) — <b>expected value</b>: “ehtimollik × xarajat” yig‘indisi. Bitta holat uchun (bitta sud da’vosi) — <b>most likely outcome</b>.</p>
<p>P&L ga provision’ning <b>o‘zgarishi</b> boradi. Haqiqatda to‘laganimizda — Dr Provision / Cr Bank, xarajat paydo bo‘lmaydi.</p>
`,
  },
  ctl: {
    hint: 'RLCA: Dr — b/d, credit sales, dishonoured cheques; Cr — cash, returns, bad debts, contra. Cash sales va allowance kirmaydi.',
    theory: `
<h3>Control accounts</h3>
<p><b>Receivables ledger control account (RLCA)</b> — bosh kitobdagi debitorlik bo‘yicha yig‘ma hisob; <b>receivables ledger</b> — har bir xaridor bo‘yicha analitika (memorandum). Analitika jami control account qoldig‘iga teng bo‘lishi kerak.</p>
<table class="tbl"><tr><th>RLCA — Debit</th><th>RLCA — Credit</th></tr>
<tr><td>Balance b/d<br>Credit sales (sales day book’dan)<br>Dishonoured cheques<br>Refunds to customers</td><td>Cash received from customers<br>Sales returns<br>Irrecoverable debts written off<br>Payables bilan contra<br>Settlement discounts (agar daromadda hisobga olinmagan bo‘lsa)<br>Balance c/d</td></tr></table>
<table class="tbl"><tr><th>PLCA — Debit</th><th>PLCA — Credit</th></tr>
<tr><td>Cash paid to suppliers<br>Purchase returns<br>Discounts received<br>Contra<br>Balance c/d</td><td>Balance b/d<br>Credit purchases (purchase day book’dan)</td></tr></table>
<p>Control accounts’ga <b>KIRMAYDI</b>: naqd sotish/xaridlar, allowance for receivables, savdo chegirmalari.</p>
<p><b>Contra</b> — bir vaqtda ham xaridor, ham yetkazib beruvchi bo‘lgan kontragent bilan o‘zaro hisob-kitob: Dr Payables / Cr Receivables.</p>
<h3>Control account’ni ro‘yxat bilan solishtirish</h3>
<p>Xatolar ikki guruhga bo‘linadi: (1) <b>control account</b>’ga ta’sir qiluvchilar (day book jamlaridagi xatolar, analitikada qilingan, lekin bosh kitobda qilinmagan yozuvlar va h.k.); (2) <b>ro‘yxatga (list of balances)</b> ta’sir qiluvchilar — aniq mijoz hisobiga noto‘g‘ri yozish, ro‘yxatda qoldiqni tushirib qoldirish.</p>
<h3>Supplier statement reconciliation</h3>
<p>Yetkazib beruvchi ko‘chirmasi va bizning payables ledger: farqlar — yo‘ldagi to‘lovlar (cash in transit), biz hali olmagan hisob-fakturalar, yetkazib beruvchi hisobga olmagan qaytarishlar, xatolar.</p>
<div class="plant"><b>Zavod misoli.</b> Plastik yetkazib beruvchi zavoddan qayta ishlash uchun yaroqsiz korpuslarni ham sotib oladi. U zavodga $3,000 qarz, zavod unga — $18,000. Contra: Dr Payables 3,000 / Cr Receivables 3,000; zavod qolgan $15,000 ni to‘laydi.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> “sales day book jami kam ko‘rsatilgan” xatosini tuzatishda ro‘yxatni emas, <b>control account</b>’ni o‘zgartirasiz. “Hisob-faktura boshqa mijozga yozilgan” xatosi esa ro‘yxat jamiga umuman ta’sir qilmaydi!</div>
<div class="hack"><b>Eslab qolish usuli:</b> o‘zingizdan so‘rang: “Xato qayerda — jamlarda (day book → bosh kitob) yoki mijozlarga yozishdami?” Jamlar → control; mijozlar → list.</div>
<h3>Qaysi xato qayerda</h3>
<p>Control account day book’larning <b>jamlaridan</b> tuziladi. Qoldiqlar ro‘yxati (list of balances) — shaxsiy hisoblardagi <b>alohida</b> yozuvlardan.</p>
<p>Day book jami noto‘g‘ri hisoblangan (undercast/overcast) → xato <b>faqat control account</b>’da. Hisob-faktura xaridorning shaxsiy hisobiga yozilmagan yoki qoldiq ro‘yxatdan tushib qolgan → <b>faqat ro‘yxatda</b>. Hisob-faktura boshqa xaridorga yozilgan → ikkala jami ham to‘g‘ri, solishtirishda hech narsani tuzatish shart emas.</p>
<p><b>Contra</b> (ham xaridor, ham yetkazib beruvchi bilan o‘zaro hisob): Dr Payables control / Cr Receivables control.</p>
<p><b>Supplier statement reconciliation</b>: yetkazib beruvchi ko‘chirmasini o‘z hisobimiz bilan solishtiramiz. Farq ko‘pincha “yo‘ldagi” pul va biz hali olmagan hisob-fakturalar sababli bo‘ladi.</p>
`,
  },
  bank: {
    hint: '1-qadam: cash book’ni tuzating (charges, DD, SO, BACS, dishonoured, xatolar). 2-qadam: ko‘chirma + outstanding lodgements − unpresented cheques = tuzatilgan cash book.',
    theory: `
<h3>Solishtirish nima uchun kerak</h3>
<p><b>Cash book</b> va <b>bank statement</b>dagi qoldiqlar odatda farq qiladi. Solishtirish sabablarni aniqlaydi va balans uchun to‘g‘ri summani beradi.</p>
<h3>1-qadam. Cash book’ni tuzatish</h3>
<p>Faqat ko‘chirmadan bilib olgan narsalarimizni yozamiz va o‘z xatolarimizni tuzatamiz:</p>
<ul><li>Bank charges, interest charged, direct debits, standing orders — cash book’ni <b>kamaytiradi</b>.</li>
<li>Xaridorlardan credit transfers (BACS), interest received — <b>oshiradi</b>.</li>
<li>Dishonoured cheques (xaridor cheki o‘tmadi) — <b>kamaytiradi</b> (va debitorlikni tiklaydi).</li>
<li>Cash book’dagi xatolar (raqamlar o‘rni almashgan, noto‘g‘ri summa).</li></ul>
<p>Tuzatilgan cash book qoldig‘i = SOFP dagi summa.</p>
<h3>2-qadam. Bank ko‘chirmasini tuzatilgan cash book bilan solishtirish</h3>
<p><b>Balance per bank statement</b><br>+ <b>Outstanding lodgements</b> (uncleared deposits — topshirildi, bank hali kiritmagan)<br>− <b>Unpresented cheques</b> (yozilgan, hali to‘lovga taqdim etilmagan)<br>± Bank xatolari<br>= <b>Corrected cash book balance</b></p>
<h3>Belgilar</h3>
<p>Bank ko‘chirmasida “credit balance” = bizda pul bor (bank uchun bu uning bizga qarzi). “Debit balance / overdrawn” = overdraft. Cash book’da teskarisi: debit = pul, credit = overdraft.</p>
<div class="plant"><b>Zavod misoli.</b> Cash book: $45,000 Dr. Ko‘chirma: $52,300 Cr. Bank $300 komissiya va gaz uchun $4,000 direct debit yechgan; diler $6,500 ni to‘g‘ridan-to‘g‘ri o‘tkazgan. Tuzatilgan cash book: 45,000 − 300 − 4,000 + 6,500 = <b>$47,200</b>. Solishtirish: 52,300 + hali kiritilmagan topshiriqlar 8,900 − taqdim etilmagan cheklar 14,000 = 47,200 ✓.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> unpresented cheques va outstanding lodgements cash book’ni <b>TUZATMAYDI</b> (ular u yerda allaqachon yozilgan). Bank charges esa ko‘chirmani tuzatmaydi — ular u yerda allaqachon bor.</div>
<div class="hack"><b>Eslab qolish usuli:</b> “Bank oldinroq biladi — cash book’ni tuzatamiz. Biz oldinroq bilamiz — solishtirishda ko‘chirmani tuzatamiz”.</div>
<h3>Vaqtni tejaydigan ikki savol</h3>
<p>Har bir band uchun so‘rang: <b>“Bank allaqachon biladi, biz esa yo‘qmi?”</b> (bank charges, direct debit, dishonoured cheque, foizlar, cash book’dagi xatomiz) → <b>cash book’ni tuzatamiz</b>. <b>“Biz allaqachon bilamiz, bank esa hali yo‘qmi?”</b> (unpresented cheques, outstanding lodgements) → bu <b>timing difference</b>, solishtirishga kiradi, cash book’ga tegmaymiz.</p>
<p>Solishtirish: <b>Balance per bank statement − unpresented cheques + outstanding lodgements ± bank xatolari = tuzatilgan cash book</b>.</p>
<p>Bank ko‘chirmasida overdraft <b>debet</b> qoldiq bo‘lib ko‘rinadi (bank uchun siz qarzdorsiz), cash book’da esa kredit. Balansda — current liability.</p>
`,
  },
};
