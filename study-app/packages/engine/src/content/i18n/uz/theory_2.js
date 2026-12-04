// O'zbekcha nazariya, 2-qism: sp, tax, cash, inv.
export default {
  sp: {
    hint: 'Trade discount darhol ayiriladi. Settlement discount: olinishini kutsak → revenue chegirmadan keyin. COS = OI + Purchases + carriage inwards − returns − CI.',
    theory: `
<h3>Tushum va sotilgan mahsulot tannarxi</h3>
<p><b>Cost of sales = Opening inventory + Purchases + Carriage inwards − Purchase returns − Closing inventory</b>.<br><b>Gross profit = Revenue (qaytarishlar chegirilgan) − Cost of sales</b>.</p>
<p><b>Carriage inwards</b> (xaridlarni bizgacha yetkazish) → cost of sales ga. <b>Carriage outwards</b> (xaridorlarga yetkazish) → <b>distribution costs</b> (sotish xarajatlari), COS ga emas.</p>
<h3>Trade discount (savdo chegirmasi)</h3>
<p>Hajm yoki doimiylik uchun prays-varaqdan chegirma. U <b>hisob-fakturaning o‘zida</b> ayiriladi va <b>hech qayerda alohida aks ettirilmaydi</b>: tushum va xaridlar trade discount chegirilgan holda yoziladi.</p>
<h3>Settlement (erta to‘lov / cash) discount — IFRS 15</h3>
<p>Erta to‘lov uchun chegirma. Bu <b>variable consideration</b>:</p>
<ul><li>Hisob-faktura chiqarishda baholaymiz: <b>xaridor chegirmadan foydalanadi deb kutamizmi?</b> Ha bo‘lsa — revenue chegirma <b>ayirilgan</b> holda; yo‘q bo‘lsa — to‘liq summada.</li>
<li>Foydalanmaydi deb kutgan edik, lekin foydalandi: chegirma summasiga <b>Dr Revenue / Cr Receivables</b>.</li>
<li>Foydalanadi deb kutgan edik, lekin u muddatga ulgurmay to‘liq to‘ladi: chegirma summasiga <b>Dr Receivables (yoki Bank) / Cr Revenue</b>.</li></ul>
<p><b>Discount received</b> (xaridorda): xarid to‘liq summada yoziladi; chegirma olinsa — <b>Dr Payables (to‘liq) / Cr Bank (to‘langan) / Cr Discounts received</b> (boshqa daromad).</p>
<div class="plant"><b>Zavoddan misol.</b> «TechnoDom» dilerga 100 ta muzlatgichni $500 prays bo‘yicha sotadi, trade discount 10%, 10 kun ichida to‘lansa settlement discount 3%. Diler odatda erta to‘laydi.<br>Trade discount dan keyin: 100 × 500 × 90% = $45,000. Chegirma bilan to‘lovni kutamiz → revenue = 45,000 × 97% = <b>$43,650</b>.<br><table class="je"><tr><th></th><th>Hisob</th><th>$</th></tr><tr class="dr"><td>Dr</td><td>Receivables</td><td>43,650</td></tr><tr class="cr"><td>Cr</td><td>Revenue</td><td>43,650</td></tr></table>Agar diler 30 kundan keyin to‘liq $45,000 to‘lasa: Dr Bank 45,000 / Cr Receivables 43,650 / Cr Revenue 1,350.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> trade discount hech qachon alohida qator bo‘lib hisobga tushmaydi. IFRS 15 bo‘yicha settlement discount esa «xarajat» emas, tushumga tuzatish.</div>
<div class="hack"><b>Layfxak:</b> har doim avval trade discount ni ayiring, keyin settlement discount va soliq haqida o‘ylang.</div>
<h3>Erta to‘lov chegirmalari qisqacha</h3>
<p><b>Biz xaridormiz.</b> Yetkazib beruvchi tez to‘lov uchun chegirma berdi va biz foydalandik → bu <b>discounts received</b> daromadi: Dr Payables (butun qarz) / Cr Bank (qancha to‘ladik) / Cr Discounts received (chegirma).</p>
<p><b>Biz sotuvchimiz (IFRS 15).</b> Sotuv sanasida xaridor chegirmadan foydalanishini <b>kutsak</b>, tushum darhol chegirma <b>ayirilgan</b> holda tan olinadi. Kutmasak — to‘liq summa, agar u baribir foydalansa — revenue kamaytiriladi.</p>
<p><b>Trade discount</b> (ulgurji chegirma) umuman alohida hisobga olinmaydi: xarid yoki sotuvni darhol pasaytirilgan narxda yozamiz.</p>
`,
  },
  tax: {
    hint: 'Gross dan soliq = gross × r/(100+r). To‘lanadigan = output − input. Ro‘yxatdan o‘tmagan — soliq qiymatga kiradi.',
    theory: `
<h3>Sales tax (VAT, QQS) qanday ishlaydi</h3>
<p>Ro‘yxatdan o‘tgan to‘lovchi soliqni davlat uchun yig‘adi. <b>Output tax</b> — sotuv narxidagi soliq (majburiyat). <b>Input tax</b> — xarid narxidagi soliq (qaytariladi). <b>To‘lanadigan = Output − Input</b>. Input katta bo‘lsa — soliq qaytariladi (aktiv).</p>
<p>Ro‘yxatdan o‘tgan to‘lovchining na tushumi, na xaridlari soliqni <b>o‘z ichiga olmaydi</b>: ular <b>net</b> yoziladi.</p>
<h3>Provodkalar</h3>
<table class="tbl"><tr><th>Operatsiya</th><th>Provodka</th></tr><tr><td>Kreditga sotuv $1,000 + 20%</td><td>Dr Receivables 1,200 / Cr Revenue 1,000 / Cr Sales tax 200</td></tr><tr><td>Kreditga xarid $600 + 20%</td><td>Dr Purchases 600 / Dr Sales tax 120 / Cr Payables 720</td></tr><tr><td>Soliqni to‘lash</td><td>Dr Sales tax / Cr Bank</td></tr></table>
<h3>Gross ↔ net qayta hisoblash</h3>
<p><b>Soliq bilan</b> summadan (gross) soliq: <b>Gross × r / (100 + r)</b>. 20% da: gross × 20/120 = gross × 1/6. 12% da (O‘zbekiston): gross × 12/112.<br><b>Soliqsiz</b> summadan (net) soliq: net × r/100.</p>
<div class="plant"><b>Zavoddan misol (stavka 12%).</b> Diler konditsionerlar partiyasi uchun QQS bilan $56,000 to‘ladi. Net = 56,000 × 100/112 = $50,000; QQS = $6,000.</div>
<h3>Ro‘yxatdan o‘tmagan to‘lovchi / qaytarilmaydigan soliq</h3>
<p>Kompaniya ro‘yxatdan o‘tmagan bo‘lsa (yoki soliq qaytarilmasa — masalan, ayrim mamlakatlarda yengil avtomobillar bo‘yicha), soliq xarid yoki aktiv <b>qiymatiga kiritiladi</b>.</p>
<div class="trap"><b>Imtihon tuzog‘i:</b> gross summadan soliqni hisoblashda gross ning 20% ini olish mumkin emas — 20/120 kerak. Sales tax hisobi qoldig‘i esa odatda <b>kredit</b> (byudjetga qarz).</div>
<div class="hack"><b>Layfxak:</b> 20% da soliq = gross ÷ 6; 17.5% da = gross × 7/47; 12% da = gross × 3/28.</div>
<h3>Imtihonda yoqtiriladigan yana bir necha narsa</h3>
<p><b>Trade discount</b> narxni soliq hisoblanishidan <b>oldin</b> kamaytiradi. $10,000 prays bo‘yicha 10% chegirma bilan oldik → net $9,000 → 20% soliq = $1,800. Soliqni $10,000 dan hisoblash — klassik xato.</p>
<p><b>Sales day book</b> odatda uch ustunli: gross, net va tax. Ledjerga: Dr Receivables (gross), Cr Revenue (net), Cr Sales tax (tax). Purchase day book uchun ham shunday, faqat teskari.</p>
<p><b>Qaytarishlar</b> (credit notes) soliqni qaytaradi: xaridordan qaytarish output tax ni, yetkazib beruvchiga qaytarish input tax ni kamaytiradi.</p>
<p><b>Qaytarilmaydigan input tax</b> (masalan, ayrim mamlakatlarda representation/entertainment yoki yengil avtomobil bo‘yicha) shunchaki xarajat yoki aktiv qiymatining bir qismiga aylanadi. U sales tax hisobiga tushmaydi.</p>
<p>Asosiy fikr: ro‘yxatdan o‘tgan to‘lovchida soliq <b>foydaga ta’sir qilmaydi</b>. U balans orqali «o‘tadi»: xaridordan yig‘di → davlatga berdi.</p>
`,
  },
  cash: {
    hint: 'Imprest = naqd pul + vaucherlar. To‘ldirish = (yangi) imprest − haqiqiy naqd pul.',
    theory: `
<h3>Cash book</h3>
<p>Cash book bank va/yoki naqd pul bo‘yicha barcha tushumlar (receipts — debet) va to‘lovlarni (payments — kredit) hisobga oladi. Ko‘pincha <b>ikki ustunli</b> (cash & bank) yuritiladi. Dr qoldiq — pul bor; Cr — <b>overdraft</b>.</p>
<h3>Petty cash va imprest tizimi</h3>
<p><b>Imprest system</b>: mayda xarajatlar kassasi qat’iy limitga ega (float, masalan $300). Har bir xarajat <b>petty cash voucher</b> bilan tasdiqlanadi. Davr oxirida kassa qoldiqni imprest ga qaytarish uchun <b>aynan xarajatlar summasiga to‘ldiriladi</b>.</p>
<p>Qoida: <b>Kassadagi naqd pul + vaucherlar summasi = imprest</b>. Naqd pul kam bo‘lsa — kamomad (shortage), uni tekshirish kerak.</p>
<p>Provodkalar: xarajatlar — <b>Dr Expenses (turlari bo‘yicha) / Cr Petty cash</b>; to‘ldirish — <b>Dr Petty cash / Cr Bank</b>.</p>
<div class="plant"><b>Zavoddan misol.</b> Yig‘uv sexi ustasining imprest i $500. Bir oyda: qo‘lqoplar $120, shoshilinch detalni olib kelish uchun taksi $45, yig‘ilishlar uchun choy $35 = $200. Kassada $300 qolishi kerak. To‘ldirish — <b>$200</b>. Agar rahbar limitni $600 ga oshirsa, to‘ldirish = 200 + 100 = $300.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> to‘ldirish = <b>sarflangan</b> (vaucherlar), imprest emas. Limit oshirilsa, farqni qo‘shing. Kamomad bo‘lsa, to‘ldirish = imprest − haqiqiy naqd pul.</div>
<div class="hack"><b>Layfxak:</b> «Kassa liq to‘ldiriladi»: imprest gacha qancha yetishmasa, shuncha to‘ldiramiz.</div>
`,
  },
  inv: {
    hint: 'Har bir pozitsiya bo‘yicha lower of cost and NRV. NRV = narx − tugatish xarajatlari − sotish xarajatlari. FIFO: qoldiq oxirgi narxlarda.',
    theory: `
<h3>IAS 2 Inventories — asosiy qoida</h3>
<p>Zaxiralar <b>lower of cost and net realisable value (NRV)</b> bo‘yicha, jami bo‘yicha emas, <b>har bir pozitsiya bo‘yicha alohida</b> (item by item) baholanadi.</p>
<h3>Cost ga nima kiradi</h3>
<ul><li><b>Cost of purchase</b>: sotib olish narxi, import bojlari, qaytarilmaydigan soliqlar, omborgacha yetkazish (carriage inwards) − trade discounts.</li>
<li><b>Cost of conversion</b>: to‘g‘ridan-to‘g‘ri mehnat, to‘g‘ridan-to‘g‘ri materiallar va <b>ishlab chiqarish ustama xarajatlari</b> (fixed production overheads <b>normal quvvat</b> bo‘yicha).</li>
<li><b>Other costs</b> — zaxirani hozirgi holati va joyiga keltirish uchun.</li></ul>
<p><b>Kirmaydi</b>: me’yordan ortiq yo‘qotishlar (abnormal waste), saqlash (ishlab chiqarish jarayonida zarur bo‘lmasa), ma’muriy ustama xarajatlar, <b>selling costs</b> (reklama, xaridorga yetkazish, sotuvchilar komissiyasi).</p>
<h3>NRV</h3>
<p><b>NRV = Estimated selling price − Costs to complete − Costs to sell</b>.</p>
<h3>Hisobdan chiqarish usullari (cost formulas)</h3>
<ul><li><b>FIFO</b> — birinchi kelgan birinchi ketadi: qoldiq — oxirgi narxlarda.</li>
<li><b>AVCO</b> — o‘rtacha tortilgan: <i>periodic</i> (davr uchun bitta o‘rtacha) yoki <i>continuous/perpetual</i> (har bir xariddan keyin yangi o‘rtacha).</li>
<li><b>LIFO taqiqlangan</b> (IAS 2).</li></ul>
<p>Narxlar o‘sganda FIFO AVCO ga qaraganda <b>yuqoriroq</b> closing inventory va foyda beradi.</p>
<h3>Xatolar ta’siri</h3>
<p>Closing inventory X ga oshirilgan → COS kamaygan, <b>joriy yil foydasi X ga oshgan</b>; keyingi yili opening inventory oshgan → <b>keyingi yil foydasi X ga kamaygan</b>.</p>
<div class="plant"><b>Zavoddan misol.</b> Omborda korpusi shikastlangan 40 ta kir yuvish mashinasi bor. Tannarx $250/dona. Panel almashtirilgandan keyin sotish narxi $260, panelni almashtirish $30, dilerga komissiya narxning 5% ($13).<br>NRV = 260 − 30 − 13 = $217 &lt; 250 → $217 bo‘yicha baholaymiz: 40 × 217 = <b>$8,680</b>, $1,320 COS ga hisobdan chiqariladi.</div>
<div class="trap"><b>Imtihon tuzog‘i:</b> cost va NRV <b>qatorma-qator</b> taqqoslanadi. A pozitsiyada NRV cost dan yuqori, B da past bo‘lsa — farqni «hisob-kitob» qilib bo‘lmaydi. NRV ni replacement cost bilan adashtirmang.</div>
<div class="hack"><b>Layfxak:</b> hisobot sanasidan keyingi inventarizatsiyani qayta hisoblash: <b>sanadan keyingi sotuvlarni tannarx bo‘yicha qo‘shamiz</b>, <b>sanadan keyingi xaridlarni ayiramiz</b> («vaqtni orqaga qaytaramiz»).</div>
`,
  },
};
