// English theory, batch 4: cap, prov, ctl, bank.
export default {
  cap: {
    hint: 'Number of shares = share capital / nominal. Bonus: Dr SP/RE, Cr SC. Rights: cash, SC + SP. Tax charge = estimate + under − over.',
    theory: `
<h3>Company equity</h3>
<ul><li><b>Share capital</b> — number of shares × <b>nominal (par) value</b>.</li>
<li><b>Share premium</b> — the excess of the issue price over nominal value.</li>
<li><b>Revaluation surplus</b> — revaluation of PPE.</li>
<li><b>Retained earnings</b> — accumulated profit less dividends.</li></ul>
<h3>Share issues</h3>
<p><b>Issue at full price</b>: Dr Bank (number × price) / Cr Share capital (number × nominal) / Cr Share premium (difference).</p>
<p><b>Rights issue</b> — existing shareholders are offered new shares in proportion to their holding (for example, 1 for 4) at a price below market. Recorded like an ordinary issue for cash.</p>
<p><b>Bonus issue</b> (capitalisation) — free shares out of reserves: <b>Dr Share premium (or Retained earnings) / Cr Share capital</b>. No cash!</p>
<h3>Dividends</h3>
<p>Ordinary dividends are a distribution of profit: <b>Dr Retained earnings / Cr Bank</b> (shown in the <b>SOCIE</b>, not in P&L). Dividends declared <b>after</b> the reporting date are not a liability (IAS 10); they are disclosed. A dividend per share is calculated on the <b>number</b> of shares, not on nominal capital.</p>
<p><b>Preference shares</b>: redeemable — a <b>liability</b>, dividends are a finance cost; irredeemable — usually equity.</p>
<h3>Loan notes and finance costs</h3>
<p>Interest is charged for the period whether or not it has been paid: <b>Dr Finance costs / Cr Interest payable (accrual)</b>.</p>
<h3>Income tax</h3>
<p>In P&L: the estimate for the current year ± the under/over-provision for the previous year.<br>An <b>under-provision</b> from last year (more was paid than was provided) <b>increases</b> this year’s charge. An <b>over-provision</b> reduces it. The balance sheet shows the current year’s estimate.</p>
<div class="plant"><b>Factory example.</b> 2,000,000 shares of $0.50. A 1 for 4 rights issue at $1.20 → 500,000 shares: Share capital +250,000, Share premium +350,000, Bank +600,000. Then a 1 for 5 bonus issue from share premium: 2,500,000/5 = 500,000 shares × 0.50 = 250,000: Dr Share premium / Cr Share capital.</div>
<div class="trap"><b>Exam trap:</b> (1) nominal value is not always $1 — always work out the number of shares = share capital / nominal; (2) the order of the rights and bonus issues matters; (3) dividends are not a P&L expense.</div>
<div class="hack"><b>Memory hack:</b> tax: “Tax charge = current estimate + under − over”. Under means “not enough was provided”, so we top it up as an expense now.</div>
`,
  },
  prov: {
    hint: 'Provision: present obligation + probable + reliable estimate. Contingent liability (possible) — disclose; remote — nothing. Contingent asset: probable — disclose, virtually certain — recognise.',
    theory: `
<h3>Provisions</h3>
<p>A <b>provision</b> is a liability of uncertain timing or amount. It is recognised when <b>all three</b> conditions are met:</p>
<ol><li>A <b>present obligation</b> (legal or <b>constructive</b> — established practice, a public statement) as a result of a <b>past event</b>;</li>
<li>A <b>probable</b> outflow of economic benefits (more likely than not, &gt;50%);</li>
<li>A <b>reliable estimate</b> can be made.</li></ol>
<p>Measurement is the <b>best estimate</b>: for a large number of similar items (warranties) — <b>expected value</b> (weighted by probability); for a single obligation — the <b>most likely outcome</b>.</p>
<p>Entries: creating/increasing — <b>Dr Expense / Cr Provision</b>; decreasing — <b>Dr Provision / Cr Expense</b>. P&L takes the <b>change</b> in the provision.</p>
<h3>Contingent liabilities and assets</h3>
<table class="tbl"><tr><th>Likelihood</th><th>Liability</th><th>Asset</th></tr>
<tr><td>Virtually certain</td><td>Provision (recognise)</td><td>Recognise (no longer contingent)</td></tr>
<tr><td>Probable</td><td>Provision (recognise)</td><td>Disclose</td></tr>
<tr><td>Possible</td><td>Disclose (contingent liability)</td><td>Nothing</td></tr>
<tr><td>Remote</td><td>Nothing</td><td>Nothing</td></tr></table>
<p>No provision may be made for <b>future operating losses</b> or future repairs (there is no present obligation). Restructuring — only when there is a constructive obligation (a detailed plan has been announced to those affected).</p>
<div class="plant"><b>Factory example — warranty.</b> 20,000 washing machines were sold in the year with a 1-year warranty. Experience: 90% no defects, 8% minor repair $40, 2% major repair $250.<br>Expected value = 20,000 × (8% × 40 + 2% × 250) = 20,000 × (3.2 + 5) = <b>$164,000</b>. If the provision at the start of the year was $150,000 → the year’s expense from the change is $14,000.</div>
<div class="trap"><b>Exam trap:</b> “possible” → disclosure only; “probable” → recognition. A probable contingent asset is only disclosed, not recognised! Also, a provision is a liability, not a “reserve in equity”.</div>
<div class="hack"><b>Memory hack:</b> for liabilities “VC and P — provide, Possible — write a note, Remote — say nothing”. For assets everything shifts one step: VC — recognise, P — write a note, the rest — say nothing.</div>
<h3>A simple IAS 37 decision table</h3>
<p><b>Liabilities:</b> probable (&gt;50%) and measurable → <b>provision</b>. Possible → <b>disclose</b> a contingent liability in the notes. Remote → <b>nothing</b>.</p>
<p><b>Assets:</b> virtually certain → it is already an ordinary <b>asset</b>. Probable → <b>disclose</b> a contingent asset. Possible or remote → <b>nothing</b>.</p>
<p><b>The amount of the provision</b> is the best estimate. For many similar cases (a warranty on thousands of air conditioners) — <b>expected value</b>: the sum of “probability × cost”. For a single case (one lawsuit) — the <b>most likely outcome</b>.</p>
<p>P&L takes the <b>change</b> in the provision. When we actually pay — Dr Provision / Cr Bank, and no expense arises.</p>
`,
  },
  ctl: {
    hint: 'RLCA: Dr — b/d, credit sales, dishonoured cheques; Cr — cash, returns, bad debts, contra. Cash sales and the allowance are not included.',
    theory: `
<h3>Control accounts</h3>
<p>The <b>receivables ledger control account (RLCA)</b> is the total receivables account in the general ledger; the <b>receivables ledger</b> holds the detail for each customer (memorandum). The total of the individual balances must equal the control account balance.</p>
<table class="tbl"><tr><th>RLCA — Debit</th><th>RLCA — Credit</th></tr>
<tr><td>Balance b/d<br>Credit sales (from the sales day book)<br>Dishonoured cheques<br>Refunds to customers</td><td>Cash received from customers<br>Sales returns<br>Irrecoverable debts written off<br>Contra with payables<br>Settlement discounts (if not already in revenue)<br>Balance c/d</td></tr></table>
<table class="tbl"><tr><th>PLCA — Debit</th><th>PLCA — Credit</th></tr>
<tr><td>Cash paid to suppliers<br>Purchase returns<br>Discounts received<br>Contra<br>Balance c/d</td><td>Balance b/d<br>Credit purchases (from the purchase day book)</td></tr></table>
<p><b>NOT included</b> in control accounts: cash sales/purchases, the allowance for receivables, trade discounts.</p>
<p><b>Contra</b> — offsetting balances with a party that is both a customer and a supplier: Dr Payables / Cr Receivables.</p>
<h3>Reconciling the control account with the list</h3>
<p>Errors fall into two groups: (1) those affecting the <b>control account</b> (errors in day book totals, entries made in the ledger accounts but not in the general ledger, etc.); (2) those affecting the <b>list of balances</b> — posting errors on an individual customer’s account, a balance left out of the list.</p>
<h3>Supplier statement reconciliation</h3>
<p>Supplier’s statement vs our payables ledger: differences are payments in transit (cash in transit), invoices we have not yet received, returns not yet recorded by the supplier, and errors.</p>
<div class="plant"><b>Factory example.</b> The plastics supplier also buys defective casings from the factory for recycling. It owes the factory $3,000, and the factory owes it $18,000. Contra: Dr Payables 3,000 / Cr Receivables 3,000; the factory pays the remaining $15,000.</div>
<div class="trap"><b>Exam trap:</b> when correcting “the sales day book total was undercast”, you change the <b>control account</b>, not the list. And an error “invoice posted to the wrong customer” does not affect the total of the list at all!</div>
<div class="hack"><b>Memory hack:</b> ask yourself: “Where was the mistake made — in the totals (day book → general ledger) or in posting to customers?” Totals → control; customers → list.</div>
<h3>Which error sits where</h3>
<p>The control account is built from day book <b>totals</b>. The list of balances is built from the <b>individual</b> entries in personal accounts.</p>
<p>A day book total added up wrongly (undercast/overcast) → an error <b>only in the control account</b>. An invoice not posted to the customer’s personal account, or a balance left out of the list → <b>only in the list</b>. An invoice posted to the wrong customer → both totals are correct, and nothing needs correcting in the reconciliation.</p>
<p><b>Contra</b> (offset with someone who is both a customer and a supplier): Dr Payables control / Cr Receivables control.</p>
<p><b>Supplier statement reconciliation</b>: we compare the supplier’s statement with our account. The difference is often caused by money “in transit” and invoices we have not yet received.</p>
`,
  },
  bank: {
    hint: 'Step 1: correct the cash book (charges, DD, SO, BACS, dishonoured, errors). Step 2: statement + outstanding lodgements − unpresented cheques = corrected cash book.',
    theory: `
<h3>Why reconcile</h3>
<p>The balances in the <b>cash book</b> and on the <b>bank statement</b> usually differ. The reconciliation explains why and gives the correct figure for the balance sheet.</p>
<h3>Step 1. Correct the cash book</h3>
<p>Record what we only learned from the statement, and correct our own errors:</p>
<ul><li>Bank charges, interest charged, direct debits, standing orders — <b>reduce</b> the cash book.</li>
<li>Credit transfers (BACS) from customers, interest received — <b>increase</b> it.</li>
<li>Dishonoured cheques (a customer’s cheque bounced) — <b>reduce</b> it (and reinstate the receivable).</li>
<li>Errors in the cash book (transposition, wrong amount).</li></ul>
<p>The corrected cash book balance = the figure in the SOFP.</p>
<h3>Step 2. Reconcile the bank statement with the corrected cash book</h3>
<p><b>Balance per bank statement</b><br>+ <b>Outstanding lodgements</b> (uncleared deposits — paid in, not yet credited by the bank)<br>− <b>Unpresented cheques</b> (written, not yet presented for payment)<br>± Bank errors<br>= <b>Corrected cash book balance</b></p>
<h3>Signs</h3>
<p>On a bank statement a “credit balance” means we have money (for the bank it is a debt to us). A “debit balance / overdrawn” means an overdraft. In the cash book it is the other way round: debit = money, credit = overdraft.</p>
<div class="plant"><b>Factory example.</b> Cash book: $45,000 Dr. Statement: $52,300 Cr. The bank charged a fee of $300 and a direct debit for gas of $4,000; a dealer transferred $6,500 directly. Corrected cash book: 45,000 − 300 − 4,000 + 6,500 = <b>$47,200</b>. Reconciliation: 52,300 + outstanding lodgements 8,900 − unpresented cheques 14,000 = 47,200 ✓.</div>
<div class="trap"><b>Exam trap:</b> unpresented cheques and outstanding lodgements do <b>NOT</b> adjust the cash book (they are already recorded there). And bank charges do not adjust the statement — they are already on it.</div>
<div class="hack"><b>Memory hack:</b> “The bank knew first — correct the cash book. We knew first — adjust the statement in the reconciliation.”</div>
<h3>Two questions that save time</h3>
<p>For each item ask: <b>“Does the bank already know and we don’t?”</b> (bank charges, direct debit, dishonoured cheque, interest, our error in the cash book) → <b>correct the cash book</b>. <b>“Do we already know and the bank doesn’t yet?”</b> (unpresented cheques, outstanding lodgements) → this is a <b>timing difference</b>; it goes in the reconciliation and the cash book is left alone.</p>
<p>Reconciliation: <b>Balance per bank statement − unpresented cheques + outstanding lodgements ± bank errors = corrected cash book</b>.</p>
<p>An overdraft on a bank statement appears as a <b>debit</b> balance (to the bank you are a debtor), and in the cash book as a credit. In the balance sheet it is a current liability.</p>
`,
  },
};
