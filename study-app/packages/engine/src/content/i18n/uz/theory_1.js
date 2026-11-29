// O'zbekcha nazariya, 1-qism: ctx, cf, de, bpe.
export default {
  ctx: {
    hint: 'Kompaniyaga kim QARZ BERADI, kim EGALIK QILADI, kim TARTIBGA SOLADI — shuni o‘ylang. IASB — standartlar, Interpretations Committee — talqinlar.',
    theory: `
<h3>Moliyaviy hisobot nima uchun kerak</h3>
<p><b>Financial reporting</b> — kompaniya haqidagi moliyaviy ma’lumotni tashqi foydalanuvchilarga taqdim etish. Conceptual Framework bo‘yicha maqsad (<b>objective of general purpose financial reporting</b>): <b>mavjud va potensial investorlar, qarz beruvchilar (lenders) va boshqa kreditorlar</b> kompaniyaga resurs berish bo‘yicha qaror qabul qilishi uchun foydali ma’lumot berish.</p>
<p><b>Financial accounting</b> — tashqi foydalanuvchilar uchun standartlar (IFRS) bo‘yicha, odatda o‘tgan davr haqidagi hisob va hisobot. <b>Management accounting</b> — ichki qarorlar uchun ma’lumot (byudjetlar, tannarx, reja-fakt), formati erkin, kelajakka qaraydi.</p>
<h3>Foydalanuvchilar (users) va ularning qiziqishlari</h3>
<table class="tbl"><tr><th>Foydalanuvchi</th><th>Unga nima muhim</th></tr>
<tr><td>Investors / shareholders (investorlar)</td><td>Risk va daromadlilik, dividendlar, aksiya qiymati, boshqaruv sifati (stewardship)</td></tr>
<tr><td>Lenders (banklar, obligatsiya egalari)</td><td>Foizlarni to‘lash va qarzni qaytarish qobiliyati, garov (security)</td></tr>
<tr><td>Suppliers / trade payables (yetkazib beruvchilar)</td><td>Yetkazib berish uchun o‘z vaqtida to‘lanadimi</td></tr>
<tr><td>Customers (xaridorlar)</td><td>Kompaniya ishlashda davom etadimi (kafolat, ehtiyot qismlar)</td></tr>
<tr><td>Employees (xodimlar)</td><td>Barqarorlik, maosh, pensiya, istiqbol</td></tr>
<tr><td>Government & agencies (davlat)</td><td>Soliqlar, statistika, tartibga solish</td></tr>
<tr><td>Public (jamiyat)</td><td>Ish o‘rinlari, ekologiya, hududga hissa</td></tr>
<tr><td>Management (rahbariyat)</td><td>Ichki boshqaruv — lekin ular barcha ma’lumotni ko‘ra oladi, shuning uchun general purpose FS ning <b>asosiy</b> adresati emas</td></tr></table>
<div class="plant"><b>Zavoddan misol.</b> «TechnoDom» maishiy texnika zavodi muzlatgich yig‘ish uchun yangi liniyaga kredit oladi. Bank interest cover va garovga qaraydi; kompressor yetkazib beruvchisi — payables days ga; dilerlar — zavod 3 yildan keyin ham kafolatga xizmat qiladimi, shunga.</div>
<h3>Biznes shakllari (types of business entity)</h3>
<ul><li><b>Sole trader</b> (yakka tadbirkor) — bitta egasi, <b>unlimited liability</b> (shaxsiy mulki bilan javob beradi). Yuridik jihatdan biznes egasidan ajratilmagan, lekin hisobda <b>business entity concept</b> amal qiladi — biznes alohida hisobga olinadi.</li>
<li><b>Partnership</b> (shirkat) — 2+ sherik, odatda cheklanmagan javobgarlik.</li>
<li><b>Limited liability company</b> — <b>separate legal entity</b> (alohida yuridik shaxs), aksiyadorlar javobgarligi aksiyalarga qo‘ygan summasi bilan cheklangan; boshqaruv mulkdan ajratilgan (direktorlar va aksiyadorlar); hisobotni e’lon qilish majburiy, ko‘pincha audit ham.</li></ul>
<h3>Tartibga solish (regulatory framework)</h3>
<ul><li><b>IFRS Foundation</b> — nazorat organi: moliyalashtiradi, IASB a’zolarini tayinlaydi, nazorat qiladi.</li>
<li><b>IASB</b> (International Accounting Standards Board) — <b>IFRS</b> ni ishlab chiqadi va chiqaradi.</li>
<li><b>IFRS Interpretations Committee</b> — qo‘llashdagi murakkab masalalar bo‘yicha <b>talqinlar</b> (IFRIC) chiqaradi.</li>
<li><b>IFRS Advisory Council</b> — IASB va Foundation ga maslahat beradi.</li>
<li>Milliy qonunchilik (kompaniyalar to‘g‘risidagi qonun, soliq qonunchiligi) + fond birjalari.</li></ul>
<h3>Corporate governance</h3>
<p><b>Directors</b> hisobotni tayyorlash va ichki nazorat tizimi uchun javobgar. <b>External auditors</b> hisobot «true and fair view» beradimi — shu haqda <b>fikr</b> (opinion) bildiradi; ular hisobotni tayyorlamaydi va xato yo‘qligini kafolatlamaydi. <b>Audit committee</b> (mustaqil non-executive directors) — hisobot va audit ustidan nazorat.</p>
<h3>To‘liq to‘plam tarkibi (IAS 1)</h3>
<p>Statement of financial position (balans), Statement of profit or loss and other comprehensive income (foyda-zarar va boshqa umumlashgan daromad), Statement of changes in equity (kapitaldagi o‘zgarishlar), Statement of cash flows, Notes (izohlar), shuningdek taqqoslama ma’lumotlar.</p>
<div class="trap"><b>Imtihon tuzog‘i:</b> «Hisobotni tayyorlash uchun auditor javobgar» — noto‘g‘ri. <b>Direktorlar</b> javobgar. «IASB talqinlar chiqaradi» — bu ham noto‘g‘ri: buni <b>IFRS Interpretations Committee</b> qiladi.</div>
<div class="hack"><b>Layfxak:</b> zanjirni eslang: «<b>F</b>oundation <b>F</b>inances, <b>B</b>oard <b>B</b>uilds standards, <b>C</b>ommittee <b>C</b>larifies, <b>C</b>ouncil <b>C</b>onsults».</div>
`,
  },
  cf: {
    hint: 'Fundamental: relevance (materiality bilan) va faithful representation (complete, neutral, free from error). Kuchaytiruvchi: comparability, verifiability, timeliness, understandability.',
    theory: `
<h3>Conceptual Framework for Financial Reporting</h3>
<p>Konseptual asos — bu <b>standart emas</b>; u IFRS quriladigan tushunchalarni belgilaydi va standart bo‘lmagan holda yordam beradi.</p>
<h3>Foydali ma’lumotning sifat xususiyatlari</h3>
<p><b>Fundamental (asosiy):</b></p>
<ul><li><b>Relevance (ahamiyatlilik)</b> — ma’lumot qarorlarga ta’sir qila oladi: <b>predictive value</b> (prognoz) va/yoki <b>confirmatory value</b> (tasdiqlovchi) ga ega. Relevance ning bir qismi — <b>materiality</b> (muhimlik): tushirib qoldirish yoki buzib ko‘rsatish foydalanuvchilar qaroriga ta’sir qilishi mumkin; modda hajmi va xususiyati (nature) bo‘yicha baholanadi.</li>
<li><b>Faithful representation (haqqoniy aks ettirish)</b> — <b>complete</b> (to‘liq), <b>neutral</b> (xolis; noaniqlikda ehtiyotkorlik — <b>prudence</b> bilan qo‘llab-quvvatlanadi), <b>free from error</b> (xatosiz). Bunga <b>substance over form</b> ham kiradi — yuridik shaklni emas, iqtisodiy mohiyatni aks ettiramiz.</li></ul>
<p><b>Enhancing (kuchaytiruvchi):</b> <b>Comparability</b> (davrlar va kompaniyalar o‘rtasida taqqoslanuvchanlik; <i>consistency</i> bunga yordam beradi), <b>Verifiability</b> (turli mustaqil kuzatuvchilar bir fikrga keladi), <b>Timeliness</b> (o‘z vaqtidalik), <b>Understandability</b> (oqilona bilimga ega foydalanuvchi uchun tushunarlilik).</p>
<div class="hack"><b>Layfxak:</b> asosiylari — <b>R</b>elevance va <b>F</b>aithful representation («RF»). Kuchaytiruvchilar — <b>CVTU</b>: «<b>C</b>an <b>V</b>alerie <b>T</b>ake <b>U</b>mbrella».</div>
<h3>Underlying assumption — going concern</h3>
<p>Hisobot kompaniya yaqin kelajakda ishlashda davom etadi, degan faraz asosida tayyorlanadi. Aks holda aktivlar tugatish asosida (break-up basis) baholanadi.</p>
<h3>Hisobot elementlari (elements)</h3>
<ul><li><b>Asset</b> — o‘tgan hodisalar (<b>past events</b>) natijasida kompaniya <b>nazorat qiladigan joriy iqtisodiy resurs</b>. Iqtisodiy resurs — iqtisodiy naf keltira oladigan huquq.</li>
<li><b>Liability</b> — o‘tgan hodisalar natijasida <b>iqtisodiy resursni o‘tkazish</b> bo‘yicha <b>joriy majburiyat</b>.</li>
<li><b>Equity</b> — qoldiq ulush: assets − liabilities.</li>
<li><b>Income</b> — kapitalni oshiruvchi aktivlar ko‘payishi / majburiyatlar kamayishi (egalar qo‘yilmalaridan tashqari).</li>
<li><b>Expenses</b> — kapitalni kamaytiruvchi aktivlar kamayishi / majburiyatlar ko‘payishi (egalarga to‘lovlardan tashqari).</li></ul>
<p><b>Recognition</b> — element ta’rifga mos kelsa va tan olish ahamiyatli va haqqoniy ma’lumot bersa, tan olinadi.</p>
<h3>Measurement bases (baholash asoslari)</h3>
<p><b>Historical cost</b>; <b>current value</b>: fair value (bozor ishtirokchilari o‘rtasidagi narx), value in use (aktivlar uchun) / fulfilment value (majburiyatlar uchun), current cost (almashtirish qiymati).</p>
<h3>Imtihonda yoqtiriladigan boshqa tushunchalar</h3>
<p><b>Accruals (matching)</b> — daromad va xarajatlar to‘langanda emas, yuzaga kelganda tan olinadi. <b>Consistency</b> — yildan yilga bir xil hisob siyosati. <b>Duality</b> — har bir operatsiyaning ikki ta’siri bor. <b>Offsetting</b> — standart ruxsat bermasa, aktiv va majburiyatlar, daromad va xarajatlar o‘zaro yopilmaydi.</p>
<div class="plant"><b>Zavoddan misol.</b> Zavod kir yuvish mashinalari korpusini bo‘yash liniyasini 5 yilga ijaraga (lease) oldi. Yuridik jihatdan liniya ijaraga beruvchiniki, lekin zavod uni butun foydali muddat davomida nazorat qiladi → <b>substance over form</b> bo‘yicha right-of-use asset va majburiyat aks ettiriladi.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> prudence «aktivlarni kamaytirib, zaxiralarni oshirib ko‘rsatish» degani EMAS. Ataylab kamaytirish neutrality ni buzadi. Shuningdek materiality — <b>relevance</b> jihati, alohida fundamental xususiyat emas.</div>
`,
  },
  de: {
    hint: 'DEAD CLIC: Debit — Expenses, Assets, Drawings; Credit — Liabilities, Income, Capital.',
    theory: `
<h3>Balans tenglamasi</h3>
<p><b>Assets = Liabilities + Capital (Equity)</b>. Kengaytirilgan: <b>Assets = Liabilities + Opening capital + Profit + Capital introduced − Drawings</b>.</p>
<h3>Ikki tomonlama yozuv qoidasi (double entry)</h3>
<p>Har bir operatsiya — teng summalarda kamida bitta <b>Debit</b> va bitta <b>Credit</b> (duality tamoyili).</p>
<div class="hack"><b>DEAD CLIC layfxaki:</b><br><b>D</b>ebit oshiradi: <b>E</b>xpenses, <b>A</b>ssets, <b>D</b>rawings.<br><b>C</b>redit oshiradi: <b>L</b>iabilities, <b>I</b>ncome, <b>C</b>apital.</div>
<h3>Odatiy operatsiyalar</h3>
<table class="tbl"><tr><th>Operatsiya</th><th>Dr</th><th>Cr</th></tr>
<tr><td>Egasi pul kiritadi</td><td>Cash/Bank</td><td>Capital</td></tr>
<tr><td>Kreditga sotish</td><td>Receivables</td><td>Revenue (Sales)</td></tr>
<tr><td>Naqdga sotish</td><td>Cash</td><td>Revenue</td></tr>
<tr><td>Tovarlarni kreditga sotib olish</td><td>Purchases</td><td>Payables</td></tr>
<tr><td>Yetkazib beruvchiga to‘lov</td><td>Payables</td><td>Bank</td></tr>
<tr><td>Xaridordan pul olish</td><td>Bank</td><td>Receivables</td></tr>
<tr><td>Asosiy vositani kreditga sotib olish</td><td>Non-current assets</td><td>Payables (other payables)</td></tr>
<tr><td>Egasi pul oladi</td><td>Drawings</td><td>Bank</td></tr>
<tr><td>Egasi tovar oladi</td><td>Drawings</td><td>Purchases</td></tr>
<tr><td>Xaridordan qaytarish (sales return)</td><td>Sales returns (Revenue)</td><td>Receivables</td></tr>
<tr><td>Yetkazib beruvchiga qaytarish (purchase return)</td><td>Payables</td><td>Purchase returns</td></tr>
<tr><td>Bank krediti olindi</td><td>Bank</td><td>Loan</td></tr></table>
<h3>Ledger accounts (T-hisoblar) va yopish</h3>
<p>Hisob «muvozanatlanadi»: katta tomon summasi ikkala tomon jami sifatida qo‘yiladi, farq — kichik tomonda <b>balance c/d</b> (carried down) va keyingi davr boshida qarama-qarshi tomonda <b>balance b/d</b> (brought down). Balans hisoblari (assets, liabilities, capital) qoldiqni o‘tkazadi; daromad va xarajat hisoblari <b>P&L account</b> ga yopiladi.</p>
<div class="plant"><b>Zavoddan misol.</b> «TechnoDom» dilerga 50 ta kir yuvish mashinasini $300 dan kreditga sotdi: <b>Dr Receivables 15,000 / Cr Revenue 15,000</b>. Diler yarmini to‘ladi: <b>Dr Bank 7,500 / Cr Receivables 7,500</b>. Receivables qoldig‘i — Dr 7,500 (aktiv).</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> «Bank statement credit balance ko‘rsatadi» — <b>bank</b> nuqtai nazaridan bu uning sizga qarzi, ya’ni hisobingizda pul bor (cash book ingizda — <b>debit</b>). Yana eslang: egasi olgan tovar <b>Purchases</b> ni kreditlaydi, Revenue ni emas.</div>
<h3>«Nima debetga» degan savolni tez yechish</h3>
<p>So‘rang: biznesga <b>nima keldi</b> — bu debet (aktiv o‘sdi, xarajat paydo bo‘ldi, drawings). <b>Qayerdan keldi</b> — kredit (pul ketdi, qarz paydo bo‘ldi, daromad, kapital).</p>
<p>Furgonni kreditga oldik: furgon keldi (Dr Non-current assets), qarz paydo bo‘ldi (Cr Payables). Egasi pul oldi: Dr Drawings, Cr Bank.</p>
<h3>T-hisobni yopish (balancing off)</h3>
<p>Ikkala tomonni qo‘shing. Jamilar tenglashishi uchun farqni kichik tomonga <b>Balance c/d</b> sifatida yozing. Yangi davrda u boshqa tomonga <b>Balance b/d</b> sifatida o‘tadi. Qoldiq «katta tomon bo‘yicha»: debet katta bo‘lsa — debet qoldiq.</p>
`,
  },
  bpe: {
    hint: 'Kreditga sotuv → sales day book; kreditga xarid → purchase day book; qaytarishlar → returns day books; pul → cash book; nostandart hamma narsa → journal.',
    theory: `
<h3>Birlamchi hujjatlar (source documents)</h3>
<table class="tbl"><tr><th>Hujjat</th><th>Vazifasi</th></tr>
<tr><td>Quotation</td><td>Narx ko‘rsatilgan tijorat taklifi</td></tr>
<tr><td>Purchase order</td><td>Xaridorning yetkazib beruvchiga buyurtmasi</td></tr>
<tr><td>Sales order</td><td>Sotuvchining buyurtmani ichki tasdiqlashi</td></tr>
<tr><td>Delivery note / Despatch note</td><td>Tovar jo‘natmasiga ilova (narxsiz)</td></tr>
<tr><td>Goods received note (GRN)</td><td>Omborning tovarni qabul qilish haqidagi ichki hujjati</td></tr>
<tr><td>Invoice</td><td>Hisob-faktura: to‘lov talabi</td></tr>
<tr><td>Credit note</td><td>SOTUVCHI chiqaradi: xaridor qarzini kamaytirish (qaytarish, brak, chegirma)</td></tr>
<tr><td>Debit note</td><td>XARIDOR sotuvchiga credit note so‘rovi sifatida chiqaradi</td></tr>
<tr><td>Statement of account</td><td>Yetkazib beruvchi ko‘chirmasi: barcha hisoblar, to‘lovlar, qarz qoldig‘i</td></tr>
<tr><td>Remittance advice</td><td>Xaridorning qaysi hisoblar to‘langani haqida xabarnomasi</td></tr>
<tr><td>Receipt</td><td>Pul olinganini tasdiqlash</td></tr></table>
<h3>Birlamchi yozuv kitoblari (books of prime entry)</h3>
<ul><li><b>Sales day book</b> — xaridorlarga kreditga berilgan hisob-fakturalar.</li>
<li><b>Purchase day book</b> — yetkazib beruvchilarning kreditdagi hisoblari.</li>
<li><b>Sales returns day book</b> — berilgan credit notes.</li>
<li><b>Purchase returns day book</b> — yetkazib beruvchilardan olingan credit notes.</li>
<li><b>Cash book</b> — bankning (va naqd pulning) barcha tushum va to‘lovlari. Ko‘pincha bir vaqtda ledger account ham.</li>
<li><b>Petty cash book</b> — mayda naqd xarajatlar.</li>
<li><b>The journal</b> — nostandart hamma narsa: xatolarni tuzatish, amortizatsiya, hisoblashlar, zaxiralar, asosiy vositani kreditga olish, yopuvchi provodkalar.</li></ul>
<h3>Jamilarni o‘tkazish (posting)</h3>
<p>Sales day book jamilari (QQS bilan): <b>Dr Receivables control (gross) / Cr Revenue (net) / Cr Sales tax (VAT)</b>. Har bir alohida hisob-faktura <b>receivables ledger</b> ga yoziladi (memorandum — xaridorlar bo‘yicha analitika, ikki tomonlama yozuvning qismi emas). Purchase day book ham shunday: Dr Purchases (net), Dr Sales tax, Cr Payables control (gross).</p>
<div class="plant"><b>Zavoddan misol.</b> «TechnoDom» ombori yetkazib beruvchidan 2,000 ta korpus qabul qildi — <b>GRN</b> rasmiylashtirildi. 3 kundan keyin <b>invoice</b> keldi — <b>purchase day book</b> ga yozildi. 30 ta korpus brak — zavod <b>debit note</b> yozdi, yetkazib beruvchi <b>credit note</b> bilan javob berdi → purchase returns day book.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> yetkazib beruvchiDAN olingan credit note <b>purchase returns day book</b> ga, xaridorga berilgani esa <b>sales returns day book</b> ga yoziladi. Delivery note va GRN day book ga yozish uchun asos emas — asos invoice.</div>
<div class="hack"><b>Layfxak:</b> «Maxsus kitoblarga sig‘magan hamma narsa — journal ga».</div>
<h3>Xarid paytidagi hujjatlar zanjiri</h3>
<p><b>Purchase order</b> (biz buyurtma berdik) → <b>delivery note / goods received note</b> (tovar keldi) → <b>invoice</b> (yetkazib beruvchi hisobi) → <b>remittance advice</b> (to‘layotganimizni xabar qilamiz) → <b>statement</b> (yetkazib beruvchi oy bo‘yicha qarzimizni ko‘rsatadi). <b>Credit note</b> — qarzni kamaytiradi (qaytarish, narxdagi xato). <b>Debit note</b> — credit note berish haqidagi so‘rovimiz.</p>
<p>Hujjatning o‘zi ledjerga tushmaydi: avval u <b>book of prime entry</b> ga yoziladi, keyin jamilar general ledger ga o‘tadi.</p>
`,
  },
};
