// English lessons, pack 3: scf, incr, consPL, tax, rec, ratio, prov, sp. Blocks and check questions are aligned by index with the Russian lessons.
export default {
  scf: {
    blocks: [
      { title: 'Why a statement of cash flows', html: 'Profit and cash are different things: a company can be profitable and still run out of cash (it all went into inventory and receivables). The <b>statement of cash flows</b> (IAS 7) shows where cash came from and where it went during the year, in three sections:<ul><li><b>Operating</b> — the main business;</li><li><b>Investing</b> — buying and selling PPE and investments;</li><li><b>Financing</b> — shares, loans, dividends.</li></ul>' },
      { title: 'Indirect method', html: 'We start from <b>profit before tax</b> and turn it into cash:<ol><li>+ non-cash expenses (depreciation, loss on disposal), − non-cash income (profit on disposal);</li><li>+ finance costs (shown separately as a payment);</li><li>working capital changes: an increase in inventory and receivables is a minus, a decrease is a plus; an increase in payables is a plus, a decrease is a minus;</li><li>− interest and tax paid.</li></ol>' },
      { title: 'Example: cash from operating activities', html: 'PBT 50,000; depreciation 12,000; profit on sale of a machine 2,000; receivables up 5,000; inventory down 4,000; payables up 3,000; interest paid 1,500 and tax paid 8,000.<br>50,000 + 12,000 − 2,000 − 5,000 + 4,000 + 3,000 = 62,000<br>62,000 − 1,500 − 8,000 = <b>52,500</b>' },
      { title: 'How much tax was paid', name: 'Tax payable', dr: ['Paid (Bank) — balancing figure', 'Closing balance'], cr: ['Opening balance', 'P&L charge'] },
      { title: 'How much PPE was bought', name: 'PPE (carrying amount)', dr: ['Opening balance', 'Additions — balancing figure'], cr: ['Depreciation', 'Disposals at CA', 'Closing balance'] },
      { title: 'PPE additions', f: 'Additions = Closing CA − Opening CA + depreciation + CA of disposals − revaluation', calc: '130,000 − 100,000 + 15,000 + 5,000 − 0 = <b>50,000</b>' },
      { title: 'Investing and financing', html: '<b>Investing:</b> purchase of PPE (−), proceeds from sale of PPE (+, the full proceeds, not the profit), interest and dividends received (often here).<br><b>Financing:</b> share issues (+), loans raised and repaid, dividends paid (IAS 7 also allows operating).<br>Non-cash transactions (bonus issue, revaluation) do not appear in the statement.' },
      { title: 'Common mistakes', items: ['Adding the profit on disposal instead of deducting it.', 'Showing the profit on sale in investing rather than the proceeds.', 'Getting the sign of the receivables change wrong: an increase is a minus.', 'Including a bonus issue or a revaluation in the cash flow.', 'Using the tax charge instead of the tax paid.'] },
      { html: 'For tax, interest, PPE and loans draw a T-account: opening + charge − closing = payment. It saves time and protects against sign errors.' },
    ],
    check: [
      { q: 'Receivables increased by $5,000. In the indirect method:', o: ['Deduct $5,000', 'Add $5,000', 'Ignore it', 'Show it in investing'], ex: 'Cash is tied up in receivables.' },
      { q: 'Opening tax payable $6,000, closing $9,000, charge $14,000. Paid?', o: ['$11,000', '$14,000', '$17,000', '$5,000'], ex: '6 + 14 − 9.' },
      { q: 'A machine sold for $7,000 (profit $2,000), in investing:', o: ['+$7,000', '+$2,000', '+$5,000', '−$2,000'], ex: 'The proceeds are shown.' },
    ],
  },

  incr: {
    blocks: [
      { title: 'Incomplete records', html: 'Many small businesses do not keep double entry. There are only bank statements, balances and some documents. The task is to rebuild the missing figures (sales, purchases, drawings, profit). Tools:<ul><li>the accounting equation and the <b>net assets approach</b>;</li><li><b>T-accounts</b> for receivables, payables, cash and bank — with a balancing figure;</li><li><b>mark-up and margin</b>.</li></ul>' },
      { title: 'Profit from net assets', f: 'Profit = Increase in net assets + Drawings − Capital introduced', calc: 'Net assets 40,000 → 52,000; drawings 16,000; introduced 5,000 → 12,000 + 16,000 − 5,000 = <b>23,000</b>' },
      { title: 'Credit sales from the receivables T-account', name: 'Receivables', dr: ['Opening balance', 'Credit sales — balancing figure'], cr: ['Received from customers', 'Irrecoverable debts written off', 'Closing balance'] },
      { title: 'Mark-up and margin', html: '<b>Mark-up</b> is profit as a % of cost. <b>Margin</b> is profit as a % of revenue.<br>Mark-up 25%: cost 100, GP 25, sales 125 → margin 25/125 = 20%.<br>Conversion: margin = MU/(100 + MU); MU = margin/(100 − margin).' },
      { title: 'Example: lost inventory', html: 'A warehouse fire. Opening inventory $12,000, purchases $96,000, sales before the fire $120,000, margin 25%. Inventory of $8,000 survived.<br>COS = 120,000 × 75% = 90,000. There should be: 12,000 + 96,000 − 90,000 = 18,000. Lost: 18,000 − 8,000 = <b>$10,000</b>.' },
      { title: 'Example: drawings from the till', html: 'Cash: opening $500, closing $700. Cash takings $60,000; expenses paid from the till $4,000; banked $50,000; the owner took the rest.<br>500 + 60,000 − 4,000 − 50,000 − 700 = <b>$5,800</b> drawings.' },
      { title: 'Opening capital', f: 'Opening capital = Opening assets − Opening liabilities', calc: 'Van 8,000 + inventory 3,000 + receivables 2,000 + bank 1,000 − payables 2,500 = <b>11,500</b>' },
      { title: 'Common mistakes', items: ['Confusing mark-up and margin.', 'Forgetting capital introduced in the net assets approach.', 'Putting opening receivables on the credit side of the T-account.', 'Not including goods taken by the owner in drawings.', 'Treating an overdraft as an asset when calculating opening capital.'] },
      { html: 'First decide which figure is unknown, and choose the account where it is the only balancing figure. All the other amounts in that account must be known.' },
    ],
    check: [
      { q: 'Mark-up is 50%. What is the margin?', o: ['33⅓%', '50%', '25%', '66⅔%'], ex: '50/150.' },
      { q: 'Net assets rose by $10,000, drawings $8,000, capital introduced $3,000. Profit?', o: ['$15,000', '$21,000', '$5,000', '$10,000'], ex: '10 + 8 − 3.' },
      { q: 'Receivables: opening 4,000, closing 6,000, received 30,000. Credit sales?', o: ['$32,000', '$28,000', '$30,000', '$36,000'], ex: '30 + 6 − 4.' },
    ],
  },

  consPL: {
    blocks: [
      { title: 'The consolidated P&L', html: 'The consolidated statement of profit or loss adds the income and expenses of P and S <b>line by line at 100%</b>, and then:<ul><li>eliminates intra-group sales and purchases;</li><li>adds PURP to cost of sales;</li><li>eliminates intra-group interest and dividends;</li><li>adds extra depreciation on fair value adjustments and goodwill impairment;</li><li>at the bottom splits profit between <b>owners of P</b> and <b>NCI</b>.</li></ul>' },
      { title: 'Acquisition during the year', html: 'S’s results are included only <b>from the acquisition date</b>. If S was bought on 1 October and the year ends on 31 December, we take 3/12 of its revenue and expenses. S’s profit before acquisition is pre-acquisition and is not part of the group P&L.' },
      { title: 'Example: revenue and COS', html: 'Revenue: P $500,000, S $300,000. COS: P $300,000, S $200,000. S sold goods to P for $40,000; P still holds $15,000 of them, mark-up 50% → PURP 15,000 × 50/150 = $5,000.<br>Revenue = 500 + 300 − 40 = <b>$760,000</b>. COS = 300 + 200 − 40 + 5 = <b>$465,000</b>.' },
      { title: 'Eliminating the intra-group sale and PURP', rows: ['Revenue', 'Cost of sales', 'Cost of sales (PURP)', 'Inventory'], note: 'The sale and purchase within the group cancel out; PURP increases COS.' },
      { title: 'Profit attributable to NCI', f: 'NCI share = NCI% × (S’s post-acquisition profit − PURP if S is the seller − extra FV depreciation − impairment under the FV method)', calc: 'S’s profit 80,000, PURP (S) 5,000, NCI 25% → 25% × 75,000 = <b>18,750</b>' },
      { title: 'An associate in the P&L', html: 'An associate is not consolidated line by line. The P&L shows a single line, <b>share of profit of associate</b> = P% × the associate’s profit (less its share of PURP and impairment). The line comes after profit from operations and before profit before tax. Dividends from an associate are not income.' },
      { title: 'Example: an associate', html: 'P owns 30% of A. A’s profit is $50,000. A sold goods to P at a profit of $6,000, and P holds all of them.<br>Share of PURP: 30% × 6,000 = 1,800. Share of profit = 15,000 − 1,800 = <b>$13,200</b>.' },
      { title: 'Common mistakes', items: ['Including S for the full year when it was bought mid-year.', 'Reducing COS for PURP instead of increasing it.', 'Showing dividends from S or an associate as group income.', 'Allocating PURP to NCI when P is the seller.', 'Forgetting to eliminate intra-group interest.'] },
      { html: 'First apply the time proportion (how many months S was in the group), then the intra-group adjustments, and only at the end the NCI share.' },
    ],
    check: [
      { q: 'S was bought on 1 July, year to 31.12, S’s revenue for the year $600,000. Included in consolidated revenue (ignoring intra-group):', o: ['$300,000', '$600,000', '$150,000', '$0'], ex: '6/12.' },
      { q: 'Intra-group sales of $50,000. Consolidated revenue and COS:', o: ['Both fall by $50,000', 'Only revenue −$50,000', 'Only COS +$50,000', 'No change'], ex: 'Dr Revenue / Cr COS.' },
      { q: 'Group profit $120,000, NCI share $15,000. Attributable to owners of P?', o: ['$105,000', '$120,000', '$135,000', '$15,000'], ex: '120 − 15.' },
    ],
  },

  tax: {
    blocks: [
      { title: 'How sales tax works', html: 'Sales tax (VAT) is an indirect tax. A registered business:<ul><li>charges <b>output tax</b> on its sales and collects it from customers;</li><li>pays <b>input tax</b> to suppliers and reclaims it;</li><li>pays the government the difference: output − input.</li></ul>For the business it is neither income nor an expense: the tax passes through the balance sheet. Revenue and purchases are recorded <b>excluding tax</b> (net), receivables and payables including tax (gross).' },
      { title: 'Tax from an amount', f: 'From net: net × rate. From gross: gross × rate/(100 + rate)', calc: 'Gross 4,800 at 20%: 4,800 × 20/120 = <b>800</b>; net = 4,000' },
      { title: 'Credit sale of $1,000 + 20%', rows: ['Receivables', 'Revenue', 'Sales tax (output)'], note: 'The customer owes the gross amount; revenue is net.' },
      { title: 'Credit purchase of $500 + 20%', rows: ['Purchases', 'Sales tax (input)', 'Payables'], note: 'Input tax reduces the amount owed to the government.' },
      { title: 'Sales tax account for the quarter', name: 'Sales tax', dr: ['Input tax', 'Paid (Bank)', 'Closing balance (payable)'], cr: ['Opening balance', 'Output tax'] },
      { title: 'The balance and the balance sheet', html: 'A credit balance is tax <b>payable</b>: a current liability. A debit balance is <b>refundable</b>: a current asset (a receivable from the government).' },
      { title: 'Special cases', html: '<ul><li><b>Not registered</b> — input tax cannot be reclaimed and is included in the cost of purchases or the asset.</li><li><b>Irrecoverable tax</b> (for example, on a car) is included in the cost of the asset and depreciated.</li><li>A <b>trade discount</b> reduces the amount on which tax is calculated.</li><li>Goods returned to a supplier reduce input tax; a credit note to a customer reduces output tax.</li></ul>' },
      { title: 'Example: tax payable', html: 'Rate 20%. Sales including tax $360,000; purchases excluding tax $200,000; returns from customers excluding tax $6,000.<br>Output: 360,000 × 20/120 = 60,000; less tax on returns 1,200 → 58,800. Input: 40,000. Payable: <b>$18,800</b>.' },
      { title: 'Common mistakes', items: ['Calculating tax from a gross amount as gross × rate.', 'Recording revenue including tax.', 'Reclaiming tax for an unregistered business.', 'Confusing the balance: credit — payable, debit — refundable.', 'Thinking sales tax affects the gross profit of a registered business.'] },
      { html: 'First work out whether the amount is net or gross. The words “including tax”, “with tax” or “gross” mean 20/120, not 20%.' },
    ],
    check: [
      { q: 'Gross $2,400, rate 20%. Tax?', o: ['$400', '$480', '$2,000', '$200'], ex: '2,400 × 20/120.' },
      { q: 'A debit balance on sales tax at the period end is:', o: ['A current asset', 'A current liability', 'An expense', 'Income'], ex: 'Refundable.' },
      { q: 'An unregistered business bought goods for $5,000 + 12%. Purchases?', o: ['$5,600', '$5,000', '$600', '$4,400'], ex: 'The tax cannot be reclaimed.' },
      { q: 'Output $30,000, input $22,000. Payable:', o: ['$8,000', '$52,000', '$22,000', '$30,000'], ex: 'The difference.' },
    ],
  },

  rec: {
    blocks: [
      { title: 'Irrecoverable and doubtful debts', html: 'Not every customer pays. Accounting has two stages:<ul><li>An <b>irrecoverable debt</b> will definitely not be paid (bankruptcy). It is <b>written off</b>: removed from receivables, with an expense in P&L.</li><li>The <b>allowance for receivables</b> covers debts that may not be paid. It is a credit balance that reduces receivables in the balance sheet. Only the <b>change</b> in the allowance goes to P&L.</li></ul>' },
      { title: 'Writing off an irrecoverable debt of $2,000', rows: ['Irrecoverable debts expense', 'Receivables'], note: 'Write-offs come first; the allowance is then calculated on the remaining receivables.' },
      { title: 'Example: the expense for the year', html: 'Receivables $50,000 before writing off $2,000. Allowance 5%, opening $1,800.<br>1) Write-off: 2,000.<br>2) New allowance: 5% × 48,000 = 2,400; increase 600.<br>3) P&L expense: 2,000 + 600 = <b>$2,600</b>.<br>In the balance sheet: receivables 48,000 − allowance 2,400 = <b>$45,600</b>.' },
      { title: 'Increasing the allowance by $600', rows: ['Irrecoverable debts expense', 'Allowance for receivables'], note: 'If the allowance falls, the entry is reversed and the expense falls.' },
      { title: 'Specific and general allowance, ageing', html: 'A <b>specific</b> allowance is for a particular doubtful customer. A <b>general</b> allowance is a percentage of the remaining receivables. An <b>ageing analysis</b> applies a higher percentage to older debts: for example, up to 30 days 1%, 31–90 days 5%, over 90 days 30%.' },
      { title: 'A customer paid a debt written off last year ($700)', rows: ['Bank', 'Irrecoverable debts expense'], note: 'The debt is no longer in receivables, so we recognise a reduction in the expense.' },
      { title: 'Irrecoverable debts expense', f: 'Write-offs + (closing allowance − opening allowance) − recoveries of debts written off', calc: '2,000 + (3,800 − 5,000) − 400 = <b>400</b>' },
      { title: 'Common mistakes', items: ['Calculating the allowance before writing off irrecoverable debts.', 'Charging the whole allowance to the expense instead of the change.', 'Reducing the receivables control account by the allowance — the allowance is a separate account.', 'Making a specific allowance for a debt that is already definitely irrecoverable (it is written off).', 'Recording a recovered debt through revenue.'] },
      { html: 'The order is always the same: 1) write off irrecoverable debts; 2) calculate the new allowance on the remainder; 3) expense = write-offs + change in the allowance.' },
    ],
    check: [
      { q: 'The allowance fell from $8,000 to $6,500. Effect on profit:', o: ['+$1,500', '−$1,500', '−$6,500', 'None'], ex: 'A decrease in the allowance reduces the expense.' },
      { q: 'Receivables $80,000 (after write-offs), allowance 5%, opening $3,000. Change in P&L:', o: ['Expense $1,000', 'Expense $4,000', 'Income $1,000', 'Expense $3,000'], ex: '4,000 − 3,000.' },
      { q: 'The allowance for receivables in the balance sheet:', o: ['Reduces receivables', 'Is shown in liabilities', 'Increases receivables', 'Is shown in equity'], ex: 'A contra-asset.' },
    ],
  },

  ratio: {
    blocks: [
      { title: 'Why ratios', html: 'Ratios help compare a company with the previous year and with competitors. There are four groups: <b>profitability</b>, <b>liquidity</b>, <b>working capital efficiency</b> and <b>gearing</b>. In the exam it matters not only to calculate but also to <b>explain</b> the change.' },
      { title: 'Profitability', f: 'ROCE = PBIT / (Equity + Non-current liabilities) × 100; GP margin = GP / Revenue × 100; Operating margin = PBIT / Revenue × 100; Asset turnover = Revenue / Capital employed', calc: 'Revenue 5,000; GP 1,500; PBIT 600; CE 4,000 → ROCE 15%, GP margin 30%, operating margin 12%, asset turnover 1.25 (12% × 1.25 = 15%)' },
      { title: 'Liquidity', f: 'Current ratio = CA / CL; Quick ratio = (CA − Inventory) / CL', calc: 'CA 900, inventory 400, CL 500 → current 1.8, quick 1.0' },
      { title: 'Working capital', f: 'Inventory days = Inventory / COS × 365; Receivables days = Receivables / Revenue × 365; Payables days = Payables / COS × 365', calc: 'Revenue 5,000, receivables 600 → 43.8 days' },
      { title: 'Gearing', f: 'Gearing = Debt / (Debt + Equity) × 100; Interest cover = PBIT / Finance costs', calc: 'Debt 1,000, equity 3,000 → gearing 25%; PBIT 600, interest 80 → cover 7.5' },
      { title: 'Example: explaining changes', html: '<b>GP margin fell</b> while revenue grew → discounts for volume, higher purchase prices, a change in product mix.<br><b>Receivables days rose</b> from 30 to 55 → longer credit for large customers or poorer debt collection.<br><b>Payables days rose</b> while cash fell → the company is delaying payment because it is short of cash.<br><b>ROCE fell</b> after a revaluation of buildings → capital rose but profit did not.' },
      { title: 'Limitations of analysis', html: 'Different accounting policies (revaluation or cost, FIFO or AVCO), historical data, seasonality at the reporting date, one-off transactions, different industries. A ratio is a <b>signal</b>, not a conclusion.' },
      { title: 'Common mistakes', items: ['Calculating ROCE from profit after interest — PBIT is needed.', 'Including current liabilities in capital employed.', 'Using revenue instead of COS for inventory and payables days.', 'Explaining a change in GP margin by higher advertising costs (those are distribution costs).', 'Describing a rise in a ratio without its cause and consequences.'] },
      { html: 'In written answers use the pattern: what changed → a possible reason from the scenario → why it matters. Refer to facts from the question, not to general statements.' },
    ],
    check: [
      { q: 'PBIT 800, equity 3,000, non-current liabilities 1,000. ROCE?', o: ['20%', '26.7%', '16%', '80%'], ex: '800/4,000.' },
      { q: 'CA 600, inventory 200, CL 400. Quick ratio?', o: ['1.0', '1.5', '0.5', '2.0'], ex: '(600 − 200)/400.' },
      { q: 'A share issue used to repay a loan. Gearing will:', o: ['Fall', 'Rise', 'Not change', 'Become negative'], ex: 'Debt ↓, equity ↑.' },
    ],
  },

  prov: {
    blocks: [
      { title: 'What a provision is', html: 'A <b>provision</b> (IAS 37) is a liability of uncertain timing or amount. It is recognised only if <b>all three</b> conditions are met:<ol><li>a <b>present obligation</b> (legal or constructive) as a result of a <b>past event</b>;</li><li>a <b>probable</b> outflow of resources (more likely than not);</li><li>the amount can be <b>reliably estimated</b>.</li></ol>' },
      { title: 'Constructive obligation', html: 'An obligation can arise not only from a contract or law but also from an <b>established pattern of practice</b> or <b>public statements</b> that create an expectation in others. Example: a shop always refunds without a receipt, and customers know it; a company has publicly promised to clean up contaminated land.' },
      { title: 'Contingent liabilities and assets', html: 'A <b>contingent liability</b> is a possible obligation, or an outflow that is not probable (possible): <b>disclosure</b> only; if remote — nothing.<br>A <b>contingent asset</b>: virtually certain → an asset is recognised; probable → disclosure; otherwise — nothing.' },
      { title: 'Measurement: expected value', f: 'Provision = Σ (probability × amount) for a large number of cases', calc: '1,000 items: 10% repaired at $50 and 2% replaced at $400 → 100 × 50 + 20 × 400 = <b>13,000</b>' },
      { title: 'Setting up a warranty provision', rows: ['Warranty expense', 'Provision for warranties'], note: 'The provision is reviewed every year; its change goes to P&L.' },
      { title: 'Example: a change in the provision', html: 'Opening provision $20,000; $8,000 used during the year; $25,000 needed at the year end.<br>Balance after use 12,000 → 13,000 must be added → P&L expense <b>$13,000</b>.<br>If the provision falls from 80,000 to 65,000 with no use — profit <b>+15,000</b>.' },
      { title: 'What is not allowed', html: 'Provisions cannot be made for future operating losses, for planned repairs (no present obligation) or for a restructuring until a detailed plan is approved and announced to those affected. A reimbursement from an insurer is recognised as a separate asset only if virtually certain — the provision is not reduced.' },
      { title: 'Common mistakes', items: ['Requiring a contract to recognise a provision.', 'Recognising a contingent asset when it is probable.', 'Making a provision for future losses to “smooth” profit.', 'Deducting an insurance reimbursement from the provision in the balance sheet.', 'Charging the whole provision to P&L instead of its change.'] },
      { html: 'Use the probability table: probable → provision; possible → disclose; remote → nothing. For assets the threshold is higher: only virtually certain is recognised.' },
    ],
    check: [
      { q: 'A lawsuit, losing is possible, the amount is estimated. This is:', o: ['A contingent liability — disclose', 'A provision', 'Nothing', 'A contingent asset'], ex: 'The outflow is not probable.' },
      { q: 'A contingent asset that is probable:', o: ['Is disclosed', 'Is recognised', 'Is not reported', 'Reduces provisions'], ex: 'Recognition only if virtually certain.' },
      { q: 'Opening provision $10,000, $4,000 used, $9,000 needed. Expense?', o: ['$3,000', '$9,000', '$5,000', '$1,000'], ex: '9 − (10 − 4).' },
    ],
  },

  sp: {
    blocks: [
      { title: 'Sales and purchases', html: 'Revenue is sales of the main goods less returns (sales returns). Purchases are goods for resale less returns to suppliers (purchase returns). Delivery to us (<b>carriage inwards</b>) is part of cost of sales; delivery to customers (<b>carriage outwards</b>) is a distribution cost.' },
      { title: 'Two kinds of discount', html: 'A <b>trade discount</b> is a reduction from the list price (bulk buyer, regular customer). It is deducted on the invoice itself and not recorded separately.<br>A <b>settlement discount</b> is for early payment. Under IFRS 15, for the seller it is <b>variable consideration</b>: if the customer is expected to take it, revenue is recognised net of the discount from the start.<br>For the buyer, a discount obtained is <b>discount received</b>, other income, when the discount is actually taken.' },
      { title: 'Example: both discounts', html: 'List price $10,000, trade discount 10%, settlement 5% (the customer is expected to take it).<br>After trade: 9,000. Revenue: 9,000 × 95% = <b>$8,550</b>.' },
      { title: 'Sale of $20,000, 5% discount expected', rows: ['Receivables', 'Revenue'], note: 'If the customer pays in full after all: Dr Bank 20,000 / Cr Receivables 19,000 / Cr Revenue 1,000.' },
      { title: 'We, the buyer, pay a supplier with a discount', rows: ['Payables', 'Bank', 'Discount received'], note: 'Discount received is income for the buyer.' },
      { title: 'Cost of sales', f: 'COS = Opening inventory + Purchases + Carriage inwards − Purchase returns − Closing inventory', calc: '8,000 + 50,000 + 1,500 − 2,000 − 10,000 = <b>47,500</b>' },
      { title: 'Example: a classification error', html: 'Gross profit $60,000, but carriage outwards of $3,000 was wrongly included in COS. Corrected GP: <b>$63,000</b>. Net profit does not change — the expense moves to distribution costs.' },
      { title: 'Common mistakes', items: ['Recording a trade discount as a separate line.', 'Showing an expected settlement discount as an expense of the seller.', 'Including carriage outwards in cost of sales.', 'Adding purchase returns to purchases.', 'Recognising revenue on sale or return goods before the customer accepts them.'] },
      { html: 'For every discount ask: “whose is it and when is it known?” Trade — in the price straight away. Settlement for the seller — based on expectations at the time of sale. Discount received for the buyer — on payment.' },
    ],
    check: [
      { q: 'List price $5,000, trade 20%, settlement 4% (expected). Revenue?', o: ['$3,840', '$4,000', '$4,800', '$5,000'], ex: '5,000 × 0.8 × 0.96.' },
      { q: 'Carriage outwards belongs to:', o: ['Distribution costs', 'Cost of sales', 'Administrative expenses', 'Revenue'], ex: 'Delivery to customers.' },
      { q: 'Opening 6,000, purchases 40,000, purchase returns 1,000, closing 8,000. COS?', o: ['$37,000', '$39,000', '$35,000', '$45,000'], ex: '6 + 40 − 1 − 8.' },
    ],
  },
};
