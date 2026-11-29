// O‘zbekcha nazariya, 8-to‘plam: sole, grp, gw.
export default {
  sole: {
    hint: 'Closing capital = opening + introduced + profit − drawings. Kompaniyada — dividends va income tax expense.',
    theory: `
<h3>Yakka tartibdagi tadbirkor (sole trader)</h3>
<p>Biznes va egasi yuridik jihatdan bitta shaxs: <b>unlimited liability</b> — biznes qarzlari uchun butun shaxsiy mol-mulki bilan javob beradi. Hisobda baribir ajratamiz (business entity concept).</p>
<p>Kapital: <b>Closing capital = opening capital + capital introduced + profit − drawings</b>. Biznes kassasidan olingan pul, tovarlar yoki shaxsiy xarajatlarni to‘lash — bularning hammasi <b>drawings</b>. Biznes hisobidan to‘langan egasining shaxsiy solig‘i ham drawings, biznes xarajati emas.</p>
<h3>Kompaniya (limited company)</h3>
<p>Alohida yuridik shaxs, <b>limited liability</b>: aksiyadorlar faqat kiritgan mablag‘i bilan tavakkal qiladi. Equity = share capital + share premium + reserves (retained earnings, revaluation surplus). Drawings o‘rniga — <b>dividends</b>. Foyda solig‘i — kompaniya xarajati (income tax expense). Direktorlar maoshi — xarajat.</p>
`,
  },
  grp: {
    hint: 'Control → subsidiary (to‘liq konsolidatsiya). Significant influence → associate (equity method). Aks holda — investment.',
    theory: `
<h3>Guruhda kim kim</h3>
<p><b>Subsidiary</b> (sho‘ba) — parent <b>nazoratidagi</b> kompaniya. IFRS 10 bo‘yicha nazorat: kompaniya ustidan hokimiyat (power), o‘zgaruvchan daromadga ta’sirchanlik (variable returns) va shu daromadga ta’sir qilish imkoniyati. Odatda bu ovoz beruvchi aksiyalarning &gt;50% i, lekin nazorat kichikroq ulushda ham bo‘lishi mumkin (masalan, direktorlar kengashining ko‘pchiligini tayinlash huquqi).</p>
<p><b>Associate</b> — <b>sezilarli ta’sir</b> (significant influence), odatda 20–50%: qarorlarda ishtirok etamiz, lekin nazorat qilmaymiz. Hisob — <b>equity method</b> (bitta qator).</p>
<p><b>Trade investment</b> — ta’sirsiz 20% dan kam: oddiy moliyaviy investitsiya (IFRS 9).</p>
<p>Sho‘ba kompaniyalar 100% <b>qatorma-qator</b> konsolidatsiya qilinadi, begona aksiyadorlar ulushi esa <b>NCI</b> (non-controlling interest) sifatida ko‘rsatiladi.</p>
`,
  },
  gw: {
    hint: 'GW = consideration + NCI − FV net assets. Consolidated RE = P + P% × post-acq S.',
    theory: `
<h3>Goodwill oddiy tilda</h3>
<p>P S uchun uning sof aktivlari qiymatidan ko‘proq to‘laydi — chunki mijozlar, brend, jamoani sotib oladi. Ana shu ortiqcha to‘lov <b>goodwill</b>dir.</p>
<p><b>Goodwill = consideration + NCI at acquisition − fair value of net assets at acquisition</b>.</p>
<p>Sotib olish sanasidagi S ning net assets = share capital + shu sanadagi reserves + <b>fair value adjustments</b> (masalan, yer S kitoblaridagidan qimmatroq turadi).</p>
<p>Sotib olish sanasidagi NCI — yo <b>fair value</b> bo‘yicha (ko‘pincha S aksiyasi narxi beriladi), yo net assets’ning <b>proportionate share</b>i. Usul shartda ko‘rsatiladi.</p>
<p>Agar P o‘z aksiyalari bilan to‘lasa (share exchange), consideration = aksiyalar soni × P aksiyalarining bozor narxi.</p>
<p>Keyin: consolidated retained earnings = P ning 100% i + P% × S ning post-acquisition foydasi. Yil oxiridagi NCI = sotib olishdagi NCI + NCI% × S ning post-acquisition foydasi.</p>
`,
  },
};
