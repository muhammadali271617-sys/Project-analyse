// English lessons, pack 2: ias10, acc, err, inv, cap, int, cons, bank. Blocks and check questions are aligned by index with the Russian lessons.
export default {
  ias10: {
    blocks: [
      { title: 'What IAS 10 is about', html: 'Time passes between the reporting date (for example, 31 December) and the date the directors authorise the financial statements (for example, 20 March). Things happen in that time. <b>IAS 10</b> decides what to do about them: correct the figures or only describe them in the notes.<br>Only events up to the <b>date of authorisation</b> of the statements are considered.' },
      { title: 'Adjusting events', html: 'An <b>adjusting event</b> gives new information about conditions that <b>already existed</b> at the reporting date. The figures in the statements are <b>corrected</b>.<br>Examples:<ul><li>the insolvency of a customer who owed money at the reporting date;</li><li>the sale of inventory below cost after the date (evidence of NRV at the date);</li><li>a court ruling on a case that started before the date;</li><li>finalising the price of an asset bought before the date;</li><li>the discovery of fraud or an error from the reporting year.</li></ul>' },
      { title: 'Non-adjusting events', html: 'A <b>non-adjusting event</b> is a condition that arose <b>after</b> the reporting date. The figures are not changed; if the event is material, the notes disclose its <b>nature</b> and an <b>estimate of its financial effect</b> (or state that it cannot be estimated).<br>Examples: a fire or flood after the date, a fall in the market value of investments, a share issue, the acquisition of another company, an announced restructuring, a strike, dividends declared after the date.' },
      { title: 'Two special cases', html: '<ol><li><b>Dividends</b> declared after the reporting date are not a liability at that date — disclosure only.</li><li><b>Going concern</b>: if after the date it becomes clear that the company cannot continue trading, the statements <b>must not</b> be prepared on a going concern basis, even if the cause arose after the date.</li></ol>' },
      { title: 'Example: correcting profit', html: 'Draft profit $500,000. Before authorisation it emerges that:<ol><li>a customer owing $12,000 at 31.12 has gone bankrupt → adjusting: −12,000;</li><li>inventory at cost $30,000 was sold in January for $22,000 → adjusting: −8,000;</li><li>a fire in February destroyed inventory worth $40,000 → non-adjusting, disclose;</li><li>dividends of $50,000 were declared → not a liability, disclose.</li></ol>Adjusted profit = 500,000 − 12,000 − 8,000 = <b>$480,000</b>.' },
      { title: 'Customer insolvency (adjusting)', rows: ['Irrecoverable debts expense', 'Receivables'], note: 'The debt was already bad at the reporting date, so it is written off in the reporting year.' },
      { title: 'Example: a lawsuit', html: 'A claim was filed in November; at 31.12 the provision is $20,000. In February the court orders payment of $35,000. This is adjusting: the provision rises by 15,000 and profit falls by 15,000.<br>Had the claim been filed in February for an event in January, it would be non-adjusting.' },
      { title: 'Common mistakes', items: ['Recognising dividends declared after the date as a liability.', 'Adjusting the figures for a fire or a market fall after the date.', 'Looking at the date of the event rather than when the <b>condition</b> arose.', 'Forgetting the special going concern rule.', 'Considering events after the date of authorisation.'] },
      { html: 'Ask one question: “Did this condition exist at the reporting date?” Yes → adjusting. No → non-adjusting, disclose if material.' },
    ],
    check: [
      { q: 'After the reporting date, fraud from the reporting year is discovered. This is:', o: ['An adjusting event', 'A non-adjusting event', 'Not an IAS 10 event', 'A contingent asset'], ex: 'Errors and fraud from the reporting year are adjusting.' },
      { q: 'A flood after the reporting date destroyed a warehouse. This is:', o: ['Non-adjusting — disclose', 'Adjusting — write off the inventory', 'A provision', 'Nothing'], ex: 'The condition arose after the date.' },
      { q: 'Draft profit $200,000. Inventory costing $10,000 was sold after the date for $7,000. Profit?', o: ['$197,000', '$190,000', '$200,000', '$193,000'], ex: 'Write-down to NRV of 3,000.' },
      { q: 'Dividends declared after the reporting date are:', o: ['Disclosed but not recognised', 'Recognised as a liability', 'Deducted from profit', 'Not mentioned'], ex: 'There was no obligation at the date.' },
    ],
  },

  acc: {
    blocks: [
      { title: 'The accruals principle', html: 'Under the <b>accruals basis</b>, income and expenses belong to the period in which they <b>arose</b>, not to the moment of payment. So at the year end we correct the amounts that went through the bank in the “wrong” period.' },
      { title: 'Four kinds of adjustment', html: '<ul><li><b>Accrued expense</b> (accrual) — the expense has arisen but is unpaid: December electricity, the invoice arrives in January. A liability.</li><li><b>Prepayment</b> — paid in advance for the next period: rent for January–September. An asset.</li><li><b>Accrued income</b> — income earned but not received: December interest on a deposit. An asset.</li><li><b>Deferred income</b> — money received in advance for a future period: rent paid ahead by a tenant. A liability.</li></ul>' },
      { title: 'Expense for the year', f: 'Expense = Paid − opening accrual + closing accrual + opening prepayment − closing prepayment', calc: 'Paid 14,000; opening prepayment 1,000; closing prepayment 1,500 → 14,000 + 1,000 − 1,500 = <b>13,500</b>' },
      { title: 'Rent account for the year', name: 'Rent expense', dr: ['Opening prepayment (b/d)', 'Bank — paid'], cr: ['P&L — expense for the year', 'Closing prepayment (c/d)'] },
      { title: 'Example: insurance from mid-year', html: 'Year to 31 December. Opening prepayment $600. On 1 April $3,000 was paid for the year ahead.<br>Closing prepayment: 3,000 × 3/12 = 750 (January–March of next year).<br>Expense: 600 + 3,000 − 750 = <b>$2,850</b>.' },
      { title: 'Accruing $700 of electricity at the year end', rows: ['Electricity expense', 'Accruals'], note: 'The expense for the year rises and a current liability appears in the balance sheet.' },
      { title: '$2,000 of December commission will arrive in January', rows: ['Accrued income', 'Commission income'], note: 'The income is earned, so we recognise it, with an accrued income asset.' },
      { title: 'Effect of errors', html: 'Accrual forgotten → expense understated → profit <b>overstated</b>, liabilities understated.<br>Prepayment forgotten → expense overstated → profit <b>understated</b>, assets understated.<br>A $500 prepayment recorded as an accrual → instead of −500 to the expense we recorded +500 → profit understated by <b>$1,000</b>.' },
      { title: 'Common mistakes', items: ['Confusing accrued income (an asset) with deferred income (a liability).', 'Forgetting opening balances: an opening accrual reduces the expense for the year.', 'Counting prepayment months from the wrong date.', 'Showing a prepayment as a liability.', 'Assuming that payment determines the expense for the year.'] },
      { html: 'Draw the expense T-account: opening balances, payments, closing balances — and the P&L expense is the balancing figure. This is the most reliable method in the exam.' },
    ],
    check: [
      { q: 'Paid $9,000, opening accrual $500, closing accrual $800. Expense?', o: ['$9,300', '$8,700', '$10,300', '$9,000'], ex: '9,000 − 500 + 800.' },
      { q: 'Rent received in advance from a tenant is:', o: ['Deferred income (a liability)', 'Accrued income (an asset)', 'A prepayment', 'Revenue'], ex: 'Received in advance.' },
      { q: 'Rent of $6,000 for a year paid on 1 October, year to 31.12. Prepayment?', o: ['$4,500', '$1,500', '$6,000', '$0'], ex: '9 months belong to next year.' },
      { q: 'An accrual was not recorded. Profit is:', o: ['Overstated', 'Understated', 'Correct', 'Depends on the amount'], ex: 'The expense was not recognised.' },
    ],
  },

  err: {
    blocks: [
      { title: 'Two kinds of error', html: 'Errors can be:<ul><li><b>ones that do not break</b> the TB agreement: omission, commission, principle, original entry, reversal, compensating;</li><li><b>ones that break</b> it: one side of an entry only, different amounts on the debit and credit, a balance not carried forward or on the wrong side, an addition error.</li></ul>For the second kind, the TB difference is placed temporarily in a <b>suspense account</b>.' },
      { title: 'How to correct: three steps', html: '<ol><li>What <b>was done</b> (the actual entry).</li><li>What <b>should have been done</b> (the correct entry).</li><li>The correction is the difference. If the error affected only one side, the other side of the correction goes to suspense.</li></ol>' },
      { title: 'Example: an error without suspense', html: 'A machine purchase of $5,000 was recorded as Dr Repairs / Cr Bank.<br>It should be: Dr PPE / Cr Bank. Correction: <b>Dr PPE 5,000 / Cr Repairs 5,000</b>. The TB agreed before, so no suspense is needed. Profit rises by 5,000 (less depreciation, if charged).' },
      { title: 'Correcting the machine', rows: ['PPE', 'Repairs expense'], note: 'Error of principle: the wrong type of account.' },
      { title: 'Example: errors with suspense', html: 'TB: debits are $780 less than credits, and the difference is put to suspense (Dr 780). Found:<ol><li>a $4,750 sale was posted to receivables as $4,570 → a debit of 180 is missing;</li><li>a $600 rent payment was recorded only in Bank (Cr) → a debit of 600 is missing.</li></ol>Corrections: Dr Receivables 180 / Cr Suspense 180; Dr Rent 600 / Cr Suspense 600. Suspense is cleared. Profit falls by 600 (rent expense).' },
      { title: 'Suspense account after corrections', name: 'Suspense account', dr: ['TB difference'], cr: ['Receivables', 'Rent expense'] },
      { title: 'Discount allowed of $300 credited instead of debited', rows: ['Discount allowed', 'Suspense'], note: 'We remove the wrong credit of 300 and post the correct debit of 300 — 600 in total.' },
      { title: 'Effect on profit', f: 'Corrected profit = Draft profit ± corrections to P&L accounts', calc: '50,000 − 600 (rent) + 5,000 (machine out of repairs) = <b>54,400</b>' },
      { title: 'Common mistakes', items: ['Putting to suspense the correction of an error that did not break the TB.', 'Correcting by one amount when the error is on the wrong side — double is needed.', 'Forgetting that corrections to balance sheet accounts do not change profit.', 'Confusing commission (same type of account) with principle (a different type).', 'Leaving a balance on suspense.'] },
      { html: 'For every error write: “was”, “should be”, “correction”. After all the corrections check that suspense is zero, and work out separately which lines affected P&L.' },
    ],
    check: [
      { q: 'A payment to a supplier was posted to another supplier’s account. This is:', o: ['An error of commission', 'An error of principle', 'An error of omission', 'An error that breaks the TB'], ex: 'Same type of account, wrong account.' },
      { q: 'A $2,000 sale was recorded as Dr Receivables 2,000 / Cr Revenue 200. Suspense?', o: ['$1,800 Cr', '$1,800 Dr', '$2,000 Cr', '$200 Dr'], ex: 'Debits exceed credits by 1,800.' },
      { q: 'An equipment purchase was recorded in repairs. Effect of the correction on profit (ignoring depreciation)?', o: ['Profit rises', 'Profit falls', 'No change', 'Suspense needed'], ex: 'We remove an expense.' },
    ],
  },

  inv: {
    blocks: [
      { title: 'The main rule of IAS 2', html: 'Inventory is measured at the <b>lower</b> of two amounts: <b>cost</b> and <b>NRV</b> (net realisable value). The comparison is made item by item (or by groups of similar items), not on the total.' },
      { title: 'What cost includes', html: 'Included: purchase price, import duties, delivery to the warehouse (carriage inwards), conversion costs, production overheads based on normal capacity.<br>Not included: selling costs, abnormal wastage, storage of finished goods, administrative overheads.' },
      { title: 'NRV', f: 'NRV = Expected selling price − costs to complete − selling costs', calc: 'Cost 5,000; price 4,000; costs to complete 600 → NRV 3,400 → write-down <b>1,600</b>' },
      { title: 'FIFO and AVCO', html: '<b>FIFO</b> — what was bought first is sold first; closing inventory is at the latest prices.<br><b>AVCO</b> — the weighted average price. When prices rise, FIFO gives <b>higher</b> closing inventory and <b>higher</b> profit. LIFO is not allowed under IFRS.' },
      { title: 'Example: FIFO and AVCO', html: '100 units bought at $10, then 200 units at $13. 150 units sold.<br><b>FIFO:</b> the last 150 remain at $13 = <b>$1,950</b>; COS = 1,000 + 2,600 − 1,950 = $1,650.<br><b>AVCO (periodic):</b> average (1,000 + 2,600)/300 = $12; closing 150 × 12 = <b>$1,800</b>; COS = $1,800.' },
      { title: 'Cost of sales', f: 'COS = Opening inventory + Purchases + Carriage inwards − Purchase returns − Closing inventory', calc: '8,000 + 50,000 + 1,000 − 2,000 − 10,000 = <b>47,000</b>' },
      { title: 'Closing inventory of $10,000', rows: ['Inventory (SOFP)', 'Cost of sales'], note: 'Next year starts with opening inventory of 10,000: Dr Cost of sales / Cr Inventory.' },
      { title: 'Example: an inventory error', html: 'Closing inventory for 20X5 is overstated by $6,000. Profit for 20X5 is overstated by 6,000. But opening inventory for 20X6 is also overstated → COS for 20X6 is higher → profit for 20X6 is <b>understated</b> by 6,000. Over two years the error reverses.' },
      { title: 'Example: a count after the year end', html: 'Count on 3 January: $45,000. On 1–3 January goods costing $2,000 were sold and a purchase of $1,500 was received.<br>Inventory at 31.12 = 45,000 + 2,000 − 1,500 = <b>$45,500</b>.' },
      { title: 'Common mistakes', items: ['Comparing cost and NRV on the total of all inventory.', 'Including selling costs in cost.', 'Thinking that FIFO gives lower profit when prices rise.', 'Ignoring how an error in closing inventory carries into the next year.', 'Forgetting to deduct costs to complete when finding NRV.'] },
      { html: 'For each item write two columns — cost and NRV — and take the lower. The total of the “lower” column is the inventory value.' },
    ],
    check: [
      { q: 'Cost $800, selling price $900, selling costs $150. Value?', o: ['$750', '$800', '$900', '$650'], ex: 'NRV 750 < 800.' },
      { q: 'When prices rise, higher closing inventory comes from:', o: ['FIFO', 'AVCO', 'Both the same', 'Depends on NRV'], ex: 'Closing inventory is at the newer prices.' },
      { q: 'What is NOT part of the cost of inventory?', o: ['Selling costs', 'Import duty', 'Carriage inwards', 'Purchase price'], ex: 'Selling costs are an expense.' },
      { q: 'Opening 5,000, purchases 40,000, closing 7,000. COS?', o: ['$38,000', '$52,000', '$40,000', '$33,000'], ex: '5 + 40 − 7.' },
    ],
  },

  cap: {
    blocks: [
      { title: 'Share capital', html: 'A company is financed by shareholders and lenders. Shares have a <b>nominal value</b>, for example $0.50. If shares are issued above nominal value, the nominal value goes to <b>share capital</b> and the excess to <b>share premium</b>.<br><b>Ordinary shares</b> carry votes and dividends at the directors’ discretion. <b>Irredeemable preference shares</b> are equity; <b>redeemable</b> ones are a liability (their dividends are a finance cost).' },
      { title: 'Issue of 100,000 shares of $0.50 nominal at $1.20', rows: ['Bank', 'Share capital', 'Share premium'], note: 'Share premium = 100,000 × (1.20 − 0.50).' },
      { title: 'Bonus issue and rights issue', html: 'A <b>bonus issue</b> gives free shares to existing shareholders out of reserves (usually share premium). No cash comes in and total equity does not change.<br>A <b>rights issue</b> sells shares to existing shareholders in proportion to their holdings, usually below market price. Cash comes in.' },
      { title: 'Bonus issue of 1 for 4 on 400,000 $1 shares', rows: ['Share premium', 'Share capital'], note: 'A transfer within equity.' },
      { title: 'Example: a bonus issue, then a rights issue', html: 'There were 800,000 $1 shares. Bonus 1 for 4 → +200,000 → 1,000,000 shares. Then rights 1 for 5 at $2 → +200,000 shares, $400,000 received: share capital +200,000, share premium +200,000.<br>Share capital afterwards = <b>$1,200,000</b>.' },
      { title: 'Loan notes and interest', html: 'Loan notes are long-term debt. Interest is accrued for the period the debt existed, regardless of payment.<br>Example: 10% loan notes of $200,000 issued on 1 April, year to 31.12. Charge 200,000 × 10% × 9/12 = 15,000. Paid 10,000 → accrual <b>5,000</b>.' },
      { title: 'Income tax', f: 'Tax expense = Current year estimate + prior year under-provision − prior year over-provision', calc: 'Estimate 25,000; last year estimated 20,000, paid 18,500 → over 1,500 → expense <b>23,500</b>; tax payable in the balance sheet 25,000' },
      { title: 'Dividends', html: 'Dividends are a distribution of profit, not an expense. They are shown in the SOCIE as a reduction of retained earnings. A liability arises when the dividend is <b>declared</b>. Dividends cannot be paid out of share premium.' },
      { title: 'Common mistakes', items: ['Recording the whole issue in share capital and forgetting share premium.', 'Thinking a bonus issue brings in cash.', 'Including redeemable preference shares in equity.', 'Charging a full year of interest on debt issued mid-year.', 'Reducing the tax expense for an under-provision.'] },
      { html: 'In share issue questions always find: how many new shares, the nominal value and the price. Share capital = shares × nominal value, share premium = shares × (price − nominal value).' },
    ],
    check: [
      { q: '50,000 shares of $1 nominal are issued at $1.80. Share premium rises by:', o: ['$40,000', '$50,000', '$90,000', '$0'], ex: '50,000 × 0.80.' },
      { q: 'A bonus issue affects total equity as follows:', o: ['No change', 'Increases it', 'Decreases it', 'Depends on the price'], ex: 'A transfer within equity.' },
      { q: 'Last year’s tax estimate $10,000, paid $11,000, current estimate $15,000. Tax expense?', o: ['$16,000', '$14,000', '$15,000', '$26,000'], ex: 'The under-provision of 1,000 is added.' },
      { q: 'Redeemable preference shares are:', o: ['A liability', 'Equity', 'Revenue', 'A reserve'], ex: 'There is an obligation to redeem.' },
    ],
  },

  int: {
    blocks: [
      { title: 'Intangible assets', html: 'An <b>intangible asset</b> (IAS 38) is an identifiable non-monetary asset without physical substance: patents, licences, software, brands, capitalised development costs. It is recognised if the company controls it, economic benefits are expected and its cost can be measured reliably.' },
      { title: 'Research and development', html: '<b>Research</b> is the search for new knowledge without a specific product. Always an <b>expense</b>.<br><b>Development</b> is applying knowledge to create a specific product. It <b>must</b> be capitalised if all the criteria are met; otherwise it is an expense.' },
      { title: 'The PIRATE criteria', html: '<ul><li><b>P</b>robable future economic benefits — there will be probable benefits (a market or internal use);</li><li><b>I</b>ntention — to complete it and use or sell it;</li><li><b>R</b>esources — there are resources to complete the project;</li><li><b>A</b>bility — to use or sell it;</li><li><b>T</b>echnical feasibility — has been demonstrated;</li><li><b>E</b>xpenditure — can be measured reliably.</li></ul>' },
      { title: 'Example: what to capitalise', html: 'Costs for the year $120,000: research $50,000, development $70,000. The criteria were met from 1 July; $30,000 of development was spent before that date.<br>Capitalise: 70,000 − 30,000 = <b>$40,000</b>. Expense: 50,000 + 30,000 = $80,000. Costs written off earlier are not reinstated later.' },
      { title: 'Amortisation of development costs', f: 'Capitalised costs / useful life × months since sales began', calc: '200,000 / 5 years × 6/12 = <b>20,000</b> (sales from 1 July)' },
      { title: 'Capitalising development costs', rows: ['Development costs (intangible asset)', 'Bank'], note: 'Amortisation starts when the product is available for commercial use.' },
      { title: 'Goodwill and brands', html: 'Internally generated goodwill and internally generated brands are <b>not recognised</b> — their value cannot be reliably separated. Purchased goodwill (on buying a business) is recognised.<br>Assets with an <b>indefinite</b> life are not amortised but are tested for impairment every year.' },
      { title: 'Common mistakes', items: ['Capitalising research.', 'Thinking that capitalising development is the company’s choice — when the criteria are met it is required.', 'Reinstating costs written off earlier.', 'Starting amortisation when development begins.', 'Recognising an internally generated brand or goodwill.'] },
      { html: 'Split costs by time: before the date the criteria are met — expense; after — asset. Research is always an expense, whatever the date.' },
    ],
    check: [
      { q: 'Research costs are:', o: ['Always an expense', 'Capitalised', 'At the company’s choice', 'Amortised over 5 years'], ex: 'IAS 38.' },
      { q: 'A patent of $60,000, life 10 years, 3 years have passed. Carrying amount?', o: ['$42,000', '$60,000', '$18,000', '$48,000'], ex: '60 − 6 × 3.' },
      { q: 'An internally generated brand is:', o: ['Not recognised', 'Recognised at valuation', 'Recognised at cost', 'Amortised'], ex: 'It cannot be measured reliably.' },
    ],
  },

  cons: {
    blocks: [
      { title: 'The consolidated balance sheet', html: 'The consolidated SOFP shows the group as a single company. Steps:<ol><li>add the assets and liabilities of P and S line by line (100% of S);</li><li>eliminate P’s investment in S and S’s share capital — replaced by goodwill;</li><li>show NCI in equity;</li><li>eliminate intra-group balances;</li><li>remove unrealised profit in intra-group inventory (PURP).</li></ol>' },
      { title: 'PURP', html: 'If one group company sold goods to another at a profit and the goods have not yet been sold outside, that profit is <b>unrealised</b> for the group. It is removed from inventory and from profit.<ul><li>Seller P: reduce group RE.</li><li>Seller S: reduce S’s profit — split between group RE (P%) and NCI (NCI%).</li></ul>' },
      { title: 'PURP from mark-up and margin', f: 'Mark-up: inventory held × MU/(100 + MU). Margin: inventory held × margin%', calc: 'Inventory held $50,000, mark-up 25% → 50,000 × 25/125 = <b>10,000</b>; at a 20% margin → <b>10,000</b>' },
      { title: 'PURP, seller P', rows: ['Retained earnings (group)', 'Inventory'], note: 'If the seller is S with 20% NCI: Dr RE 8,000, Dr NCI 2,000 / Cr Inventory 10,000.' },
      { title: 'Example: consolidated lines', html: 'Inventory: P $50,000, S $30,000, PURP $2,000 → <b>$78,000</b>.<br>Payables: P $70,000, S $50,000, S’s payables include $6,000 owed to P → <b>$114,000</b>. P’s receivables also fall by 6,000.<br>Share capital — P only.' },
      { title: 'Group RE with PURP', f: 'P’s RE + P% × (S’s post-acq profit − PURP if S is the seller) − PURP if P is the seller − share of impairment', calc: 'S post-acq 80,000, PURP (S) 4,000, P 80% → to group RE (80,000 − 4,000) × 80% = <b>60,800</b>' },
      { title: 'Intra-group balances and items in transit', html: 'One group company’s receivable and another’s payable are eliminated. If the amounts differ because of cash or goods in transit, first record the item “in transit” in the receiving company (for example, Dr Cash / Cr Receivables), then eliminate the matching amounts.' },
      { title: 'Common mistakes', items: ['Adding S’s share capital to the group’s share capital.', 'Calculating PURP from a mark-up as inventory × MU% (it should be MU/(100+MU)).', 'Sharing PURP with NCI when P is the seller.', 'Forgetting to reduce both receivables and payables by the intra-group balance.', 'Reducing goodwill for S’s dividends.'] },
      { html: 'Before calculating, mark who the seller is in the intra-group sale. That decides where PURP goes: to the group only, or partly to NCI.' },
    ],
    check: [
      { q: 'Intra-group goods held $40,000, mark-up 25%. PURP?', o: ['$8,000', '$10,000', '$32,000', '$5,000'], ex: '40,000 × 25/125.' },
      { q: 'PURP $5,000, seller S, P owns 75%. Group RE fall by:', o: ['$3,750', '$5,000', '$1,250', '$0'], ex: '75% of 5,000.' },
      { q: 'S’s share capital in the consolidated balance sheet is:', o: ['Not shown', 'Added to P’s', 'Shown in NCI', 'Shown in share premium'], ex: 'It is eliminated in the goodwill calculation.' },
    ],
  },

  bank: {
    blocks: [
      { title: 'Why reconcile with the bank', html: 'The cash book balance and the bank statement balance almost never agree. Reasons:<ul><li>the bank knows about things we have not yet recorded (charges, interest, standing orders, direct debits, BACS receipts, dishonoured cheques);</li><li>we have recorded things the bank has not yet processed (cheques written but not presented; money paid in but not yet credited);</li><li>errors — ours or the bank’s.</li></ul>' },
      { title: 'Two steps', html: '<ol><li><b>Correct the cash book</b>: record everything the bank knows and we do not, plus our errors. The corrected balance goes to the balance sheet.</li><li><b>Reconcile</b> the statement to the corrected cash book through <b>timing differences</b>: unpresented cheques and outstanding lodgements (and bank errors).</li></ol>' },
      { title: 'Correcting the cash book', name: 'Cash book (bank)', dr: ['Balance before correction', 'BACS receipt from a customer'], cr: ['Bank charges', 'Dishonoured customer cheque', 'Corrected balance (c/d)'] },
      { title: 'The reconciliation', f: 'Statement balance + outstanding lodgements − unpresented cheques ± bank errors = corrected cash book', calc: 'Statement 10,250 + lodgements 1,200 − unpresented 3,000 = <b>8,450</b>' },
      { title: 'Signs and overdrafts', html: 'On the statement, a “credit balance” is the bank’s debt to us, which means we have <b>money</b>. “Overdrawn” means we owe the bank.<br>With an overdraft it is easier to use a minus sign: statement −3,000; + lodgements 6,000; − unpresented 4,500 = −1,500 → overdraft $1,500.' },
      { title: 'Example: what goes where', html: 'A $250 insurance standing order is on the statement but not in our books → <b>in the cash book</b>.<br>A $900 cheque to a supplier written on 30.12 has not reached the bank → <b>in the reconciliation</b> (unpresented).<br>$1,200 paid in on 31.12, credited by the bank on 2.01 → <b>in the reconciliation</b> (outstanding lodgement).<br>The bank debited $200 in error → <b>in the reconciliation</b> as a bank error.' },
      { title: 'Common mistakes', items: ['Entering unpresented cheques in the cash book — they are already there.', 'Deducting outstanding lodgements from the statement instead of adding them.', 'Confusing a credit balance on the statement with an overdraft.', 'Showing the statement balance in the balance sheet instead of the corrected cash book.', 'Forgetting a dishonoured cheque — it reduces the cash book.'] },
      { html: 'Ask about every line: “Who does not know about this yet?” If we do not — the cash book. If the bank does not — the reconciliation.' },
    ],
    check: [
      { q: 'Cash book $5,000 Dr. Not recorded: a direct debit of $600 and interest received of $50. Corrected cash book?', o: ['$4,450', '$5,550', '$4,350', '$5,650'], ex: '5,000 − 600 + 50.' },
      { q: 'In the reconciliation, an unpresented cheque is:', o: ['Deducted from the statement balance', 'Recorded in the cash book', 'Added to the statement', 'Ignored'], ex: 'The bank has not yet paid it.' },
      { q: 'Corrected cash book $8,000, unpresented $3,000, outstanding lodgements $1,200. Statement?', o: ['$9,800', '$6,200', '$12,200', '$4,200'], ex: '8,000 + 3,000 − 1,200.' },
      { q: 'A bank charge that is not in the cash book:', o: ['Record it in the cash book (credit)', 'Add it to the reconciliation', 'Ignore it', 'Tell the bank'], ex: 'The bank knows, we do not.' },
    ],
  },
};
