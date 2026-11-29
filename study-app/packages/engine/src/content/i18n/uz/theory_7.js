// O‘zbekcha nazariya, 7-to‘plam: ratio, rev, reval, etb.
export default {
  ratio: {
    hint: 'ROCE = PBIT / (equity + NCL). Quick = (CA − inventory)/CL. Kunlar = qoldiq / (revenue yoki COS) × 365.',
    theory: `
<h3>Rentabellik (profitability)</h3>
<p><b>Gross profit margin</b> = GP / Revenue × 100%. <b>Operating profit margin</b> = PBIT / Revenue × 100%.<br><b>ROCE</b> = PBIT / Capital employed × 100%, bu yerda <b>capital employed = Equity + Non-current liabilities</b> (yoki total assets − current liabilities).<br><b>Asset turnover</b> = Revenue / Capital employed (marta). ROCE = margin × asset turnover.</p>
<h3>Likvidlik (liquidity)</h3>
<p><b>Current ratio</b> = Current assets / Current liabilities. <b>Quick ratio (acid test)</b> = (Current assets − Inventory) / Current liabilities.</p>
<h3>Samaradorlik (working capital)</h3>
<p><b>Inventory days</b> = Inventory / COS × 365. <b>Receivables days</b> = Trade receivables / Revenue (credit sales) × 365. <b>Payables days</b> = Trade payables / COS (yoki purchases) × 365. <b>Inventory turnover</b> = COS / Inventory.</p>
<h3>Gearing</h3>
<p><b>Gearing</b> = Debt / (Debt + Equity) × 100% (yoki Debt / Equity). <b>Interest cover</b> = PBIT / Interest (finance costs).</p>
<h3>Talqin qilish</h3>
<ul><li>GP margin o‘sishi: narxlar oshishi, xomashyo arzonlashishi, assortiment o‘zgarishi.</li><li>Inventory days o‘sishi: zaxira to‘planishi, sotilmaydigan tovarlar, mavsumga tayyorgarlik.</li><li>Receivables days o‘sishi: kredit nazorati zaif, kechiktirib to‘laydigan yangi yirik mijozlar.</li><li>Payables days o‘sishi: likvidlik muammolari yoki yetkazib beruvchilardan yaxshiroq shartlar.</li><li>Yuqori gearing: moliyaviy xavf yuqoriroq, foizlar majburiy.</li></ul>
<div class="plant"><b>Zavod misoli.</b> “TechnoDom”: revenue $12m, GP $3m, PBIT $1.2m, equity $6m, kreditlar $2m. GP margin = 25%; ROCE = 1.2 / 8 = 15%; asset turnover = 12 / 8 = 1.5; operating margin = 10% (tekshiruv: 10% × 1.5 = 15% ✓).</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> PBIT = foiz va soliqdan <b>oldingi</b> foyda. Capital employed uzoq muddatli qarzlarni o‘z ichiga oladi. Quick ratio aynan inventory’ni chiqarib tashlaydi.</div>
<div class="hack"><b>Eslab qolish usuli:</b> current ratio &gt; 1 bo‘lganda kreditorlikni pul bilan to‘lash uni <b>oshiradi</b> (ratio &lt; 1 bo‘lsa kamaytiradi). Raqamlarda tekshiring: 200/100 → 150/50.</div>
<h3>Formulalar shpargalkasi (FA imtihoni qanday tushunadi)</h3>
<p><b>ROCE</b> = PBIT ÷ (equity + non-current liabilities) × 100. <b>Gross margin</b> = GP ÷ revenue. <b>Operating margin</b> = PBIT ÷ revenue. <b>Asset turnover</b> = revenue ÷ capital employed.</p>
<p><b>Current ratio</b> = CA ÷ CL. <b>Quick ratio</b> = (CA − inventory) ÷ CL.</p>
<p><b>Receivables days</b> = receivables ÷ revenue × 365. <b>Inventory days</b> = inventory ÷ COS × 365. <b>Payables days</b> = payables ÷ COS (yoki purchases) × 365.</p>
<p><b>Gearing</b> = debt ÷ (debt + equity) yoki debt ÷ equity — shartda qaysi biri berilganiga qarang. <b>Interest cover</b> = PBIT ÷ finance costs.</p>
<p>Maslahat: ko‘rsatkichning o‘zi hech narsani anglatmaydi. O‘tgan yil yoki raqobatchi bilan solishtiring va “nega” deb so‘rang.</p>
`,
  },
  rev: {
    hint: '5 qadam: contract → obligations → price → allocate → recognise. Oldindan to‘lov — contract liability.',
    theory: `
<h3>IFRS 15 besh qadamda</h3>
<p>Tasavvur qiling, siz konditsionerni o‘rnatish va bir yillik xizmat bilan sotyapsiz. Qancha tushum va qachon tan olinishini qanday bilasiz?</p>
<ol><li><b>Identify the contract</b> — xaridor bilan shartnoma bor.</li><li><b>Identify performance obligations</b> — aynan nima va’da qilingan: tovar, o‘rnatish, xizmat.</li><li><b>Determine the transaction price</b> — qancha olamiz (kutilgan chegirmalar ayirilgan holda).</li><li><b>Allocate the price</b> — narxni va’dalar o‘rtasida ularning alohida narxlariga (standalone selling prices) mutanosib bo‘lamiz.</li><li><b>Recognise revenue</b> — va’da bajarilganda (yoki bajarilishi bilan).</li></ol>
<h3>Point in time yoki over time</h3>
<p>Tovar — odatda <b>point in time</b>: nazorat xaridorga o‘tganda tushum (yetkazib berilganda). Bir yillik xizmatlar — <b>over time</b>: bajarilishiga qarab qismlarda tushum.</p>
<h3>Oldindan pul</h3>
<p>Oldindan to‘lov oldik, tovarni esa hali bermadik → bu tushum emas, <b>contract liability</b> (biz tovar qarzdormiz): Dr Bank / Cr Contract liability. Tovar berildi → Dr Contract liability / Cr Revenue.</p>
<div class="trap"><b>Tuzoq:</b> pul olish ≠ tushum. Tushum — va’da bajarilganda.</div>
`,
  },
  reval: {
    hint: 'Surplus = FV − CA (OCI da). Disposal: proceeds − CA. Part exchange allowance = proceeds.',
    theory: `
<h3>Qayta baholash (revaluation model, IAS 16)</h3>
<p>Kompaniya binolarni <b>fair value</b> bo‘yicha ko‘rsatishi mumkin. Unda butun aktivlar sinfi (masalan, barcha binolar) muntazam qayta baholanadi.</p>
<p>Qiymat oshishi: <b>Dr Asset (yangi qiymatgacha), Dr Accumulated depreciation (nolga tushiramiz), Cr Revaluation surplus</b>. Surplus = yangi qiymat − carrying amount. U foydaga emas, <b>OCI</b> ga boradi.</p>
<p>Qayta baholashdan keyin amortizatsiya = yangi qiymat ÷ qolgan muddat. Yangi va eski amortizatsiya o‘rtasidagi farqni har yili revaluation surplus’dan retained earnings’ga o‘tkazish mumkin (<b>excess depreciation transfer</b>).</p>
<p>Qiymat tushishi: avval shu aktiv bo‘yicha ilgari yaratilgan surplus’ni kamaytiradi, qolgani — P&L dagi xarajat.</p>
<h3>Chiqarish (disposal)</h3>
<p>Profit/loss on disposal = <b>proceeds − carrying amount</b>. Agar eski mashina yangisi hisobiga topshirilsa (part exchange), trade-in allowance — aynan proceeds. Sotilgan aktiv bo‘yicha qolgan revaluation surplus retained earnings’ga o‘tkaziladi (P&L ga bormaydi).</p>
`,
  },
  etb: {
    hint: 'Har bir tuzatish — ikki tomonlama yozuv. Foyda va net assets bir xil o‘zgaradi.',
    theory: `
<h3>Sinov balansidan hisobotni qanday olish mumkin</h3>
<p>Sinov balansi (TB) — bu “xomashyo”. Hisobotdan oldin <b>year-end adjustments</b> qilamiz, ularning har biri — ikki tomonlama yozuv:</p>
<ul><li><b>Closing inventory</b>: Dr Inventory (SOFP) / Cr Cost of sales. TB da odatda faqat opening inventory turadi.</li><li><b>Depreciation</b>: Dr Depreciation expense / Cr Accumulated depreciation.</li><li><b>Accruals</b>: Dr Expense / Cr Accruals. <b>Prepayments</b>: Dr Prepayments / Cr Expense.</li><li><b>Irrecoverable debts va allowance</b>.</li><li><b>Income tax</b>: Dr Tax expense / Cr Tax payable.</li></ul>
<p>Maslahat: har bir tuzatish uchun so‘rang: “foyda qanday o‘zgaradi?” va “net assets qanday o‘zgaradi?”. Deyarli doim bir xil summaga — chunki foyda equity ichida turadi.</p>
`,
  },
};
