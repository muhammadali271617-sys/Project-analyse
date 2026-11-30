// English lessons, pack 4: ctl, fs, de, ppe, bpe, cf, ctx. Blocks and check questions are aligned by index with the Russian lessons.
export default {
  ctl: {
    blocks: [
      { title: 'Control accounts', html: 'When there are many customers and suppliers, each one’s personal account is kept in separate ledgers: the <b>receivables ledger</b> and the <b>payables ledger</b>. The general ledger holds one total account for all of them: the <b>receivables ledger control account (RLCA)</b> and the <b>payables ledger control account (PLCA)</b>.<br>The control account is part of the double entry; the personal accounts are memorandum. The total of the personal account balances (the list of balances) should equal the control account balance.' },
      { title: 'Receivables control for the year', name: 'Receivables ledger control account', dr: ['Opening balance', 'Credit sales', 'Dishonoured customer cheque'], cr: ['Received from customers', 'Discounts allowed', 'Irrecoverable debts written off', 'Contra with payables', 'Closing balance'] },
      { title: 'What goes where in the PLCA', html: '<b>PLCA credit</b>: opening balance, credit purchases (the purchase day book total).<br><b>PLCA debit</b>: payments to suppliers, discounts received, purchase returns, contra with receivables, closing balance.' },
      { title: 'Contra: a customer who is also our supplier', rows: ['Payables control', 'Receivables control'], note: 'The set-off reduces both accounts.' },
      { title: 'Reconciling the control account with the list', html: 'If the totals do not agree, look for errors. It is important to see where the error is:<ul><li><b>in the control account</b>: errors in day book totals (overcast/undercast), entries missed in the general ledger — corrected by a journal entry;</li><li><b>in the list</b>: a posting error to a personal account, an omitted balance, an addition error — only the list is corrected.</li></ul>' },
      { title: 'Example: a reconciliation', html: 'Control $48,500, list $47,900.<ol><li>A $600 balance was left out of the list → list +600.</li><li>The sales day book was overcast by $500 → control −500.</li><li>A $250 invoice was posted to a personal account twice → list −250.</li></ol>Control: 48,500 − 500 = <b>48,000</b>. List: 47,900 + 600 − 250 = 48,250 — still not agreeing, keep looking (difference 250).' },
      { title: 'Supplier statement reconciliation', html: 'A supplier’s statement is reconciled with our account for that supplier. Differences arise from timing (our payment in transit, a supplier invoice we have not yet received, a return the supplier has not yet recorded) and from errors (which must be corrected).' },
      { title: 'Common mistakes', items: ['Crediting the RLCA with a dishonoured customer cheque — it increases the debt (debit).', 'Correcting the control account for an error in a personal account.', 'Crediting the PLCA with discounts received.', 'Thinking the reconciliation will find a completely omitted invoice — both sides are understated equally.', 'Including the allowance for receivables in the RLCA.'] },
      { html: 'For each error decide: did it go into the day book totals (→ control account) or only into the posting to a personal account (→ list)? Sometimes it affects both.' },
    ],
    check: [
      { q: 'The sales day book total is undercast by $400. Correction:', o: ['RLCA +400', 'List −400', 'RLCA −400', 'Nothing'], ex: 'Totals go to the control account.' },
      { q: 'What goes on the debit side of the PLCA?', o: ['Purchase returns', 'Credit purchases', 'Opening balance', 'Interest charged'], ex: 'It reduces the debt.' },
      { q: 'A credit balance in the receivables ledger is shown in the balance sheet as:', o: ['Payables', 'Receivables', 'Revenue', 'Not shown'], ex: 'We owe the customer.' },
    ],
  },

  fs: {
    blocks: [
      { title: 'A complete set of statements under IAS 1', html: 'The complete set:<ul><li><b>Statement of financial position</b> (SOFP, the balance sheet);</li><li><b>Statement of profit or loss and other comprehensive income</b>;</li><li><b>Statement of changes in equity</b> (SOCIE);</li><li><b>Statement of cash flows</b>;</li><li><b>Notes</b> — accounting policies and explanations;</li><li>comparative figures for the previous year.</li></ul>Assets and liabilities are not offset (no offsetting) unless a standard requires or permits it.' },
      { title: 'The balance sheet: current and non-current', html: '<b>Current</b> — expected to be settled or used within 12 months (or the operating cycle): inventory, receivables, prepayments, cash; payables, accruals, overdraft, tax, the part of a loan repayable within 12 months.<br><b>Non-current</b> — everything else: PPE, intangibles, long-term loans, loan notes, redeemable preference shares.' },
      { title: 'P&L by function', html: 'Revenue<br>− Cost of sales (purchases, inventory, production depreciation, carriage inwards)<br>= <b>Gross profit</b><br>− Distribution costs (delivery to customers, selling, advertising)<br>− Administrative expenses (office, directors, accounts department, irrecoverable debts)<br>+ Other income<br>= <b>Profit from operations</b><br>− Finance costs<br>= <b>Profit before tax</b><br>− Income tax expense<br>= <b>Profit for the year</b><br>+ OCI (revaluation surplus) = <b>Total comprehensive income</b>.' },
      { title: 'Tax in the P&L and in the balance sheet', f: 'Tax expense = current year estimate ± prior year under/over-provision; the balance sheet shows only the current year estimate', calc: 'Estimate 30,000, over-provision 2,000 → expense 28,000, tax payable 30,000' },
      { title: 'Example: the SOCIE', html: 'Opening: share capital 100,000, share premium 20,000, revaluation surplus 15,000, retained earnings 80,000 (total 215,000).<br>During the year: share issue 40,000 (nominal 25,000, premium 15,000); profit 35,000; revaluation +10,000; dividends 12,000.<br>Closing total equity: 215,000 + 40,000 + 35,000 + 10,000 − 12,000 = <b>288,000</b>.' },
      { title: 'Accruing half a year’s interest on 8% loan notes of $100,000', rows: ['Finance costs', 'Accruals (interest payable)'], note: 'The finance cost is for the whole year, regardless of payment.' },
      { title: 'IAS 8 in brief', html: 'A <b>change in accounting policy</b> (for example, cost → revaluation, FIFO → AVCO) is applied retrospectively. A <b>change in accounting estimate</b> (useful life, allowance percentage) is applied prospectively. Material prior period errors are corrected retrospectively.' },
      { title: 'Common mistakes', items: ['Showing dividends in the P&L — they belong in the SOCIE.', 'Putting the whole loan in non-current without separating the part repayable within 12 months.', 'Including an over-provision in tax payable in the balance sheet.', 'Showing the revaluation surplus in profit for the year — it is OCI.', 'Confusing distribution costs and administrative expenses.'] },
      { html: 'In a Section B question do the workings first (COS, depreciation, allowance, accruals, tax), then transfer the totals to the statement template. That makes errors easier to find.' },
    ],
    check: [
      { q: 'Where are a company’s dividends shown?', o: ['In the SOCIE', 'In the P&L as an expense', 'In OCI', 'Only in the cash flow'], ex: 'They are a distribution of profit.' },
      { q: 'A $500,000 loan is repaid at $100,000 a year. In current liabilities:', o: ['$100,000', '$500,000', '$400,000', '$0'], ex: 'The part due within 12 months.' },
      { q: 'The revaluation surplus for the year is shown in:', o: ['OCI', 'Revenue', 'Other income in the P&L', 'Current liabilities'], ex: 'Other comprehensive income.' },
    ],
  },

  de: {
    blocks: [
      { title: 'The accounting equation', html: 'The basis of accounting: <b>Assets = Capital + Liabilities</b>. Every transaction changes at least two items so that the equation still holds. For example, buying a machine for cash: one asset goes up and another goes down. Taking a loan: assets and liabilities rise by the same amount.' },
      { title: 'Debit and credit', html: 'Every entry has a <b>debit</b> (the left side of the account) and a <b>credit</b> (the right side), and they are always equal.<ul><li><b>A debit increases:</b> assets, expenses, drawings.</li><li><b>A credit increases:</b> liabilities, capital, income.</li></ul>Memory aid DEAD CLIC: Debit — Expenses, Assets, Drawings; Credit — Liabilities, Income, Capital.' },
      { title: 'A truck bought for $40,000: $10,000 from the bank, the rest on credit', rows: ['Non-current assets (vehicle)', 'Bank', 'Other payables'], note: 'A compound entry: one debit, two credits.' },
      { title: 'Goods sold on credit for $2,000', rows: ['Receivables', 'Revenue'], note: 'When the customer pays: Dr Bank / Cr Receivables.' },
      { title: 'Balancing the Bank account for the month', name: 'Bank', dr: ['Owner’s capital', 'From customers'], cr: ['Paid to suppliers', 'Rent', 'Closing balance (c/d)'] },
      { title: 'Closing the accounts at the year end', html: 'Income and expense accounts (<b>temporary</b>) are closed to the P&L at the year end: their balances are transferred and the year starts from zero. Asset, liability and capital accounts carry their balances into the next year (balance b/d).' },
      { title: 'Example: an error in the side of an entry', html: 'A customer paid $2,000 for a credit sale recorded earlier, but the bookkeeper recorded Dr Bank / Cr Revenue. Revenue was counted twice (overstated by 2,000) and receivables were not reduced (overstated by 2,000). It should have been Cr Receivables.' },
      { title: 'Common mistakes', items: ['Thinking that a debit is always “good” and a credit “bad”.', 'Recording the sale of a non-current asset as revenue — it is a profit on disposal.', 'Forgetting that sales returns is a debit account.', 'Treating the owner’s personal expenses as business expenses.', 'Carrying the purchases balance into the next year.'] },
      { html: 'Before an entry ask: “Which two items change, and in which direction?” Then apply the rule: an increase in an asset or expense is a debit; an increase in a liability, capital or income is a credit.' },
    ],
    check: [
      { q: 'Assets $120,000, liabilities $45,000. Capital?', o: ['$75,000', '$165,000', '$45,000', '$120,000'], ex: '120 − 45.' },
      { q: 'Paying a supplier from the bank:', o: ['Dr Payables / Cr Bank', 'Dr Bank / Cr Payables', 'Dr Purchases / Cr Bank', 'Dr Payables / Cr Purchases'], ex: 'The debt and the cash both fall.' },
      { q: 'Which balance is normally a debit?', o: ['Drawings', 'Capital', 'Revenue', 'Payables'], ex: 'DEAD.' },
    ],
  },

  ppe: {
    blocks: [
      { title: 'What PPE is', html: '<b>Property, plant and equipment</b> (IAS 16) are tangible assets used for more than one period: buildings, machines, vehicles, furniture. They are recognised at <b>cost</b> and then depreciated over their useful life. Land is usually not depreciated.' },
      { title: 'What cost includes', html: 'Included: purchase price (less trade discount), duties, non-refundable taxes, delivery, site preparation, installation, testing, professional fees (architect, engineer).<br>Not included: staff training, general administrative costs, repairs that just maintain condition (revenue expenditure).' },
      { title: 'Straight line', f: '(Cost − Residual value) / Useful life', calc: '(50,000 − 5,000) / 5 = <b>9,000</b> a year' },
      { title: 'Reducing balance', f: 'Carrying amount at the start of the year × %', calc: 'Cost 50,000, 20%: year 1 — 10,000 (CA 40,000); year 2 — 20% × 40,000 = <b>8,000</b>' },
      { title: 'Example: a purchase during the year', html: 'A $60,000 machine bought on 1 April, 10% straight line, monthly depreciation. Year to 31 December.<br>60,000 × 10% × 9/12 = <b>$4,500</b>. If the policy is “a full year in the year of purchase” — 6,000.' },
      { title: 'Depreciation for the year', rows: ['Depreciation expense', 'Accumulated depreciation'], note: 'In the balance sheet: cost − accumulated depreciation = carrying amount.' },
      { title: 'Changes in estimates', html: 'If the useful life or residual value is revised, it is a <b>change in accounting estimate</b>: prior years are not restated. The new depreciation is based on the current CA over the remaining life.<br>Example: CA $36,000, 4 years remaining (it was 6) → 36,000 / 4 = <b>9,000</b> a year.' },
      { title: 'Sale of a machine: cost 60,000, depreciation 45,000, sold for 12,000', name: 'Disposal account', dr: ['Cost'], cr: ['Accumulated depreciation', 'Proceeds', 'Loss on disposal'] },
      { title: 'Common mistakes', items: ['Including staff training in cost.', 'Depreciating land.', 'Taking the reducing balance percentage of cost instead of CA.', 'Restating prior years when the useful life changes.', 'Calculating the profit on disposal as proceeds − cost.'] },
      { html: 'Always check how the question charges depreciation in the year of purchase and sale: monthly or a full year. It is one line in the question, but it changes the answer.' },
    ],
    check: [
      { q: 'Cost $80,000, residual $8,000, life 6 years. Straight line per year?', o: ['$12,000', '$13,333', '$14,667', '$10,000'], ex: '72,000/6.' },
      { q: 'Reducing balance 25%, cost $40,000. Depreciation for year 2?', o: ['$7,500', '$10,000', '$5,000', '$8,750'], ex: '25% × 30,000.' },
      { q: 'What is NOT part of the cost of a machine?', o: ['Staff training', 'Delivery', 'Installation', 'Duty'], ex: 'An expense of the period.' },
    ],
  },

  bpe: {
    blocks: [
      { title: 'The path of a transaction', html: '<ol><li><b>Document</b>: invoice, credit note, debit note, goods received note, remittance advice, petty cash voucher.</li><li><b>Book of prime entry</b>: transactions are first recorded in books of prime entry — as a list, by type.</li><li><b>Ledger</b>: the book totals are posted to the general ledger (nominal ledger), and individual amounts to the personal accounts of customers and suppliers.</li><li><b>Trial balance</b> and the financial statements.</li></ol>' },
      { title: 'Books of prime entry', html: '<ul><li><b>Sales day book</b> — credit sales (from invoices to customers).</li><li><b>Purchase day book</b> — credit purchases.</li><li><b>Sales returns day book</b> and <b>purchase returns day book</b> — returns (from credit notes).</li><li><b>Cash book</b> — cash received and paid.</li><li><b>Petty cash book</b> — small cash expenses.</li><li><b>Journal</b> — everything non-routine: error corrections, depreciation, allowances, buying non-current assets on credit, closing entries.</li></ul>' },
      { title: 'Documents', html: 'An <b>invoice</b> is the seller’s bill. A <b>credit note</b> — the seller reduces the customer’s debt (a return, faulty goods). A <b>debit note</b> — the buyer asks the supplier for a credit note. A <b>goods received note</b> confirms that the goods arrived. A <b>remittance advice</b> accompanies a payment and says which invoices are being paid.<br>Matching the order, the GRN and the invoice (<b>three-way match</b>) protects against paying for goods not delivered.' },
      { title: 'Posting the purchase day book total for the month', rows: ['Purchases', 'Sales tax (input tax)', 'Payables control'], note: 'The individual amounts for each supplier are also posted to the personal accounts in the payables ledger.' },
      { title: 'A $600 credit note received from a supplier', rows: ['Payables control', 'Purchase returns'], note: 'Recorded through the purchase returns day book.' },
      { title: 'Example: which book?', html: 'A credit sale → sales day book. A payment to a supplier → cash book. A depreciation charge → journal. A machine bought on credit → journal. Goods returned by a customer → sales returns day book. A $15 taxi → petty cash book.' },
      { title: 'Common mistakes', items: ['Confusing a credit note with a debit note: a debit note is issued by the buyer.', 'Recording a credit sale in the cash book.', 'Recording depreciation other than through the journal.', 'Treating the personal accounts in the ledger as part of the double entry when there is a control account.', 'Forgetting input tax when posting the purchase day book.'] },
      { html: 'Ask two questions: “Is there a movement of cash?” (yes → cash book) and “Is there a document from a third party?” (no → journal).' },
    ],
    check: [
      { q: 'Which book is depreciation recorded in?', o: ['Journal', 'Cash book', 'Purchase day book', 'Petty cash book'], ex: 'A non-routine entry.' },
      { q: 'A debit note is sent by:', o: ['The buyer to the supplier', 'The supplier to the buyer', 'The bank', 'The auditor'], ex: 'A request for a credit note.' },
      { q: 'Purchase day book total: net $40,000, tax $8,000. Credit to payables control?', o: ['$48,000', '$40,000', '$8,000', '$32,000'], ex: 'Gross.' },
    ],
  },

  cf: {
    blocks: [
      { title: 'The Conceptual Framework', html: 'The <b>Conceptual Framework</b> is the basis on which the IASB builds its standards. It is not a standard and does not override IFRS, but it helps explain why the rules are as they are and resolve issues no standard covers.<br>The objective of general purpose financial reporting is to provide <b>useful</b> information to existing and potential investors, lenders and other creditors for decisions about the company’s resources.' },
      { title: 'Fundamental characteristics', html: '<b>Relevance</b> — the information affects decisions (predictive and confirmatory value). One aspect of it is <b>materiality</b>: omission or misstatement could influence decisions; the threshold depends on the company, there is no single figure.<br><b>Faithful representation</b> — complete, neutral, free from error. This includes <b>substance over form</b>: we report the economic substance, not the legal form. Prudence (caution in judgements) supports neutrality but does not allow deliberate understatement.' },
      { title: 'Enhancing characteristics', html: '<ul><li><b>Comparability</b> — periods and companies can be compared; like things look alike, different things look different.</li><li><b>Verifiability</b> — independent observers would reach a similar conclusion.</li><li><b>Timeliness</b> — information is available in time.</li><li><b>Understandability</b> — clear to a user with reasonable knowledge.</li></ul>' },
      { title: 'Elements of financial statements', html: 'An <b>asset</b> is a present economic resource <b>controlled</b> by the company as a result of past events.<br>A <b>liability</b> is a present obligation to transfer an economic resource as a result of past events.<br><b>Equity</b> is the residual interest in the assets after deducting liabilities.<br><b>Income</b> and <b>expenses</b> are increases and decreases in assets or liabilities that change equity, other than contributions from and distributions to owners.' },
      { title: 'Example: substance over form', html: 'A company “sells” a warehouse to a bank and agrees to buy it back in a year at a higher price, while continuing to use it. Legally it is a sale. In substance it is a <b>loan secured on the warehouse</b>: the warehouse stays an asset, the cash received is a liability, and the price difference is interest.' },
      { title: 'Going concern and accruals', html: '<b>Going concern</b> is the underlying assumption: the company will continue operating for the foreseeable future. If not, the statements are prepared on a <b>break-up basis</b>.<br><b>Accruals</b> — transactions are recorded in the period in which they occur, not when cash is paid.<br>Measurement: historical cost and current value (fair value, value in use, current cost).' },
      { title: 'Common mistakes', items: ['Treating prudence as a fundamental characteristic.', 'Requiring an asset to be owned — control is what is needed.', 'Confusing comparability with uniformity.', 'Thinking that materiality is a fixed 5% of profit.', 'Treating timeliness as part of faithful representation.'] },
      { html: 'Remember the structure: 2 fundamental (relevance, faithful representation) + 4 enhancing (comparability, verifiability, timeliness, understandability). Questions often test which group a characteristic belongs to.' },
    ],
    check: [
      { q: 'Which characteristic is enhancing?', o: ['Timeliness', 'Relevance', 'Faithful representation', 'Materiality'], ex: 'Enhancing.' },
      { q: 'Under the Framework an asset must be:', o: ['Controlled by the company', 'Owned by the company', 'Tangible', 'Paid for'], ex: 'Controlled.' },
      { q: 'Leasing a warehouse for its whole useful life while keeping control is an example of:', o: ['Substance over form', 'Going concern', 'Timeliness', 'Consistency'], ex: 'Substance matters more than form.' },
    ],
  },

  ctx: {
    blocks: [
      { title: 'Why financial statements are needed', html: 'Financial statements tell external users about the company’s <b>financial position</b> (balance sheet), its <b>performance</b> (profit) and how <b>cash</b> moved. Their primary users are existing and potential <b>investors, lenders and other creditors</b>. Management is not a primary user: it gets information inside the company.' },
      { title: 'Users and their interests', html: '<ul><li><b>Investors</b> — profitability, dividends, growth in value.</li><li><b>Banks and lenders</b> — ability to repay the loan and interest.</li><li><b>Suppliers</b> — whether they will be paid on time.</li><li><b>Customers</b> — whether the company will keep operating (warranties, supplies).</li><li><b>Employees</b> — stability, pay.</li><li><b>Government and tax authorities</b> — taxes, statistics.</li><li><b>The public</b> — impact on the local economy and environment.</li></ul>' },
      { title: 'Business forms', html: 'A <b>sole trader</b> — one owner, unlimited liability, not legally separate (but separate in the accounts — the business entity concept).<br>A <b>partnership</b> — several owners.<br>A <b>limited liability company</b> — a separate legal person, can sue in its own name, shareholders are liable only for what they invested, must keep accounting records and publish financial statements.' },
      { title: 'Who is responsible for the statements', html: 'A company’s financial statements are prepared and signed by the <b>directors</b>. The <b>external auditor</b> does not prepare them but gives an opinion on whether they show a <b>true and fair view</b>, with reasonable (not absolute) assurance. True and fair means free from material misstatement, not accurate to the cent.' },
      { title: 'Corporate governance', html: '<b>Corporate governance</b> is the system by which a company is directed and controlled. The directors are accountable to the shareholders. The <b>audit committee</b> (usually independent non-executive directors) oversees financial reporting, internal control and the work of the external auditors.' },
      { title: 'Who sets the rules', html: 'The <b>IFRS Foundation</b> is the oversight body. It includes:<ul><li>the <b>IASB</b> — develops and issues IFRS standards;</li><li>the <b>IFRS Interpretations Committee</b> — issues interpretations (IFRIC);</li><li>the <b>IFRS Advisory Council</b> — gives advice but issues nothing.</li></ul>' },
      { title: 'Example: financial and management accounting', html: '<b>Financial accounting</b> — for external users, under standards (IFRS), for a past period, required for companies.<br><b>Management accounting</b> — for management, free format, often forecasts and budgets, not regulated by standards. A production budget is management accounting and is not part of the IAS 1 set.' },
      { title: 'Common mistakes', items: ['Thinking the auditor prepares the financial statements.', 'Thinking the auditor guarantees there are no errors.', 'Calling management the primary user of general purpose financial statements.', 'Saying the Advisory Council issues interpretations.', 'Thinking a sole trader is not separate from the owner in the accounts.'] },
      { html: 'In questions about users look for the link “who → what decision”. A bank decides on a loan → liquidity and ability to pay; an investor decides whether to buy shares → profit and growth.' },
    ],
    check: [
      { q: 'Who is responsible for preparing a company’s financial statements?', o: ['The directors', 'The auditors', 'The shareholders', 'The IASB'], ex: 'The auditor gives an opinion.' },
      { q: 'IFRIC interpretations are issued by:', o: ['IFRS Interpretations Committee', 'IFRS Advisory Council', 'IASB', 'The auditors'], ex: 'The Advisory Council only gives advice.' },
      { q: 'An auditor gives:', o: ['Reasonable assurance', 'Absolute assurance', 'A guarantee of no errors', 'A tax return'], ex: 'Reasonable assurance.' },
    ],
  },
};
