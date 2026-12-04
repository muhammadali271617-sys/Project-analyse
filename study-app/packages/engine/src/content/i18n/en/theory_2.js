// English theory, batch 2: sp, tax, cash, inv.
export default {
  sp: {
    hint: 'Trade discount comes off straight away. Settlement discount: if we expect it to be taken → revenue net of the discount. COS = OI + Purchases + carriage inwards − returns − CI.',
    theory: `
<h3>Revenue and cost of sales</h3>
<p><b>Cost of sales = Opening inventory + Purchases + Carriage inwards − Purchase returns − Closing inventory</b>.<br><b>Gross profit = Revenue (net of sales returns) − Cost of sales</b>.</p>
<p><b>Carriage inwards</b> (delivery of purchases to us) → cost of sales. <b>Carriage outwards</b> (delivery to customers) → <b>distribution costs</b>, not COS.</p>
<h3>Trade discount</h3>
<p>A reduction from the list price for volume or loyalty. It is deducted <b>on the invoice itself</b> and <b>never recorded separately</b>: revenue and purchases are recorded net of the trade discount.</p>
<h3>Settlement (early settlement / cash) discount — IFRS 15</h3>
<p>A discount for paying early. It is <b>variable consideration</b>:</p>
<ul><li>When invoicing, decide: <b>do we expect the customer to take the discount?</b> If yes — record revenue <b>net</b> of the discount; if not — at the full amount.</li>
<li>If we expected it NOT to be taken but it was: <b>Dr Revenue / Cr Receivables</b> for the discount.</li>
<li>If we expected it to be taken but the customer paid late, in full: <b>Dr Receivables (or Bank) / Cr Revenue</b> for the discount.</li></ul>
<p><b>Discount received</b> (as the buyer): the purchase is recorded in full; if the discount is taken — <b>Dr Payables (full) / Cr Bank (paid) / Cr Discounts received</b> (other income).</p>
<div class="plant"><b>Factory example.</b> “TechnoDom” sells 100 fridges to a dealer at a list price of $500, trade discount 10%, settlement discount 3% for payment within 10 days. The dealer usually pays early.<br>After trade discount: 100 × 500 × 90% = $45,000. We expect the discount to be taken → revenue = 45,000 × 97% = <b>$43,650</b>.<br><table class="je"><tr><th></th><th>Account</th><th>$</th></tr><tr class="dr"><td>Dr</td><td>Receivables</td><td>43,650</td></tr><tr class="cr"><td>Cr</td><td>Revenue</td><td>43,650</td></tr></table>If the dealer pays the full $45,000 after 30 days: Dr Bank 45,000 / Cr Receivables 43,650 / Cr Revenue 1,350.</div>
<div class="trap"><b>Exam trap:</b> a trade discount never appears as a separate line. And under IFRS 15 a settlement discount is not an “expense” but an adjustment to revenue.</div>
<div class="hack"><b>Memory hack:</b> always take off the trade discount first, then think about the settlement discount and tax.</div>
<h3>Early settlement discounts in short</h3>
<p><b>We are the buyer.</b> The supplier offered a discount for quick payment and we took it → income <b>discounts received</b>: Dr Payables (whole debt) / Cr Bank (amount paid) / Cr Discounts received (discount).</p>
<p><b>We are the seller (IFRS 15).</b> If at the sale date we <b>expect</b> the customer to take the discount, revenue is recognised <b>net</b> of it straight away. If not — the full amount, and if the customer does take it, revenue is reduced.</p>
<p>A <b>trade discount</b> is not recorded separately at all: we simply record the sale or purchase at the reduced price.</p>
`,
  },
  tax: {
    hint: 'Tax from gross = gross × r/(100+r). Payable = output − input. Not registered — tax goes into cost.',
    theory: `
<h3>How sales tax (VAT) works</h3>
<p>A registered business collects tax for the government. <b>Output tax</b> — tax on sales (a liability). <b>Input tax</b> — tax on purchases (recoverable). <b>Payable = Output − Input</b>. If input is higher, the tax is refundable (an asset).</p>
<p>Neither revenue nor purchases of a registered business <b>include</b> the tax: they are recorded <b>net</b>.</p>
<h3>Entries</h3>
<table class="tbl"><tr><th>Transaction</th><th>Entry</th></tr><tr><td>Credit sale $1,000 + 20%</td><td>Dr Receivables 1,200 / Cr Revenue 1,000 / Cr Sales tax 200</td></tr><tr><td>Credit purchase $600 + 20%</td><td>Dr Purchases 600 / Dr Sales tax 120 / Cr Payables 720</td></tr><tr><td>Paying the tax</td><td>Dr Sales tax / Cr Bank</td></tr></table>
<h3>Gross ↔ net</h3>
<p>Tax from an amount <b>including tax</b> (gross): <b>Gross × r / (100 + r)</b>. At 20%: gross × 20/120 = gross × 1/6. At 12% (Uzbekistan): gross × 12/112.<br>Tax from an amount <b>excluding tax</b> (net): net × r/100.</p>
<div class="plant"><b>Factory example (12% rate).</b> A dealer paid $56,000 including VAT for a batch of air conditioners. Net = 56,000 × 100/112 = $50,000; VAT = $6,000.</div>
<h3>Unregistered business / irrecoverable tax</h3>
<p>If a company is not registered (or the tax is not recoverable — for example on cars in some countries), the tax is <b>included in the cost</b> of the purchase or asset.</p>
<div class="trap"><b>Exam trap:</b> when taking tax out of a gross amount, do not take 20% of gross — use 20/120. And the sales tax account usually has a <b>credit</b> balance (owed to the government).</div>
<div class="hack"><b>Memory hack:</b> at 20% tax = gross ÷ 6; at 17.5% = gross × 7/47; at 12% = gross × 3/28.</div>
<h3>A few more things the exam likes</h3>
<p>A <b>trade discount</b> reduces the price <b>before</b> tax is calculated. List price $10,000 with 10% discount → net $9,000 → 20% tax = $1,800. Calculating tax on $10,000 is a classic mistake.</p>
<p>The <b>sales day book</b> usually has three columns: gross, net and tax. Posted to the ledger: Dr Receivables (gross), Cr Revenue (net), Cr Sales tax (tax). The purchase day book is the same in reverse.</p>
<p><b>Returns</b> (credit notes) reverse the tax: a return from a customer reduces output tax; a return to a supplier reduces input tax.</p>
<p><b>Irrecoverable input tax</b> (e.g. on entertainment or a car in some countries) simply becomes part of the expense or the asset’s cost. It does not go to the sales tax account.</p>
<p>Key idea: for a registered business, the tax <b>does not affect profit</b>. It passes through the balance sheet: collected from the customer → paid to the government.</p>
`,
  },
  cash: {
    hint: 'Imprest = cash + vouchers. Top-up = (new) imprest − actual cash.',
    theory: `
<h3>Cash book</h3>
<p>The cash book records all receipts (debit) and payments (credit) through the bank and/or cash. It is often kept with <b>two columns</b> (cash & bank). A Dr balance means money in the account; Cr means an <b>overdraft</b>.</p>
<h3>Petty cash and the imprest system</h3>
<p><b>Imprest system</b>: the petty cash box has a fixed float (for example $300). Each payment is supported by a <b>petty cash voucher</b>. At the end of the period the box is <b>topped up by exactly the amount spent</b>, back to the imprest.</p>
<p>Rule: <b>Cash in the box + vouchers = imprest</b>. If there is less cash, there is a shortage to investigate.</p>
<p>Entries: expenses — <b>Dr Expenses (by type) / Cr Petty cash</b>; top-up — <b>Dr Petty cash / Cr Bank</b>.</p>
<div class="plant"><b>Factory example.</b> The assembly shop foreman has an imprest of $500. During the month: gloves $120, a taxi to fetch an urgent part $45, tea for meetings $35 = $200. $300 should be left in the box. Top-up — <b>$200</b>. If the manager raises the float to $600, the top-up = 200 + 100 = $300.</div>
<div class="trap"><b>Exam trap:</b> the top-up = <b>amount spent</b> (vouchers), not the imprest. If the float is increased, add the difference. If there is a shortage, the top-up = imprest − actual cash.</div>
<div class="hack"><b>Memory hack:</b> “Fill the box to the brim”: however much is missing from the imprest is the top-up.</div>
`,
  },
  inv: {
    hint: 'Lower of cost and NRV for each item. NRV = price − costs to complete − costs to sell. FIFO: closing inventory at the latest prices.',
    theory: `
<h3>IAS 2 Inventories — the main rule</h3>
<p>Inventory is measured at the <b>lower of cost and net realisable value (NRV)</b>, <b>item by item</b>, not in total.</p>
<h3>What goes into cost</h3>
<ul><li><b>Cost of purchase</b>: purchase price, import duties, irrecoverable taxes, delivery to the warehouse (carriage inwards) − trade discounts.</li>
<li><b>Cost of conversion</b>: direct labour, direct materials and <b>production overheads</b> (fixed production overheads based on <b>normal capacity</b>).</li>
<li><b>Other costs</b> — to bring the inventory to its present location and condition.</li></ul>
<p><b>Not included</b>: abnormal waste, storage (unless needed in the production process), administrative overheads, <b>selling costs</b> (advertising, delivery to customers, sales commission).</p>
<h3>NRV</h3>
<p><b>NRV = Estimated selling price − Costs to complete − Costs to sell</b>.</p>
<h3>Cost formulas</h3>
<ul><li><b>FIFO</b> — first in, first out: closing inventory at the latest prices.</li>
<li><b>AVCO</b> — weighted average: <i>periodic</i> (one average for the period) or <i>continuous/perpetual</i> (a new average after each purchase).</li>
<li><b>LIFO is prohibited</b> by IAS 2.</li></ul>
<p>When prices are rising, FIFO gives <b>higher</b> closing inventory and profit than AVCO.</p>
<h3>Effect of errors</h3>
<p>Closing inventory overstated by X → COS understated, <b>this year’s profit overstated by X</b>; next year opening inventory is overstated → <b>next year’s profit understated by X</b>.</p>
<div class="plant"><b>Factory example.</b> The warehouse holds 40 washing machines with damaged casings. Cost $250 each. Selling price after a panel replacement $260, replacement $30, dealer commission 5% of price ($13).<br>NRV = 260 − 30 − 13 = $217 &lt; 250 → value at $217: 40 × 217 = <b>$8,680</b>, write-down of $1,320 to COS.</div>
<div class="trap"><b>Exam trap:</b> cost and NRV are compared <b>line by line</b>. If item A has NRV above cost and item B below, you cannot offset them. And do not confuse NRV with replacement cost.</div>
<div class="hack"><b>Memory hack:</b> adjusting a count taken after the reporting date: <b>add back sales after the date at cost</b>, <b>deduct purchases after the date</b> (turn the clock back).</div>
`,
  },
};
