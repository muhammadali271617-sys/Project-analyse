// English theory, batch 5: err, tb, incr, fs.
export default {
  err: {
    hint: 'Steps: what was done → what should have been done → the difference. No second side — use suspense. Errors of omission/commission/principle/original entry/reversal/compensating do not affect the TB.',
    theory: `
<h3>Errors that do NOT unbalance the TB</h3>
<table class="tbl"><tr><th>Type</th><th>Example</th></tr>
<tr><td><b>Omission</b></td><td>A supplier invoice is not recorded at all</td></tr>
<tr><td><b>Commission</b> (wrong account of the same type)</td><td>A payment from customer A is posted to customer B; telephone is posted to electricity</td></tr>
<tr><td><b>Principle</b> (wrong type of account)</td><td>Buying a machine is recorded as repairs (capital vs revenue)</td></tr>
<tr><td><b>Original entry</b> (wrong amount on both sides)</td><td>An invoice for $1,520 is recorded as $1,250 on both sides</td></tr>
<tr><td><b>Reversal of entries</b></td><td>Dr and Cr are swapped</td></tr>
<tr><td><b>Compensating</b></td><td>Two errors of equal amounts cancel each other out</td></tr></table>
<h3>Errors that unbalance the TB → suspense account</h3>
<ul><li>Only one side recorded (single-sided entry);</li><li>Both entries on the same side (two debits);</li><li>Different amounts on Dr and Cr (a transposition on one side);</li><li>Wrong addition (casting) of an account; a balance left out when preparing the TB.</li></ul>
<p>If the TB does not balance, the difference is put temporarily to a <b>suspense account</b>: if debits are higher, suspense is a <b>credit</b>, and vice versa. Once all errors are corrected, suspense = 0.</p>
<h3>How to write a correcting journal</h3>
<ol><li>What was done? 2. What should have been done? 3. The difference → the entry. If one side is “missing”, the other side is suspense.</li></ol>
<div class="plant"><b>Factory example.</b> A payment of $7,450 to a components supplier is recorded correctly in the cash book but as $7,540 in the payables account. Debits are overstated by $90 → suspense Cr $90 in the TB. Correction: <b>Dr Suspense 90 / Cr Payables 90</b>.</div>
<h3>Effect on profit</h3>
<p>A correction affects profit only if it touches a P&L account (income/expenses, COS, closing inventory). A transfer between balance sheet accounts does not change profit.</p>
<div class="trap"><b>Exam trap:</b> “Discount received of $200 debited to the discount received account” — the error is 2 × 200 = $400 (a debit instead of a credit). And a transposition error is always divisible by 9 (for example, 7,540 − 7,450 = 90).</div>
<div class="hack"><b>Memory hack:</b> divide the TB difference by 9 — if it divides, look for a transposition; divide by 2 — look for an entry on the wrong side.</div>
`,
  },
  tb: {
    hint: 'Debit balances: assets, expenses, drawings. Credit: liabilities, capital, income. Inventory in the TB is opening.',
    theory: `
<h3>Trial balance</h3>
<p>A list of all general ledger balances: debits in one column, credits in the other. The totals must agree — this checks the arithmetic of double entry but does <b>not</b> guarantee there are no errors.</p>
<p><b>Debit balances</b>: assets, expenses, drawings, purchases, sales returns, carriage. <b>Credit balances</b>: liabilities, capital, revenue, purchase returns, accumulated depreciation, allowance, revaluation surplus, retained earnings.</p>
<h3>From TB to financial statements</h3>
<ol><li>Prepare the TB and deal with suspense.</li><li>Make the year-end adjustments: closing inventory, depreciation, accruals/prepayments, irrecoverable debts and allowance, provisions, tax, interest.</li><li>Prepare the P&L and SOFP (often through an <b>extended trial balance</b>).</li><li>Close the income and expense accounts to P&L; profit goes to retained earnings (or to capital for a sole trader).</li></ol>
<p><b>Closing inventory</b>: Dr Inventory (SOFP) / Cr Cost of sales (P&L). <b>Opening inventory</b> from the TB goes to COS.</p>
<p><b>Closing entries</b>: Dr Revenue / Cr P&L; Dr P&L / Cr Expenses; profit: Dr P&L / Cr Retained earnings.</p>
<div class="plant"><b>Factory example.</b> In TechnoDom’s TB inventory is $95,000 — this is <b>opening</b> inventory (at the start of the year). The year-end count is $112,000. In P&L: COS = 95,000 + purchases − 112,000; in the SOFP — 112,000.</div>
<div class="trap"><b>Exam trap:</b> inventory in the TB is almost always <b>opening</b>. Closing inventory is given in the notes and is not part of the TB (otherwise the TB would not balance).</div>
<div class="hack"><b>Memory hack:</b> write each adjustment as a Dr/Cr entry — then you can see which two lines of the statements it changes.</div>
`,
  },
  incr: {
    hint: 'Profit = ΔNA − capital introduced + drawings. Mark-up is on cost; margin is on sales. Build T-accounts for receivables/payables/cash.',
    theory: `
<h3>When records are incomplete</h3>
<p>Small businesses (sole traders) often have no full double entry. The task is to rebuild the missing figures.</p>
<h3>Technique 1 — Net assets (accounting equation)</h3>
<p><b>Closing net assets − Opening net assets = Profit + Capital introduced − Drawings</b>.<br>So: <b>Profit = ΔNet assets − Capital introduced + Drawings</b>.</p>
<h3>Technique 2 — Rebuilding accounts (T-accounts)</h3>
<ul><li><b>Receivables</b>: Opening + Credit sales = Cash received + Discounts + Irrecoverable debts + Returns + Closing → find credit sales.</li>
<li><b>Payables</b>: Opening + Credit purchases = Cash paid + Discounts received + Returns + Closing → find purchases.</li>
<li><b>Cash/Bank</b>: find drawings or stolen cash as the balancing figure.</li></ul>
<h3>Technique 3 — Mark-up and margin</h3>
<p><b>Mark-up</b> is a % of cost; <b>margin</b> is a % of sales.<br>Mark-up 25% ⇒ Cost 100, GP 25, Sales 125 ⇒ margin = 25/125 = 20%.<br>Formulas: margin = mark-up/(100+mark-up); mark-up = margin/(100−margin).</p>
<h3>Lost inventory (fire, theft)</h3>
<p>Expected closing inventory = Opening + Purchases − COS (from sales using the margin). Loss = expected − actual.</p>
<div class="plant"><b>Example.</b> An appliance repair centre (sole trader) has a fire in its spare parts store. Opening $12,000, purchases $70,000, sales $96,000, margin 25%. COS = 96,000 × 75% = 72,000. Expected inventory = 12,000 + 70,000 − 72,000 = 10,000. $2,500 survived → loss <b>$7,500</b>.</div>
<div class="trap"><b>Exam trap:</b> mixing up margin and mark-up is the No. 1 mistake. A 20% margin ≠ a 20% mark-up! Check what the percentage is based on.</div>
<div class="hack"><b>Memory hack:</b> always write the line “Cost — GP — Sales” in percentages (for example 100 / 25 / 125) and work by proportion.</div>
<h3>A toolkit for incomplete records</h3>
<p>Imagine a shop owner has brought you a bag of receipts and statements. There are no full records. What we do:</p>
<p>1) <b>Opening capital</b> = opening assets − opening liabilities (accounting equation).<br>2) A <b>receivables T-account</b> → find credit sales. A <b>payables T-account</b> → credit purchases.<br>3) The <b>cash/bank account</b> → find what is missing: drawings, stolen cash, cash takings.<br>4) <b>Mark-up / margin</b> → link sales and cost of sales, find closing inventory or losses.</p>
<p><b>Mark-up</b> is based on cost, <b>margin</b> on sales. A 25% mark-up = a 20% margin. Formula: margin = mark-up ÷ (100 + mark-up).</p>
<p>The owner took goods for personal use — these are <b>drawings</b> (Dr Drawings / Cr Purchases at cost). The owner brought their own car into the business — this is <b>capital introduced</b>.</p>
`,
  },
  fs: {
    hint: 'Order: Revenue − COS = GP; − distribution − admin = operating profit; − finance costs = PBT; − tax = profit for the year. Dividends — SOCIE; revaluation — OCI.',
    theory: `
<h3>Statement of profit or loss (IAS 1, expenses by function)</h3>
<table class="calc"><tr><td>Revenue</td><td>X</td></tr><tr><td>Cost of sales</td><td>(X)</td></tr><tr class="tot"><td>Gross profit</td><td>X</td></tr><tr><td>Distribution costs</td><td>(X)</td></tr><tr><td>Administrative expenses</td><td>(X)</td></tr><tr><td>Other income</td><td>X</td></tr><tr class="tot"><td>Profit from operations</td><td>X</td></tr><tr><td>Finance costs</td><td>(X)</td></tr><tr class="tot"><td>Profit before tax</td><td>X</td></tr><tr><td>Income tax expense</td><td>(X)</td></tr><tr class="tot"><td>Profit for the year</td><td>X</td></tr><tr><td>Other comprehensive income: revaluation gain</td><td>X</td></tr><tr class="tot"><td>Total comprehensive income</td><td>X</td></tr></table>
<h3>Statement of financial position</h3>
<p><b>Non-current assets</b> (PPE, intangibles, investments) → <b>Current assets</b> (inventories, trade receivables, prepayments, cash) → <b>Equity</b> (share capital, share premium, revaluation surplus, retained earnings) → <b>Non-current liabilities</b> (loan notes, long-term loans, redeemable preference shares) → <b>Current liabilities</b> (trade payables, accruals, tax payable, overdraft, interest payable, current portion of loans).</p>
<p>An asset or liability is <b>current</b> if it is expected to be realised or settled within 12 months or within the operating cycle.</p>
<h3>Statement of changes in equity (SOCIE)</h3>
<p>Columns: Share capital | Share premium | Revaluation surplus | Retained earnings | Total. Rows: opening balance, issue of shares, total comprehensive income (profit → RE, revaluation → RS), dividends paid, transfer of excess depreciation (RS → RE), closing balance.</p>
<div class="plant"><b>Factory example.</b> In TechnoDom’s P&L: depreciation of the press line → cost of sales; delivering fridges to dealers → distribution costs; accounts department salaries → administrative expenses; loan interest → finance costs; revaluation of the factory building → OCI.</div>
<div class="trap"><b>Exam trap:</b> dividends go in the SOCIE, not in P&L. A revaluation gain goes in OCI, not in profit. A loan repaid in instalments: the part repayable within the next 12 months is a current liability.</div>
<div class="hack"><b>Memory hack:</b> in Section B fill in the “easy” lines first (revenue, share capital), then do the workings for COS, expenses and PPE — marks are given line by line.</div>
<h3>Income tax in company accounts</h3>
<p>At the year end the company estimates income tax and records Dr Tax expense / Cr Tax payable. The next year the actual amount is often different. An <b>underprovision</b> (the estimate was too low) → a higher expense this year. An <b>overprovision</b> → a lower expense.</p>
<p>Tax expense = current year tax + last year’s underprovision (or − overprovision). Tax payable in the balance sheet = only the current year’s estimate.</p>
<h3>Share issues</h3>
<p>Shares issued above nominal value: nominal → <b>share capital</b>, the excess → <b>share premium</b>. A bonus issue comes from reserves, with no cash. A rights issue is for cash, at a discount to market.</p>
`,
  },
};
