// O‘zbekcha nazariya, 3-to‘plam: ppe, int, acc, rec.
export default {
  ppe: {
    hint: 'SL = (Cost − RV)/muddat; RB = CA × %. Chiqarishdan foyda = tushum − balans qiymati. Qayta baholash: surplus = FV − CA.',
    theory: `
<h3>Tan olish va dastlabki baholash</h3>
<p><b>Asosiy vositalar (PPE)</b> — ishlab chiqarish, ijara yoki boshqaruv uchun saqlanadigan va bir davrdan ortiq ishlatiladigan moddiy aktivlar. Ular <b>tannarx (cost)</b> bo‘yicha tan olinadi:</p>
<ul><li>Sotib olish narxi + import bojlari + qaytarilmaydigan soliqlar − savdo chegirmalari;</li>
<li><b>Bevosita bog‘liq xarajatlar</b>: joyni tayyorlash, yetkazib berish va tushirish, o‘rnatish va yig‘ish, <b>sinovdan o‘tkazish</b>, mutaxassislar haqi (arxitektor, muhandis);</li>
<li>Demontaj va joyni tiklashning taxminiy xarajati (agar majburiyat bo‘lsa).</li></ul>
<p><b>Kapitallashtirilmaydi</b>: xodimlarni o‘qitish, umumiy ma’muriy xarajatlar, ochilish xarajatlari, ta’mirlash va texnik xizmat, foydalanish davridagi sug‘urta.</p>
<p><b>Capital expenditure</b> (aktivga qo‘shiladi) va <b>revenue expenditure</b> (davr xarajati). Quvvat yoki muddatni oshiradigan yaxshilash — kapital; dastlabki holatni tiklaydigan ta’mir — revenue.</p>
<h3>Amortizatsiya (depreciation)</h3>
<ul><li><b>Straight line</b> (to‘g‘ri chiziqli): (Cost − Residual value) / Useful life.</li>
<li><b>Reducing balance</b> (kamayib boruvchi qoldiq): Carrying amount × %.</li>
<li><b>Units of production</b>: (Cost − RV) × yildagi mahsulot birligi / jami kutilgan birliklar.</li></ul>
<p>Aktiv <b>foydalanishga tayyor</b> bo‘lganidan boshlanadi. Siyosatni diqqat bilan o‘qing: <i>pro rata (oylar bo‘yicha)</i> yoki <i>sotib olingan yili to‘liq yil, chiqarilgan yili yo‘q</i>.</p>
<p>Provodka: <b>Dr Depreciation expense / Cr Accumulated depreciation</b>. Carrying amount = Cost − Accumulated depreciation.</p>
<p>Foydali muddat yoki usulning o‘zgarishi — <b>change in accounting estimate</b>: istiqbolli qo‘llanadi; yangi amortizatsiya = joriy balans qiymati (− RV) / qolgan muddat.</p>
<h3>Qayta baholash modeli (revaluation)</h3>
<p>Agar qo‘llansa — butun aktivlar sinfiga, muntazam ravishda. Oshish: <b>Dr Cost (aktiv) / Dr Accumulated depreciation (nolga tushiriladi) / Cr Revaluation surplus</b> (OCI orqali). Keyin amortizatsiya qayta baholangan qiymatdan qolgan muddat bo‘yicha hisoblanadi. “Ortiqcha amortizatsiya” har yili revaluation surplus’dan retained earnings’ga (SOCIE orqali) o‘tkazilishi mumkin. Kamayish avval shu aktiv bo‘yicha surplus’ni kamaytiradi; qolgani P&L ga.</p>
<h3>Chiqarish (disposal)</h3>
<p><b>Foyda/(zarar) = Tushum − Chiqarish sanasidagi carrying amount</b>. Disposal hisobi orqali: Dr Disposal / Cr Cost; Dr Acc. dep / Cr Disposal; Dr Bank (yoki part exchange’da yangi aktiv Cost’i) / Cr Disposal.</p>
<p><b>Part exchange</b>: eski aktiv uchun berilgan chegirma (allowance) = chiqarish tushumi; yangi aktivning tannarxi — uning to‘liq narxi.</p>
<div class="plant"><b>Zavod misoli.</b> Muzlatkich korpuslarini shtamplash presi: narxi $180,000, yetkazish $6,000, o‘rnatish $9,000, ishga tushirish $5,000, operatorni o‘qitish $3,000. Cost = <b>$200,000</b> (o‘qitish — xarajat). Muddat 8 yil, RV $20,000, 1-apreldan ishlatiladi, yil oxiri 31-dekabr, pro rata: (200,000 − 20,000)/8 × 9/12 = <b>$16,875</b>.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> (1) Straight line’da residual value ayiriladi, reducing balance’da EMAS. (2) Sotib olish va chiqarish yillari uchun siyosatni o‘qing. (3) Qayta baholashdan keyin amortizatsiya YANGI qiymatdan QOLGAN muddat bo‘yicha.</div>
<div class="hack"><b>Eslab qolish usuli:</b> chiqarishda yozing: “Cost − Acc dep = CA; Proceeds − CA = P/L”. Ikki qator — va javob tayyor.</div>
`,
  },
  int: {
    hint: 'Research — xarajat. Development — PIRATE bo‘lsa kapitallashtiriladi. Amortizatsiya — tijoriy ishlab chiqarish boshlanganidan.',
    theory: `
<h3>Nomoddiy aktiv nima</h3>
<p><b>Intangible asset</b> — moddiy shaklga ega bo‘lmagan, identifikatsiyalanadigan nomonetar aktiv. <b>Identifiable</b> = ajratib olinadigan (sotish yoki litsenziyalash mumkin) yoki shartnoma/huquqiy huquqlardan kelib chiqadigan.</p>
<p>Misollar: patentlar, litsenziyalar, sotib olingan tovar belgilari, dasturiy ta’minot, kapitallashtirilgan ishlanma xarajatlari.</p>
<h3>Research va development</h3>
<p><b>Research</b> (yangi bilim izlash) — <b>har doim xarajat</b>.</p>
<p><b>Development</b> (bilimni aniq mahsulot yaratishga qo‘llash) — <b>PIRATE</b> mezonlarining HAMMASI bajarilganda <b>kapitallashtirilishi shart</b>:</p>
<ul><li><b>P</b>robable future economic benefits — kelajakdagi iqtisodiy naf ehtimoli</li><li><b>I</b>ntention to complete and use or sell — tugatish va ishlatish yoki sotish niyati</li><li><b>R</b>esources adequate to complete — tugatish uchun yetarli resurslar</li><li><b>A</b>bility to use or sell — ishlatish yoki sotish qobiliyati</li><li><b>T</b>echnical feasibility — texnik amalga oshirish imkoni</li><li><b>E</b>xpenditure can be measured reliably — xarajatni ishonchli o‘lchash mumkin</li></ul>
<p>Barcha mezonlar bajarilgan sanagacha bo‘lgan xarajatlar — xarajat bo‘lib qoladi va keyinroq <b>qayta tiklanmaydi</b>.</p>
<h3>Amortizatsiya (amortisation)</h3>
<p>Kapitallashtirilgan development <b>tijoriy ishlab chiqarish/foydalanish boshlanganidan</b> (available for use) naf olish davri davomida amortizatsiya qilinadi. <b>Muddati cheksiz</b> nomoddiy aktivlar amortizatsiya qilinmaydi, lekin har yili qadrsizlanishga tekshiriladi.</p>
<h3>Nimani tan olib bo‘lmaydi</h3>
<p>Ichki yaratilgan <b>goodwill, brendlar, mastheadlar, nashr nomlari, mijozlar ro‘yxatlari</b>, o‘qitish, reklama va boshlang‘ich xarajatlar. Sotib olingan goodwill faqat biznes sotib olinganda paydo bo‘ladi.</p>
<p>Tan olingandan keyin: cost model; qayta baholash faqat <b>faol bozor</b> bo‘lsa (kamdan-kam).</p>
<div class="plant"><b>Zavod misoli.</b> “TechnoDom” inverter kompressor ishlab chiqmoqda. Yanvar–aprel: materiallarni tadqiq qilish $80,000 → xarajat. 1-maydan texnik imkoniyat isbotlangan, mablag‘ va bozor bor → may–dekabr xarajatlari $240,000 kapitallashtiriladi. Ishlab chiqarish keyingi yil 1-yanvardan boshlanadi, sotish muddati 5 yil → yanvardan yiliga $48,000 amortizatsiya.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> mezonlarga javob beradigan development <b>albatta</b> kapitallashtiriladi (“mumkin” emas). Amortizatsiya xarajat qilinganda emas, sotish/foydalanish boshlanganda boshlanadi.</div>
<div class="hack"><b>Eslab qolish usuli:</b> “PIRATE kelajakdagi xazinani qidiradi”: bitta harf yetishmasa ham — xarajat.</div>
`,
  },
  acc: {
    hint: 'Xarajat = to‘langan − boshlang‘ich accrual + yakuniy accrual + boshlang‘ich prepayment − yakuniy prepayment. Accrual — majburiyat, prepayment — aktiv.',
    theory: `
<h3>Hisoblash (moslik) tamoyili — accruals (matching)</h3>
<p>Daromad va xarajatlar to‘lov davriga emas, o‘zi tegishli bo‘lgan davrga kiritiladi.</p>
<table class="tbl"><tr><th>Vaziyat</th><th>Nomi</th><th>Balansda</th><th>Yil oxiridagi provodka</th></tr>
<tr><td>Xarajat qilingan, to‘lanmagan</td><td><b>Accrued expense</b> (accrual)</td><td>Joriy majburiyat</td><td>Dr Expense / Cr Accruals</td></tr>
<tr><td>Xarajat oldindan to‘langan</td><td><b>Prepayment</b></td><td>Joriy aktiv</td><td>Dr Prepayments / Cr Expense</td></tr>
<tr><td>Daromad topilgan, olinmagan</td><td><b>Accrued income</b></td><td>Joriy aktiv</td><td>Dr Accrued income / Cr Income</td></tr>
<tr><td>Daromad oldindan olingan</td><td><b>Deferred income</b> (income in advance)</td><td>Joriy majburiyat</td><td>Dr Income / Cr Deferred income</td></tr></table>
<h3>Yil xarajati formulasi</h3>
<p><b>Expense = Paid − Opening accrual + Closing accrual + Opening prepayment − Closing prepayment</b>.</p>
<p>T-hisob orqali: debet tomoni — boshlang‘ich prepayment (b/d), to‘lovlar, yakuniy accrual (c/d); kredit tomoni — boshlang‘ich accrual (b/d), yakuniy prepayment (c/d) va <b>balanslovchi son = P&L xarajati</b>.</p>
<div class="plant"><b>Zavod misoli.</b> Sex elektr energiyasi har chorakda keyingi oy oxirida to‘lanadi. Oxirgi to‘langan hisob 30-sentabrgacha bo‘lgan davrni qopladi. Oktabr–dekabr iste’moli $36,000 deb baholanadi → 31-dekabrda <b>$36,000 accrual</b>: Dr Electricity expense / Cr Accruals.<br>Yiliga $24,000 ombor ijarasi 1-oktabrda 12 oy oldinga to‘langan → 31-dekabrda <b>prepayment</b> = 24,000 × 9/12 = $18,000; yil xarajati = $6,000.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> accrual — <b>majburiyat</b> (xarajatni oshiradi), prepayment — <b>aktiv</b> (xarajatni kamaytiradi). Boshlang‘ich qoldiqlar teskari ishlaydi: boshlang‘ich accrual yil xarajatini kamaytiradi, boshlang‘ich prepayment oshiradi.</div>
<div class="hack"><b>Eslab qolish usuli:</b> oylar chizig‘ini chizing: nima to‘langan va qaysi oylarga tegishli. Savollarning 90% i 12 katakli chizg‘ich bilan yechiladi.</div>
`,
  },
  rec: {
    hint: 'Avval hisobdan chiqaring, keyin qolganiga allowance. P&L da: hisobdan chiqarishlar + allowance o‘zgarishi − qaytarilgan qarzlar.',
    theory: `
<h3>Undirib bo‘lmaydigan qarzlar (irrecoverable / bad debts)</h3>
<p>Agar qarz aniq undirilmasa (mijoz bankrot), u hisobdan chiqariladi: <b>Dr Irrecoverable debts expense / Cr Receivables</b>.</p>
<p>Ilgari hisobdan chiqarilgan qarz kutilmaganda to‘lansa (<b>debt recovered</b>): <b>Dr Bank / Cr Irrecoverable debts expense</b> (xarajatni kamaytiradi). Agar qarz allaqachon hisobdan chiqarilgan bo‘lsa, receivables’ga tegilmaydi (yoki uni tiklab, darhol yoping — natija bir xil).</p>
<h3>Debitorlik bo‘yicha zaxira (allowance for receivables)</h3>
<p>Debitorlikning undirilmasligi mumkin bo‘lgan qismini baholash (IFRS 9 — expected credit losses; FA da odatda receivables’ning % i plus aniq summalar).</p>
<ul><li><b>Avval</b> undirib bo‘lmaydigan qarzlarni hisobdan chiqaring, <b>keyin</b> qolgan debitorlikka allowance hisoblang.</li>
<li>P&L ga faqat allowance’ning <b>o‘zgarishi</b> boradi: oshish — Dr Irrecoverable debts expense / Cr Allowance; kamayish — Dr Allowance / Cr Irrecoverable debts expense.</li>
<li>Balansda: <b>Receivables − Allowance</b> = sof debitorlik.</li></ul>
<div class="plant"><b>Zavod misoli.</b> Dilerlar debitorligi $820,000. “Maishiy Texnika” dileri bankrot, qarzi $20,000 — hisobdan chiqaramiz. Allowance: bahsli diler uchun aniq $15,000 + qolganining 2%. Qoldiq: 800,000; umumiy qism: 2% × (800,000 − 15,000) = 15,700; jami allowance 30,700. Avval 25,000 edi → oshish 5,700.<br>P&L xarajati: 20,000 + 5,700 = <b>$25,700</b>; balansdagi sof debitorlik = 800,000 − 30,700 = <b>$769,300</b>.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> (1) P&L ga butun allowance emas, o‘zgarish boradi; (2) umumiy % hisobdan chiqarishlardan <b>keyingi</b> va aniq allowance bilan qoplangan qarzlarni <b>hisobga olmagan</b> debitorlikka qo‘llanadi; (3) allowance receivables control account’ni kamaytirmaydi — bu alohida hisob.</div>
<div class="hack"><b>Eslab qolish usuli:</b> tartib: “Hisobdan chiqar → Allowance hisobla → O‘tgan yil bilan solishtir → O‘zgarish P&L ga”.</div>
<h3>Qarzlar yoshi (ageing)</h3>
<p>Allowance ko‘pincha qarzlarning “yoshiga” asoslanadi: yangi qarzlar — kichik %, eski qarzlar — katta %. Masalan: 30 kungacha 1%, 31–60 kun 3%, 90 kundan ortiq 25%. Allowance = barcha guruhlar yig‘indisi.</p>
<h3>Aniq allowance va hisobdan chiqarish</h3>
<p>Agar mijoz <b>aniq</b> to‘lamasa (bankrot) — <b>hisobdan chiqaring</b>: Dr Irrecoverable debts expense / Cr Receivables. Agar faqat <b>shubha</b> bo‘lsa — qarzni qoldiring, lekin <b>specific allowance</b> yarating: Dr Irrecoverable debts expense / Cr Allowance.</p>
<h3>Bir yil ichida hisobdan chiqarilib, qaytarilgan qarz</h3>
<p>Avval qarzni tiklang: Dr Receivables / Cr Irrecoverable debts expense, keyin oddiy to‘lov: Dr Bank / Cr Receivables. Agar qarz <b>oldingi</b> yilda hisobdan chiqarilgan bo‘lsa — shunchaki Dr Bank / Cr Irrecoverable debts expense.</p>
<p>Va esda tuting: P&L ga faqat allowance’ning <b>o‘zgarishi</b> boradi; balansda esa butun allowance ko‘rsatiladi (receivables’dan ayiriladi).</p>
`,
  },
};
