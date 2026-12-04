// English theory, batch 1: ctx, cf, de, bpe.
export default {
  ctx: {
    hint: 'Think about who LENDS to the company, who OWNS it and who REGULATES it. IASB — standards, Interpretations Committee — interpretations.',
    theory: `
<h3>Why financial statements exist</h3>
<p><b>Financial reporting</b> means presenting financial information about a company to external users. The <b>objective of general purpose financial reporting</b> (Conceptual Framework) is to provide information that is <b>useful to existing and potential investors, lenders and other creditors</b> when they decide whether to provide resources to the company.</p>
<p><b>Financial accounting</b> is recording and reporting for external users, under standards (IFRS), usually about the past period. <b>Management accounting</b> is information for internal decisions (budgets, product costs, actual vs plan); the format is free and it looks forward.</p>
<h3>Users and what they care about</h3>
<table class="tbl"><tr><th>User</th><th>What matters to them</th></tr>
<tr><td>Investors / shareholders</td><td>Risk and return, dividends, share value, quality of management (stewardship)</td></tr>
<tr><td>Lenders (banks, bondholders)</td><td>Ability to pay interest and repay the debt, security</td></tr>
<tr><td>Suppliers / trade payables</td><td>Will they be paid on time</td></tr>
<tr><td>Customers</td><td>Will the company keep operating (warranties, spare parts)</td></tr>
<tr><td>Employees</td><td>Stability, pay, pensions, prospects</td></tr>
<tr><td>Government & agencies</td><td>Taxes, statistics, regulation</td></tr>
<tr><td>Public</td><td>Jobs, environment, contribution to the region</td></tr>
<tr><td>Management</td><td>Running the business — but they can see all the information, so they are <b>not the main</b> audience of general purpose FS</td></tr></table>
<div class="plant"><b>Factory example.</b> Home appliance maker “TechnoDom” takes a loan for a new fridge assembly line. The bank looks at interest cover and security; the compressor supplier looks at payables days; dealers want to know the factory will still honour warranties in 3 years.</div>
<h3>Types of business entity</h3>
<ul><li><b>Sole trader</b> — one owner, <b>unlimited liability</b> (personal assets are at risk). Legally the business is not separate from the owner, but in the accounts the <b>business entity concept</b> applies — the business is recorded separately.</li>
<li><b>Partnership</b> — 2+ partners, usually unlimited liability.</li>
<li><b>Limited liability company</b> — a <b>separate legal entity</b>; shareholders’ liability is limited to what they invested in shares; ownership is separate from management (directors vs shareholders); accounts must be published and often audited.</li></ul>
<h3>Regulatory framework</h3>
<ul><li><b>IFRS Foundation</b> — the oversight body: funds the system, appoints IASB members, supervises.</li>
<li><b>IASB</b> (International Accounting Standards Board) — develops and issues <b>IFRS</b>.</li>
<li><b>IFRS Interpretations Committee</b> — issues <b>interpretations</b> (IFRIC) on difficult application issues.</li>
<li><b>IFRS Advisory Council</b> — advises the IASB and the Foundation.</li>
<li>National law (company law, tax law) + stock exchanges.</li></ul>
<h3>Corporate governance</h3>
<p><b>Directors</b> are responsible for preparing the financial statements and for the internal control system. <b>External auditors</b> give an <b>opinion</b> on whether the statements show a “true and fair view” — they do NOT prepare the statements and do not guarantee there are no errors. The <b>audit committee</b> (independent non-executive directors) oversees reporting and audit.</p>
<h3>A complete set of financial statements (IAS 1)</h3>
<p>Statement of financial position, statement of profit or loss and other comprehensive income, statement of changes in equity, statement of cash flows, notes, plus comparative figures.</p>
<div class="trap"><b>Exam trap:</b> “The auditor is responsible for preparing the financial statements” — false. The <b>directors</b> are. And “the IASB issues interpretations” — also false: that is the <b>IFRS Interpretations Committee</b>.</div>
<div class="hack"><b>Memory hack:</b> “<b>F</b>oundation <b>F</b>inances, <b>B</b>oard <b>B</b>uilds standards, <b>C</b>ommittee <b>C</b>larifies, <b>C</b>ouncil <b>C</b>onsults”.</div>
`,
  },
  cf: {
    hint: 'Fundamental: relevance (with materiality) and faithful representation (complete, neutral, free from error). Enhancing: comparability, verifiability, timeliness, understandability.',
    theory: `
<h3>Conceptual Framework for Financial Reporting</h3>
<p>The Framework is <b>not a standard</b>; it sets the concepts IFRS are built on and helps when there is no standard.</p>
<h3>Qualitative characteristics of useful information</h3>
<p><b>Fundamental:</b></p>
<ul><li><b>Relevance</b> — information can change decisions: it has <b>predictive value</b> and/or <b>confirmatory value</b>. Part of relevance is <b>materiality</b>: omitting or misstating it could influence users’ decisions; judged by size and nature of the item.</li>
<li><b>Faithful representation</b> — <b>complete</b>, <b>neutral</b> (no bias; supported by <b>prudence</b> — caution under uncertainty) and <b>free from error</b>. This includes <b>substance over form</b> — show the economic substance, not just the legal form.</li></ul>
<p><b>Enhancing:</b> <b>Comparability</b> (between periods and companies; <i>consistency</i> helps achieve it), <b>Verifiability</b> (independent observers would agree), <b>Timeliness</b>, <b>Understandability</b> (for a user with reasonable knowledge).</p>
<div class="hack"><b>Memory hack:</b> fundamental — <b>R</b>elevance and <b>F</b>aithful representation (“RF”). Enhancing — <b>CVTU</b>: “<b>C</b>an <b>V</b>alerie <b>T</b>ake <b>U</b>mbrella”.</div>
<h3>Underlying assumption — going concern</h3>
<p>Financial statements assume the company will continue to operate for the foreseeable future. If not, assets are measured on a break-up basis.</p>
<h3>Elements of financial statements</h3>
<ul><li><b>Asset</b> — a present <b>economic resource controlled</b> by the entity as a result of <b>past events</b>. An economic resource is a right that can produce economic benefits.</li>
<li><b>Liability</b> — a <b>present obligation</b> of the entity to <b>transfer an economic resource</b> as a result of past events.</li>
<li><b>Equity</b> — residual interest: assets − liabilities.</li>
<li><b>Income</b> — increases in assets / decreases in liabilities that increase equity (other than owners’ contributions).</li>
<li><b>Expenses</b> — decreases in assets / increases in liabilities that reduce equity (other than distributions to owners).</li></ul>
<p><b>Recognition</b> — an item is recognised if it meets a definition and recognition gives relevant, faithfully represented information.</p>
<h3>Measurement bases</h3>
<p><b>Historical cost</b>; <b>current value</b>: fair value (price between market participants), value in use (assets) / fulfilment value (liabilities), current cost (replacement cost).</p>
<h3>Other concepts the exam likes</h3>
<p><b>Accruals (matching)</b> — income and expenses are recognised when they arise, not when paid. <b>Consistency</b> — same accounting policies year after year. <b>Duality</b> — every transaction has two effects. <b>Offsetting</b> — assets and liabilities, income and expenses are not netted unless a standard allows it.</p>
<div class="plant"><b>Factory example.</b> The factory leases a paint line for washing machine bodies for 5 years. Legally the lessor owns it, but the factory controls it for its whole useful life → under <b>substance over form</b> it records a right-of-use asset and a liability.</div>
<div class="trap"><b>Exam trap:</b> prudence does NOT mean “understate assets and overstate provisions”. Deliberate understatement breaks neutrality. Also, materiality is an aspect of <b>relevance</b>, not a separate fundamental characteristic.</div>
`,
  },
  de: {
    hint: 'DEAD CLIC: Debit — Expenses, Assets, Drawings; Credit — Liabilities, Income, Capital.',
    theory: `
<h3>The accounting equation</h3>
<p><b>Assets = Liabilities + Capital (Equity)</b>. Expanded: <b>Assets = Liabilities + Opening capital + Profit + Capital introduced − Drawings</b>.</p>
<h3>The double entry rule</h3>
<p>Every transaction has at least one <b>Debit</b> and one <b>Credit</b> of equal amounts (duality).</p>
<div class="hack"><b>DEAD CLIC:</b><br><b>D</b>ebit increases: <b>E</b>xpenses, <b>A</b>ssets, <b>D</b>rawings.<br><b>C</b>redit increases: <b>L</b>iabilities, <b>I</b>ncome, <b>C</b>apital.</div>
<h3>Typical transactions</h3>
<table class="tbl"><tr><th>Transaction</th><th>Dr</th><th>Cr</th></tr>
<tr><td>Owner pays in cash</td><td>Cash/Bank</td><td>Capital</td></tr>
<tr><td>Credit sale</td><td>Receivables</td><td>Revenue (Sales)</td></tr>
<tr><td>Cash sale</td><td>Cash</td><td>Revenue</td></tr>
<tr><td>Credit purchase of goods</td><td>Purchases</td><td>Payables</td></tr>
<tr><td>Paying a supplier</td><td>Payables</td><td>Bank</td></tr>
<tr><td>Cash from a customer</td><td>Bank</td><td>Receivables</td></tr>
<tr><td>Non-current asset bought on credit</td><td>Non-current assets</td><td>Payables (other payables)</td></tr>
<tr><td>Owner takes cash</td><td>Drawings</td><td>Bank</td></tr>
<tr><td>Owner takes goods</td><td>Drawings</td><td>Purchases</td></tr>
<tr><td>Return from a customer (sales return)</td><td>Sales returns (Revenue)</td><td>Receivables</td></tr>
<tr><td>Return to a supplier (purchase return)</td><td>Payables</td><td>Purchase returns</td></tr>
<tr><td>Bank loan received</td><td>Bank</td><td>Loan</td></tr></table>
<h3>Ledger accounts (T-accounts) and closing</h3>
<p>To balance an account, put the larger side’s total on both sides; the difference is the <b>balance c/d</b> (carried down) on the smaller side and the <b>balance b/d</b> (brought down) on the opposite side at the start of the next period. Balance sheet accounts (assets, liabilities, capital) carry their balance forward; income and expense accounts are closed to the <b>P&L account</b>.</p>
<div class="plant"><b>Factory example.</b> “TechnoDom” sells 50 washing machines to a dealer at $300 on credit: <b>Dr Receivables 15,000 / Cr Revenue 15,000</b>. The dealer pays half: <b>Dr Bank 7,500 / Cr Receivables 7,500</b>. Receivables balance — Dr 7,500 (an asset).</div>
<div class="trap"><b>Exam trap:</b> “The bank statement shows a credit balance” — from the <b>bank’s</b> point of view it owes you, so you have money in the account (in your cash book it is a <b>debit</b>). Also remember: goods taken by the owner are credited to <b>Purchases</b>, not Revenue.</div>
<h3>How to decide “what is the debit” quickly</h3>
<p>Ask: <b>what came in</b> to the business — that is the debit (an asset grew, an expense arose, drawings). <b>Where it came from</b> — that is the credit (cash went out, a debt arose, income, capital).</p>
<p>Bought a van on credit: the van came in (Dr Non-current assets), a debt arose (Cr Payables). The owner took cash: Dr Drawings, Cr Bank.</p>
<h3>Balancing off a T-account</h3>
<p>Add up both sides. Put the difference on the smaller side as <b>Balance c/d</b> so the totals agree. In the new period it moves to the other side as <b>Balance b/d</b>. The balance is “on the bigger side”: if debits are bigger, it is a debit balance.</p>
`,
  },
  bpe: {
    hint: 'Credit sales → sales day book; credit purchases → purchase day book; returns → returns day books; cash → cash book; anything unusual → journal.',
    theory: `
<h3>Source documents</h3>
<table class="tbl"><tr><th>Document</th><th>Purpose</th></tr>
<tr><td>Quotation</td><td>Commercial offer with a price</td></tr>
<tr><td>Purchase order</td><td>Buyer’s order to the supplier</td></tr>
<tr><td>Sales order</td><td>Seller’s internal confirmation of the order</td></tr>
<tr><td>Delivery note / Despatch note</td><td>Travels with the goods (no prices)</td></tr>
<tr><td>Goods received note (GRN)</td><td>Internal warehouse document confirming receipt</td></tr>
<tr><td>Invoice</td><td>Request for payment</td></tr>
<tr><td>Credit note</td><td>Issued by the SELLER: reduces the customer’s debt (return, fault, discount)</td></tr>
<tr><td>Debit note</td><td>Issued by the BUYER to the seller as a request for a credit note</td></tr>
<tr><td>Statement of account</td><td>Supplier’s statement: all invoices, payments and the balance owed</td></tr>
<tr><td>Remittance advice</td><td>Buyer’s note of which invoices are being paid</td></tr>
<tr><td>Receipt</td><td>Confirms money received</td></tr></table>
<h3>Books of prime entry</h3>
<ul><li><b>Sales day book</b> — invoices issued to credit customers.</li>
<li><b>Purchase day book</b> — suppliers’ credit invoices.</li>
<li><b>Sales returns day book</b> — credit notes issued.</li>
<li><b>Purchase returns day book</b> — credit notes received from suppliers.</li>
<li><b>Cash book</b> — all bank (and cash) receipts and payments. Often also a ledger account.</li>
<li><b>Petty cash book</b> — small cash expenses.</li>
<li><b>The journal</b> — anything unusual: error corrections, depreciation, accruals, allowances, non-current assets bought on credit, closing entries.</li></ul>
<h3>Posting the totals</h3>
<p>Sales day book totals (with VAT): <b>Dr Receivables control (gross) / Cr Revenue (net) / Cr Sales tax (VAT)</b>. Each invoice is also posted to the <b>receivables ledger</b> (memorandum — customer detail, not part of double entry). Likewise the purchase day book: Dr Purchases (net), Dr Sales tax, Cr Payables control (gross).</p>
<div class="plant"><b>Factory example.</b> The “TechnoDom” warehouse receives 2,000 casings from a supplier — a <b>GRN</b> is prepared. Three days later the <b>invoice</b> arrives — recorded in the <b>purchase day book</b>. 30 casings are faulty — the factory sends a <b>debit note</b>, the supplier replies with a <b>credit note</b> → purchase returns day book.</div>
<div class="trap"><b>Exam trap:</b> a credit note received FROM a supplier goes to the <b>purchase returns day book</b>; one issued to a customer goes to the <b>sales returns day book</b>. Delivery notes and GRNs are not the basis for day book entries — the invoice is.</div>
<div class="hack"><b>Memory hack:</b> “Anything that does not fit the special books goes to the journal”.</div>
<h3>The document chain for a purchase</h3>
<p><b>Purchase order</b> (we order) → <b>delivery note / goods received note</b> (goods arrive) → <b>invoice</b> (supplier’s bill) → <b>remittance advice</b> (we say what we are paying) → <b>statement</b> (supplier shows what we owe for the month). A <b>credit note</b> reduces the debt (return, price error). A <b>debit note</b> is our request for a credit note.</p>
<p>A document does not go straight to the ledger: first it is recorded in a <b>book of prime entry</b>, and then the totals are posted to the general ledger.</p>
`,
  },
};
