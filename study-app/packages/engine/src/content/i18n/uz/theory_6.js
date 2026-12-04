// O‘zbekcha nazariya, 6-to‘plam: scf, ias10, cons, consPL.
export default {
  scf: {
    hint: 'Indirect: PBT + dep ± disposal + finance cost − ↑inventory − ↑receivables + ↑payables. Tax paid = opening + charge − closing.',
    theory: `
<h3>Tuzilishi (IAS 7)</h3>
<p>Uch bo‘lim: <b>Operating activities</b>, <b>Investing activities</b>, <b>Financing activities</b>. Natija — cash and cash equivalents o‘zgarishi (pul + qisqa muddatli yuqori likvid qo‘yilmalar − overdraft).</p>
<h3>Indirect method (bilvosita) — operatsion faoliyat</h3>
<table class="calc"><tr><td>Profit before tax</td><td>X</td></tr><tr><td>+ Depreciation / amortisation</td><td>X</td></tr><tr><td>+ Loss on disposal / − Profit on disposal</td><td>X</td></tr><tr><td>+ Finance costs (− investment income)</td><td>X</td></tr><tr><td>− Increase in inventories (+ decrease)</td><td>(X)</td></tr><tr><td>− Increase in receivables (+ decrease)</td><td>(X)</td></tr><tr><td>+ Increase in payables (− decrease)</td><td>X</td></tr><tr class="tot"><td>Cash generated from operations</td><td>X</td></tr><tr><td>− Interest paid</td><td>(X)</td></tr><tr><td>− Income taxes paid</td><td>(X)</td></tr><tr class="tot"><td>Net cash from operating activities</td><td>X</td></tr></table>
<p><b>Direct method</b>: cash received from customers − cash paid to suppliers and employees.</p>
<h3>Investing</h3><p>PPE / intangibles xaridi (−), PPE sotishdan tushum (+), olingan foizlar va dividendlar (+).</p>
<h3>Financing</h3><p>Aksiya chiqarishdan tushum (+), olingan (+) / qaytarilgan (−) kreditlar, to‘langan dividendlar (−; IAS 7 operating’da ham ruxsat beradi — FA da odatda financing), ijara to‘lovlari.</p>
<h3>Ishchi T-hisoblar (workings)</h3>
<ul><li><b>PPE</b>: Opening CA + Revaluation + <b>Additions (balanslovchi)</b> − Depreciation − CA of disposals = Closing CA.</li>
<li><b>Tax paid</b> = Opening liability + Charge in P&L − Closing liability.</li>
<li><b>Interest paid</b> = Opening accrual + Finance cost − Closing accrual.</li>
<li><b>Share issue</b> = Δ(Share capital + Share premium) − retained earnings’dan bonus issue.</li>
<li><b>Dividends paid</b> = Opening RE + Profit − Closing RE (boshqa harakatlar bo‘lmasa).</li></ul>
<div class="plant"><b>Zavod misoli.</b> PBT $820k, amortizatsiya $310k, eski pressni sotishdan foyda $40k, foizlar $60k. Muzlatkich zaxiralari $150k ga oshdi, dilerlar debitorligi $30k ga kamaydi, kreditorlik $70k ga oshdi. Cash generated = 820 + 310 − 40 + 60 − 150 + 30 + 70 = <b>$1,100k</b>.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> zaxira va debitorlik o‘sishi — <b>minus</b> (pul “muzlatilgan”), kreditorlik o‘sishi — <b>plyus</b>. Profit on disposal <b>ayiriladi</b> (tushumning o‘zi — investing’da). Bonus issue — pul operatsiyasi emas.</div>
<div class="hack"><b>Eslab qolish usuli:</b> “Aktiv o‘sdi — pul ketdi; majburiyat o‘sdi — pul qoldi”.</div>
`,
  },
  ias10: {
    hint: 'Holat hisobot sanasida mavjud edi → adjusting (tuzatish). Keyin paydo bo‘lgan → non-adjusting (muhim bo‘lsa oshkor qilish).',
    theory: `
<h3>Davr</h3>
<p><b>Hisobot sanasi</b> (reporting date) va <b>hisobot chiqarishga tasdiqlangan sana</b> (date FS authorised for issue) orasidagi hodisalar.</p>
<h3>Adjusting events (tuzatuvchi)</h3>
<p><b>Hisobot sanasida mavjud bo‘lgan holatlar haqida qo‘shimcha dalil</b> beradi → raqamlarni tuzatamiz:</p>
<ul><li>Sanadan keyin zaxiralarni tannarxdan arzon sotish (sanadagi NRV dalili);</li><li>Sanada qarzi bo‘lgan xaridorning bankrotligi (undirib bo‘lmasligi dalili);</li><li>Sanadan oldin boshlangan ish bo‘yicha sud qarori;</li><li>Firibgarlik yoki xatolarning aniqlanishi;</li><li>Sanadan oldin sotib olingan/sotilgan aktiv qiymatining aniqlashtirilishi.</li></ul>
<h3>Non-adjusting events (tuzatmaydigan)</h3>
<p>Holatlar hisobot sanasidan <b>keyin</b> paydo bo‘lgan → tuzatmaymiz, lekin muhim bo‘lsa <b>oshkor qilamiz</b> (mohiyati va ta’sir bahosi):</p>
<ul><li>Sanadan keyingi yong‘in, suv toshqini;</li><li>Yirik biznes xaridi, aksiya chiqarish;</li><li>Sanadan keyin investitsiyalar bozor qiymatining tushishi;</li><li>Restrukturizatsiya e’lon qilinishi;</li><li>Hisobot sanasidan <b>keyin e’lon qilingan</b> dividendlar — majburiyat emas, faqat oshkor qilish.</li></ul>
<p><b>Istisno — going concern</b>: agar sanadan keyin kompaniya faoliyatni davom ettira olmasligi aniqlansa, sabab sanadan keyin paydo bo‘lgan bo‘lsa ham, hisobot going concern asosida tayyorlanmaydi.</p>
<div class="plant"><b>Zavod misoli.</b> Hisobot sanasi 31.12. Yanvarda: (1) $400k lik konditsionerlar ombori yonib ketdi — <b>non-adjusting</b>, oshkor qilish; (2) 31.12 da $90k qarzi bo‘lgan diler bankrot deb e’lon qilindi — <b>adjusting</b>, hisobdan chiqarish; (3) eskirgan mikroto‘lqinli pechlar partiyasi (cost $60k) $35k ga sotildi — <b>adjusting</b>, zaxirani NRV gacha arzonlashtirish.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> asosiy savol — holat u haqida qachon bilib olinganida emas, <b>qachon paydo bo‘lganida</b>. Sanadan keyingi yong‘in — summa qanchalik katta bo‘lmasin, non-adjusting.</div>
<div class="hack"><b>Eslab qolish usuli:</b> “Bu 31.12 da <b>allaqachon</b> bormidi?” Ha — adjusting. Yo‘q — non-adjusting.</div>
`,
  },
  cons: {
    hint: 'Goodwill = consideration + NCI − FV net assets at acq. NCI = NCI at acq + NCI% × post-acq. Group RE = P + P% × post-acq − PURP.',
    theory: `
<h3>Nazorat (IFRS 10)</h3>
<p>Investor obyektni nazorat qiladi, agar unda <b>power</b> (odatda &gt;50% ovoz), <b>exposure to variable returns</b> va daromadga ta’sir qilish uchun <b>ability to use power</b> bo‘lsa. Parent + subsidiaries = group; konsolidatsiya — aktiv va majburiyatlarning 100% ini qatorma-qator qo‘shish.</p>
<h3>Goodwill (IFRS 3)</h3>
<table class="calc"><tr><td>Consideration transferred (pul + parent aksiyalarining FV + deferred/contingent)</td><td>X</td></tr><tr><td>+ NCI at acquisition (fair value bo‘yicha YOKI NCI ulushi × net assets)</td><td>X</td></tr><tr><td>− Fair value of net assets at acquisition (SC + sanadagi reserves + FV adjustments)</td><td>(X)</td></tr><tr class="tot"><td>Goodwill</td><td>X</td></tr></table>
<p>Goodwill amortizatsiya qilinmaydi, har yili qadrsizlanishga tekshiriladi.</p>
<h3>Hisobot sanasidagi NCI</h3>
<p>NCI at acquisition + NCI% × S ning post-acquisition reserves (tuzatishlardan keyin: FV adjustments bo‘yicha qo‘shimcha amortizatsiya, S sotgan bo‘lsa PURP) − NCI% × impairment (faqat NCI FV bo‘yicha bo‘lsa).</p>
<h3>Group retained earnings</h3>
<p>P ning RE + P% × S ning post-acq RE (tuzatilgan) − PURP (P sotgan bo‘lsa) − P% × impairment (NCI FV bo‘yicha bo‘lsa; proporsional usulda 100%).</p>
<h3>Guruh ichidagi operatsiyalar</h3>
<ul><li>O‘zaro debitorlik/kreditorlik chiqarib tashlanadi. Avval <b>cash in transit</b> (Dr Cash / Cr Receivables) va <b>goods in transit</b> (Dr Inventory / Cr Payables) hisobga olinadi.</li>
<li><b>PURP</b> (provision for unrealised profit) — guruh ichida sotilib, xaridor zaxirasida qolgan tovarlar bo‘yicha foyda: Dr RE (sotuvchining) / Cr Inventory.<br>Cost’ga 25% mark-up: PURP = qoldiq × 25/125. Margin 20%: PURP = qoldiq × 20%.</li>
<li>P balansidagi investment in S goodwill bilan almashtiriladi.</li></ul>
<div class="plant"><b>Zavod misoli.</b> “TechnoDom” “KompressorPro”ning 80% ini $900k ga sotib oldi, o‘shanda KP da: SC $500k, RE $300k. FV bo‘yicha NCI $210k. Goodwill = 900 + 210 − 800 = <b>$310k</b>. Bir yildan keyin KP ning RE = $420k → post-acq 120; NCI = 210 + 20% × 120 = <b>$234k</b>; group RE = TechnoDom RE + 80% × 120 = +96.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> sho‘ba kompaniyaning share capital va share premium’i group equity’ga <b>hech qachon</b> kirmaydi. PURP <b>sotuvchidan</b> ayiriladi: S sotgan bo‘lsa — NCI bilan bo‘lishiladi.</div>
<div class="hack"><b>Eslab qolish usuli:</b> 5 ta standart workings qiling (W1 guruh tuzilishi, W2 S ning net assets, W3 goodwill, W4 NCI, W5 group RE) — ACCA imtihon oluvchilarining hammasi shunday qiladi.</div>
`,
  },
  consPL: {
    hint: 'Revenue = P + S × oylar/12 − intra-group. COS = ... − intra-group + PURP. NCI = NCI% × S foydasi (S sotuvchi bo‘lsa PURP dan keyin). Associate: % × foyda, bitta qator.',
    theory: `
<h3>Konsolidatsiyalangan P&L</h3>
<ul><li>P va S daromad va xarajatlarining 100% ini qatorma-qator qo‘shamiz, <b>S — faqat sotib olingandan keyingi davr uchun</b> (yil o‘rtasida sotib olinsa time-apportion).</li>
<li><b>Intra-group sales</b>: guruh ichidagi sotuv summasini revenue va cost of sales’dan ayiramiz (Dr Revenue / Cr COS).</li>
<li><b>PURP</b>: sotuvchi ustunida cost of sales’ni oshiradi (foydani kamaytiradi).</li>
<li>Guruh ichidagi foizlar/dividendlar chiqarib tashlanadi; S dan dividendlar guruh daromadi emas.</li>
<li>Oxirida: Profit attributable to: <b>owners of the parent</b> va <b>non-controlling interest</b> = NCI% × S foydasi (sotib olingandan keyin, S sotgan bo‘lsa PURP dan keyin, FV NCI da qo‘shimcha FV amortizatsiya va impairment’dan keyin).</li></ul>
<h3>Associates (IAS 28)</h3>
<p><b>Significant influence</b> — moliyaviy va operatsion siyosat qarorlarida ishtirok etish huquqi (odatda <b>20–50%</b> ovoz, kengashda vakillik).</p>
<p><b>Equity method</b> (qatorma-qator emas!):</p>
<ul><li>SOFP: <b>Investment in associate = Cost + Share of post-acquisition retained earnings − Impairment</b>.</li>
<li>P&L: bitta qator <b>Share of profit of associate</b> = % × associate’ning yillik foydasi (× sotib olingandan keyingi oylar) − yil uchun impairment.</li>
<li>Associate’dan dividendlar guruh daromadi emas (share of profit’da allaqachon bor); investment’ni kamaytiradi.</li></ul>
<div class="plant"><b>Zavod misoli.</b> “TechnoDom” (tushum $8m) 1-aprelda “KompressorPro”ning 75% ini sotib oldi (yillik tushum $2.4m). Sotib olingandan keyin zavod KP ga $300k lik detallar sotdi. Consolidated revenue = 8,000 + 2,400 × 9/12 − 300 = <b>$9,500k</b>. Plyus “MaishiyServis” dilerining 30% i (associate), foydasi $200k → share of profit = <b>$60k</b>.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> intra-group sales <b>to‘liq</b> ayiriladi (× % emas), PURP esa faqat omborda qolgan tovarlar bo‘yicha. Associate qatorma-qator konsolidatsiya qilinmaydi va u bilan PURP — ulush × %.</div>
<div class="hack"><b>Eslab qolish usuli:</b> “Subsidiary — hammasini qo‘shamiz (100%), keyin NCI ga uning ulushini beramiz; Associate — faqat o‘z ulushimizni bitta qatorda olamiz”.</div>
<h3>Konsolidatsiyalangan P&L qadamma-qadam</h3>
<p>1) P va S ni qatorma-qator <b>qo‘shing</b> (S — faqat sotib olingan sanadan: 1-aprelda olingan → 9/12 olamiz).<br>2) <b>Guruh ichidagi sotuvlarni</b> revenue va COS dan olib tashlang (bir xil summada).<br>3) Guruh ichida qolgan tovarlar bo‘yicha <b>URP</b> (unrealised profit): COS ga qo‘shing.<br>4) Profit for the year’dan <b>NCI</b> ulushini ajrating: NCI% × S ning sotib olingandan keyingi foydasi (S sotgan bo‘lsa minus URP).<br>5) Assotsiatsiyalangan kompaniya (associate, odatda 20–50%): bitta qator <b>share of profit of associate</b> = % × uning foydasi.</p>
<p>Xaridor zaxirasidagi $10,000 lik tovarlarga 25% mark-up: URP = 10,000 × 25/125 = $2,000.</p>
`,
  },
};
