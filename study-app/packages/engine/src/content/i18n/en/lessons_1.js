// English lessons, pack 1: etb, grp, gw, sole, reval, rev, cash, tb. Blocks and check questions are aligned by index with the Russian lessons.
export default {
  etb: {
    blocks: [
      { title: 'Why year-end adjustments are needed', html: 'The trial balance (TB) shows account balances <b>before</b> the year is closed. It usually lacks items that did not come through documents: depreciation, accruals, prepayments, the change in the receivables allowance, tax and closing inventory.<br><br><b>Year-end adjustments</b> turn the “raw” TB into correct financial statements. Each adjustment is an ordinary double entry: one side is almost always in P&L and the other in the balance sheet (SOFP).' },
      { title: 'How an extended trial balance works', html: 'The ETB is a worksheet with columns:<ul><li><b>TB</b> (Dr/Cr) — the opening balances;</li><li><b>Adjustments</b> (Dr/Cr);</li><li><b>P&L</b> (Dr/Cr) — income and expenses after adjustments;</li><li><b>SOFP</b> (Dr/Cr) — assets, liabilities, capital.</li></ul>Each line goes in full either to P&L or to the SOFP. The difference between the P&L columns is the profit; the same figure is added to the SOFP, and the balance sheet columns agree.' },
      { title: 'Closing inventory', rows: ['Inventory (SOFP)', 'Cost of sales (P&L)'], note: 'Unsold goods are an asset. Cost of sales falls, so profit rises by 12,000.' },
      { title: 'Depreciation for the year', rows: ['Depreciation expense (P&L)', 'Accumulated depreciation (SOFP)'], note: 'Profit −5,000; net assets −5,000 through accumulated depreciation.' },
      { title: 'An accrued expense and a prepayment', rows: ['Electricity expense', 'Accruals', 'Prepayments', 'Rent expense'], note: 'Accrual — the expense exists but there is no invoice yet (a liability). Prepayment — paid in advance for next year (an asset).' },
      { title: 'Example: correcting the draft profit', html: 'Draft profit $50,000. At the year end it emerges that:<ol><li>depreciation of $6,000 was not charged;</li><li>an insurance prepayment of $900 was not recorded;</li><li>an electricity accrual of $700 was not recorded;</li><li>the receivables allowance must increase by $400;</li><li>closing inventory is understated by $2,000.</li></ol>Calculation: 50,000 − 6,000 + 900 − 700 − 400 + 2,000 = <b>$45,800</b>.<br>Net assets change by the same amount (−4,200), because the other side of each entry is in the balance sheet.' },
      { title: 'Effect of an adjustment', f: 'Change in profit = change in net assets (if the other side is in the balance sheet)', calc: 'Allowance +400: profit −400, receivables (net) −400. Prepayment +900: profit +900, current assets +900.' },
      { title: 'Net current assets', html: 'After the adjustments you are often asked for <b>net current assets</b> = current assets − current liabilities.<br>Current assets: inventory, receivables less the allowance, prepayments, cash. Current liabilities: payables, accruals, overdraft, tax payable, the part of a loan repayable within 12 months. A long-term loan is <b>not included</b>.' },
      { title: 'Common mistakes', items: ['Deducting a prepayment from profit — in fact it <b>reduces</b> the expense and increases profit.', 'Forgetting that closing inventory reduces cost of sales.', 'Charging the whole allowance as an expense instead of the <b>change</b> in it.', 'Treating an overdraft as an asset or including a long-term loan in current liabilities.', 'Getting contra accounts on the wrong side: accumulated depreciation and the allowance are credit balances.'] },
      { html: 'In the exam, list the adjustments in a column with “+/−” signs against profit. For each, ask: “Is the other side in the balance sheet?” If so, net assets change by the same amount.' },
    ],
    check: [
      { q: 'Draft profit $30,000. A prepayment of $1,000 was not recorded and depreciation of $3,000 was not charged. Corrected profit?', o: ['$28,000', '$32,000', '$26,000', '$34,000'], ex: '30,000 + 1,000 − 3,000 = 28,000.' },
      { q: 'Which entry records closing inventory?', o: ['Dr Inventory / Cr Cost of sales', 'Dr Cost of sales / Cr Inventory', 'Dr Purchases / Cr Inventory', 'Dr Inventory / Cr Revenue'], ex: 'The asset increases and cost of sales falls.' },
      { q: 'What is NOT included in net current assets?', o: ['A loan repayable in 5 years', 'Prepayments', 'Accruals', 'Overdraft'], ex: 'A long-term loan is non-current.' },
      { q: 'An accrual of $500 was not made. After the correction:', o: ['Profit −500, liabilities +500', 'Profit +500, assets +500', 'Profit −500, assets −500', 'Nothing changes'], ex: 'Dr Expense / Cr Accruals.' },
    ],
  },

  grp: {
    blocks: [
      { title: 'What a group is', html: 'If one company (the <b>parent, P</b>) controls another (the <b>subsidiary, S</b>), together they form a <b>group</b>. Legally they are separate entities, but economically they are one. So, in addition to its own financial statements, P prepares <b>consolidated</b> statements: it presents the group’s assets, liabilities, income and expenses as if it were a single company (the <b>single entity concept</b>).' },
      { title: 'Control under IFRS 10', html: 'An investor controls an entity when it has all of:<ol><li><b>power</b> — rights to direct its relevant activities (usually a majority of votes or the right to appoint a majority of the board);</li><li><b>exposure to variable returns</b> — dividends, increases in value;</li><li>a <b>link</b> between them — the ability to use its power to affect its returns.</li></ol>What matters is control, not the percentage. 45% with the right to appoint a majority of the board is control; 60% of non-voting shares is not.' },
      { title: 'Three levels of investment', html: '<ul><li><b>Subsidiary</b> — control (usually &gt;50% of votes). Consolidated line by line: 100% of S’s assets and liabilities + NCI in equity.</li><li><b>Associate</b> — significant influence (usually 20–50%): taking part in decisions without control, for example a seat on the board or exchanges of staff and technology. Accounted for as a single line using the <b>equity method</b>.</li><li><b>Trade investment</b> — neither control nor influence (usually &lt;20%). Accounted for as a financial asset (IFRS 9).</li></ul>' },
      { title: 'Example: classifying investments', html: 'P owns:<ul><li>70% of the voting shares in A → <b>subsidiary</b>;</li><li>25% of the shares in B and one of five board seats → <b>associate</b>;</li><li>12% of the shares in C, with no board representation → <b>trade investment</b>;</li><li>40% of the shares in D, but appoints a majority of the board by contract → <b>subsidiary</b> (it has power).</li></ul>' },
      { title: 'NCI share', f: 'NCI % = 100% − P’s share', calc: 'S has 100,000 shares and P owns 75,000 → P 75%, NCI 25%.' },
      { title: 'What consolidation does', html: 'P’s investment in S is <b>eliminated</b> in the consolidated balance sheet. In its place we show:<ul><li>100% of S’s assets and liabilities (at fair value at the acquisition date);</li><li><b>goodwill</b>;</li><li><b>NCI</b> in equity — the share of the other shareholders.</li></ul>S’s share capital does not appear in the consolidated balance sheet: group equity is P’s share capital, group reserves and NCI. Intra-group balances and sales are eliminated — a group cannot owe money to itself.' },
      { title: 'Example: an intra-group balance', html: 'Receivables: P $60,000 (of which $8,000 is owed by S), S $40,000. S’s payables include $8,000 owed to P.<br>Consolidated receivables = 60,000 + 40,000 − 8,000 = <b>$92,000</b>. Payables are also reduced by 8,000.<br>If S has sent cash that P has not yet received (<b>cash in transit</b>), first add it to group cash, then eliminate the matching amounts.' },
      { title: 'Common mistakes', items: ['Looking only at the percentage: control and influence are what matter.', 'Including only P’s share of S’s assets in the consolidated balance sheet — <b>100%</b> is included and the other owners’ share is shown through NCI.', 'Showing NCI in liabilities — NCI is part of <b>equity</b>.', 'Forgetting to eliminate intra-group balances.', 'Consolidating an associate line by line — it uses the equity method.'] },
      { html: 'When asked “how should it be accounted for?”, look for key words: “appoints a majority of the board” → control; “a seat on the board”, “exchange of staff”, 20–50% → significant influence; “non-voting shares”, “a major shareholder ignores P” → no control.' },
    ],
    check: [
      { q: 'P owns 30% of S and has 2 of 7 board seats. For the group, S is:', o: ['An associate', 'A subsidiary', 'A trade investment', 'A joint venture'], ex: 'Significant influence without control.' },
      { q: 'Where is NCI shown in the consolidated balance sheet?', o: ['In equity', 'In non-current liabilities', 'In current liabilities', 'Deducted from assets'], ex: 'It is an ownership interest, not a debt.' },
      { q: 'P’s receivables $50,000 (including $5,000 from S), S’s $30,000. Consolidated receivables?', o: ['$75,000', '$80,000', '$70,000', '$45,000'], ex: '50 + 30 − 5 = 75.' },
      { q: 'Which element is NOT part of the definition of control?', o: ['Owning exactly 100% of the shares', 'Power', 'Variable returns', 'The ability to affect returns'], ex: '100% is not required.' },
    ],
  },

  gw: {
    blocks: [
      { title: 'Where goodwill comes from', html: 'When P buys a company, it pays for more than its net assets. The price includes customers, reputation, the team and synergies — things that cannot be shown separately in the balance sheet. This excess is <b>goodwill</b>.<br>Goodwill is calculated <b>once — at the acquisition date</b>. After that it is not amortised but is tested for impairment every year.' },
      { title: 'The goodwill formula', f: 'Goodwill = Consideration + NCI at acquisition − Fair value of S’s net assets at acquisition', calc: 'Consideration 500,000 + NCI 120,000 − net assets 480,000 = <b>140,000</b>' },
      { title: 'S’s net assets at acquisition', html: 'S’s net assets = share capital + share premium + retained earnings <b>at the acquisition date</b> + fair value adjustments (for example, land worth more than in S’s books).<br>A fair value adjustment increases net assets and therefore <b>reduces</b> goodwill. S’s profit after acquisition does not affect goodwill.' },
      { title: 'Two ways to measure NCI', html: '<ul><li><b>Proportionate share</b> — NCI = NCI% × fair value of S’s net assets. Goodwill is only the “group share”.</li><li><b>Fair value</b> — NCI = number of NCI shares × S’s share price. Goodwill includes the NCI share too, so it is usually higher.</li></ul>' },
      { title: 'Example: a full goodwill calculation', html: 'P bought 80% of S (100,000 shares of $1) for $300,000 in cash. At the acquisition date S’s retained earnings were $150,000 and S’s land was worth $20,000 more than its carrying amount. NCI is at fair value; S’s share price was $3.40.<br>1) Net assets: 100,000 + 150,000 + 20,000 = 270,000.<br>2) NCI: 20,000 shares × 3.40 = 68,000.<br>3) Goodwill: 300,000 + 68,000 − 270,000 = <b>$98,000</b>.<br>Under the proportionate method NCI = 20% × 270,000 = 54,000 and goodwill = 84,000.' },
      { title: 'Paying with shares', html: 'If P pays with its own shares (a <b>share exchange</b>), consideration = number of shares issued × P’s <b>market</b> share price (not the nominal value).<br>Example: P bought 80,000 shares in S, issuing 1 of its shares for every 2 → 40,000 shares × $3 = $120,000.' },
      { title: 'Consolidated retained earnings', f: 'Group RE = P’s RE + P% × (S’s RE now − S’s RE at acquisition) − adjustments', calc: '400,000 + 80% × (150,000 − 90,000) = <b>448,000</b>' },
      { title: 'NCI at the year end', f: 'NCI = NCI at acquisition + NCI% × S’s post-acquisition profit − NCI% of impairment (FV method)', calc: '90,000 + 25% × 60,000 = <b>105,000</b>' },
      { title: 'Goodwill impairment', html: 'Impairment reduces goodwill in the balance sheet.<ul><li>NCI proportionate: the whole loss goes to group retained earnings.</li><li>NCI at fair value: the loss is split — P% to group RE and NCI% to NCI.</li></ul>If goodwill is negative (a <b>bargain purchase</b>), after rechecking the calculation it is recognised immediately as a gain in P&L.' },
      { title: 'Common mistakes', items: ['Using S’s retained earnings at the year end instead of at acquisition.', 'Valuing P’s shares at nominal value instead of market price.', 'Adding a fair value adjustment to goodwill: it <b>reduces</b> it.', 'Including S’s pre-acquisition profit in group RE.', 'Including legal fees in consideration — they are an expense in P&L.'] },
      { html: 'Prepare five workings in the same order: 1) group structure, 2) S’s net assets (at acquisition and now), 3) goodwill, 4) NCI, 5) group RE. The figures from working 2 are needed in all the others.' },
    ],
    check: [
      { q: 'Consideration $600,000, NCI $150,000, S’s net assets $640,000. Goodwill?', o: ['$110,000', '$40,000', '$750,000', '$90,000'], ex: '600 + 150 − 640 = 110.' },
      { q: 'An upward fair value adjustment on S’s land:', o: ['Reduces goodwill', 'Increases goodwill', 'Has no effect', 'Increases group RE'], ex: 'Net assets increase.' },
      { q: 'P issued 50,000 of its shares (nominal $1, market $4) for shares in S. Consideration?', o: ['$200,000', '$50,000', '$250,000', '$150,000'], ex: 'At market price: 50,000 × 4.' },
      { q: 'P’s RE $300,000; S’s now $120,000, at acquisition $70,000; P owns 60%. Group RE?', o: ['$330,000', '$372,000', '$342,000', '$300,000'], ex: '300 + 60% × 50 = 330.' },
    ],
  },

  sole: {
    blocks: [
      { title: 'Sole trader and company', html: 'A <b>sole trader</b> runs a business alone. Legally the owner and the business are the same person, so liability is <b>unlimited</b>: the owner is liable for business debts with personal assets. In the accounts, however, the business is still kept separate (business entity concept).<br>A <b>limited company</b> is a separate legal entity. Shareholders are liable only up to their investment (limited liability). A company must publish financial statements by law.' },
      { title: 'A sole trader’s capital', html: 'All of a sole trader’s equity is one <b>capital account</b>. It includes opening capital, new contributions (capital introduced) and profit for the year; a loss and <b>drawings</b> are deducted — everything the owner takes out (cash, goods, personal expenses paid by the business).' },
      { title: 'Closing capital', f: 'Closing capital = Opening capital + Capital introduced + Profit − Drawings', calc: '30,000 + 5,000 + 18,000 − 12,000 = <b>41,000</b>' },
      { title: 'The owner took goods', rows: ['Drawings', 'Purchases'], note: 'The goods did not go to a customer, so purchases are reduced at cost rather than revenue being recognised.' },
      { title: 'The business paid the owner’s personal tax', rows: ['Drawings', 'Bank'], note: 'The owner’s income tax is not a business expense.' },
      { title: 'A company’s equity', html: 'A company’s equity consists of:<ul><li><b>share capital</b> — the nominal value of shares issued;</li><li><b>share premium</b> — the excess of the issue price over nominal value;</li><li><b>revaluation surplus</b> — the gain on revaluation;</li><li><b>retained earnings</b> — accumulated undistributed profit.</li></ul>Owners receive <b>dividends</b> (through the SOCIE, not an expense). A company’s income tax is an expense in P&L. Loans are liabilities, not equity.' },
      { title: 'Example: a company’s total equity', html: 'Share capital: 200,000 shares of $0.50 = $100,000. Share premium $40,000, revaluation surplus $25,000, retained earnings $85,000. Loan $60,000.<br>Total equity = 100,000 + 40,000 + 25,000 + 85,000 = <b>$250,000</b>. The loan is not included.' },
      { title: 'Common mistakes', items: ['Treating a sole trader’s “salary” to themselves as an expense — it is drawings.', 'Recording goods taken by the owner through revenue at selling price.', 'Treating a sole trader’s tax as a business expense.', 'Including a loan in a company’s equity.', 'Confusing dividends (company) with drawings (sole trader).'] },
      { html: 'A sole trader question almost always comes down to one line: opening + introduced + profit − drawings. Check whether drawings are hidden in the expenses (personal car, tax, holiday).' },
    ],
    check: [
      { q: 'Opening capital $20,000, profit $15,000, drawings $9,000, capital introduced $3,000. Closing capital?', o: ['$29,000', '$26,000', '$35,000', '$23,000'], ex: '20 + 3 + 15 − 9 = 29.' },
      { q: 'A sole trader paid for a family holiday from the business. Entry:', o: ['Dr Drawings / Cr Bank', 'Dr Travel expense / Cr Bank', 'Dr Capital / Cr Drawings', 'No entry'], ex: 'A personal expense is drawings.' },
      { q: 'What is NOT part of a company’s equity?', o: ['Bank loan', 'Share premium', 'Retained earnings', 'Revaluation surplus'], ex: 'A loan is a liability.' },
    ],
  },

  reval: {
    blocks: [
      { title: 'Cost model and revaluation model', html: 'Under IAS 16 a company chooses a model for each <b>class</b> of property, plant and equipment:<ul><li><b>Cost model</b> — cost less accumulated depreciation and impairment;</li><li><b>Revaluation model</b> — fair value at the revaluation date less subsequent depreciation.</li></ul>Under the revaluation model the <b>whole class</b> is revalued (for example, all buildings), regularly enough that the carrying amount does not differ much from fair value.' },
      { title: 'An upward revaluation', html: 'Steps:<ol><li>eliminate accumulated depreciation (reset it to nil);</li><li>bring cost up to the new value;</li><li>record the difference between fair value and carrying amount in the <b>revaluation surplus</b> through OCI.</li></ol>Profit for the year (P&L) does not increase: the gain is unrealised.' },
      { title: 'Building: cost 400,000 (life 40 years), 8 years gone, accumulated depreciation 80,000, fair value 480,000', rows: ['Accumulated depreciation', 'Building (cost)', 'Revaluation surplus (OCI)'], note: 'The carrying amount was 320,000; it is now 480,000; the gain is 160,000.' },
      { title: 'Depreciation after revaluation and excess depreciation', html: 'After a revaluation, depreciation is based on the new value over the remaining life, so it usually increases. The difference between new and old depreciation (<b>excess depreciation</b>) may be transferred each year from the revaluation surplus to retained earnings. This is a transfer within equity — it does not affect P&L.' },
      { title: 'Excess depreciation transfer', f: 'New depreciation − depreciation on original cost', calc: '480,000 / 32 remaining years = 15,000; on cost it was 400,000 / 40 = 10,000; transfer = <b>5,000</b> a year' },
      { title: 'A downward revaluation', html: 'First reduce the revaluation surplus <b>on the same asset</b> (through OCI). If the surplus is not enough, the rest is an expense in P&L.<br>Example: CA 500,000, surplus on the building 80,000, new value 380,000. The fall of 120,000: 80,000 from the surplus, <b>40,000 to P&L</b>.' },
      { title: 'Disposal and the disposal account', html: 'On sale, the asset is removed through a <b>disposal</b> account: cost on the debit side; accumulated depreciation and the sale proceeds on the credit side. The balance is the profit or loss on disposal. Any remaining revaluation surplus is transferred directly to retained earnings, not through P&L.' },
      { title: 'Disposal: cost 50,000, depreciation 32,000, sold for 15,000', name: 'Disposal account', dr: ['Cost of the asset'], cr: ['Accumulated depreciation', 'Proceeds (Bank)', 'Loss on disposal (P&L)'] },
      { title: 'Example: part exchange', html: 'A new car costs $30,000. The dealer gives a trade-in of $5,000 for the old one (cost $20,000, depreciation $14,000); we pay the rest.<br>The cost of the new car is the full price of <b>$30,000</b>. The trade-in is the proceeds of the old car: 5,000 − (20,000 − 14,000) = <b>a loss of $1,000</b>.' },
      { title: 'Common mistakes', items: ['Recording a revaluation gain in P&L.', 'Revaluing one convenient asset instead of the whole class.', 'Including the remaining surplus in the profit on disposal.', 'Reducing the cost of a new asset by the trade-in allowance.', 'Not eliminating accumulated depreciation on revaluation.'] },
      { html: 'For a revaluation, always find the carrying amount at the revaluation date first. Surplus = fair value − CA. For a disposal: result = proceeds − CA.' },
    ],
    check: [
      { q: 'A building’s CA is $250,000 and its fair value $320,000. Revaluation surplus?', o: ['$70,000', '$320,000', '$250,000', '$0'], ex: '320 − 250.' },
      { q: 'Cost $40,000, depreciation $25,000, sold for $12,000. Result?', o: ['Loss $3,000', 'Profit $12,000', 'Profit $3,000', 'Loss $15,000'], ex: '12,000 − 15,000.' },
      { q: 'A downward revaluation of $50,000; surplus on the asset $30,000. Expense in P&L?', o: ['$20,000', '$50,000', '$30,000', '$0'], ex: 'The surplus first, the rest to P&L.' },
      { q: 'Excess depreciation is transferred:', o: ['From revaluation surplus to retained earnings', 'To P&L as income', 'To share premium', 'To OCI'], ex: 'A transfer within equity.' },
    ],
  },

  rev: {
    blocks: [
      { title: 'When revenue is recognised', html: 'Under IFRS 15 revenue is recognised when the company <b>transfers control</b> of the promised goods or services to the customer, at the amount it expects to receive. Receiving cash or issuing an invoice does not, by itself, decide anything.' },
      { title: 'The five steps of IFRS 15', html: '<ol><li><b>Contract</b> — there is a contract with commercial substance, and rights and payment terms are clear.</li><li><b>Performance obligations</b> — distinct promises: goods, installation, servicing.</li><li><b>Transaction price</b> — what we expect to receive (allowing for expected discounts, returns and any financing element).</li><li><b>Allocate</b> — split the price between the obligations in proportion to standalone selling prices.</li><li><b>Recognise</b> — revenue as each obligation is satisfied: <b>at a point in time</b> or <b>over time</b>.</li></ol>' },
      { title: 'Example: allocating a bundle price', html: 'A machine + 2 years’ servicing are sold for $9,000. Separately the machine sells for $8,000 and the servicing for $2,000 (total $10,000).<br>Machine: 9,000 × 8/10 = <b>$7,200</b> — on delivery.<br>Servicing: 9,000 × 2/10 = <b>$1,800</b> — $75 a month over 24 months.' },
      { title: 'Point in time and over time', html: '<b>Point in time</b> — usually goods: revenue when control passes (the customer has accepted the goods, has legal title and bears the risks).<br><b>Over time</b> — usually services over a period and construction contracts: revenue as the work is performed (for example, 30% complete → 30% of the price).' },
      { title: 'A prepayment of $12,000 received for 2 years’ servicing (1 July)', rows: ['Bank', 'Contract liability'], note: 'At 31 December 6/24 is recognised: Dr Contract liability 3,000 / Cr Revenue 3,000. The remaining 9,000 is a liability.' },
      { title: 'Contract liability and contract asset', html: '<b>Contract liability</b> — cash has been received but the goods or services have not yet been transferred (a liability).<br><b>Contract asset</b> — the work has been done but the right to payment still depends on something other than time. When the right becomes unconditional, it is a receivable.' },
      { title: 'Example: variable consideration', html: 'Goods of $10,000 are sold with a right of return; expected returns are 5%. Revenue = <b>$9,500</b>.<br>A sale of $20,000 with a 5% early payment discount that the customer is expected to take: revenue = <b>$19,000</b>.' },
      { title: 'Common mistakes', items: ['Recognising a whole annual subscription when the cash is received.', 'Splitting a bundle price equally rather than by standalone selling prices.', 'Treating issuing an invoice as a separate performance obligation.', 'Ignoring expected returns and discounts.', 'Confusing a contract liability (received in advance) with accrued income.'] },
      { html: 'In a bundle question, first find each element’s share of the total standalone prices, then multiply by the contract price, and only then decide how much of it to recognise by the reporting date.' },
    ],
    check: [
      { q: 'An annual subscription of $1,200 was paid on 1 September; the year ends on 31 December. Revenue for this year?', o: ['$400', '$1,200', '$800', '$100'], ex: '4/12 × 1,200.' },
      { q: 'A $5,400 bundle: goods (separately $5,000) + servicing (separately $1,000). Revenue for the goods?', o: ['$4,500', '$5,000', '$4,400', '$5,400'], ex: '5,400 × 5/6.' },
      { q: 'Cash received, the service not yet provided. This is:', o: ['A contract liability', 'A contract asset', 'Revenue', 'A receivable'], ex: 'An obligation to the customer.' },
      { q: 'What is the third step of IFRS 15?', o: ['Determine the transaction price', 'Allocate the price', 'Recognise revenue', 'Identify the contract'], ex: 'Contract → obligations → price → allocate → recognise.' },
    ],
  },

  cash: {
    blocks: [
      { title: 'The cash book', html: 'The <b>cash book</b> records all receipts and payments through the bank (and sometimes cash in hand). The left side (debit) shows receipts and the right side (credit) payments. The cash book is often both a <b>book of prime entry</b> and the bank account in the general ledger.<br>A credit balance means an <b>overdraft</b> — the company owes the bank.' },
      { title: 'What goes in the cash book', html: 'Only cash transactions: receipts from customers, payments to suppliers, bank charges, interest, standing orders and direct debits. A sale or purchase on credit does <b>not</b> go in the cash book — it goes to the day books.<br>Discounts are sometimes kept in a separate memorandum column: they are not cash, and their total is posted to the ledger separately.' },
      { title: 'Petty cash and the imprest system', html: 'Small expenses (taxis, stationery, postage) are paid from <b>petty cash</b>. Under the <b>imprest system</b> the cashier always holds a fixed amount (the imprest). Each payment is supported by a <b>petty cash voucher</b>.<br>At the end of the period petty cash is topped up by exactly the amount spent, so it equals the imprest again. At any time: cash + vouchers = imprest.' },
      { title: 'Petty cash top-up', f: 'Top-up = Imprest − Cash in hand', calc: 'Imprest 400, cash 95 → top-up <b>305</b>' },
      { title: 'Example: a shortfall', html: 'Imprest $400. The tin holds $95 in cash and vouchers for $290. The total of 385 is <b>$15</b> short: this must be investigated.<br>Top-up: 400 − 95 = <b>$305</b>. If the imprest is raised to $500, a further $100 is added.' },
      { title: 'Petty cash expenses for the month', rows: ['Stationery', 'Postage', 'Travel', 'Petty cash'], note: 'Expenses are posted by type. Top-up: Dr Petty cash / Cr Bank 125.' },
      { title: 'The owner took $30 from petty cash for a personal taxi', rows: ['Drawings', 'Petty cash'], note: 'Personal expenses are drawings, not travel expense.' },
      { title: 'Common mistakes', items: ['Topping up by the whole imprest rather than the amount spent.', 'Recording credit sales in the cash book.', 'Treating a credit balance in the cash book as cash — it is an overdraft.', 'Treating the owner’s personal expenses from petty cash as business expenses.', 'Confusing a petty cash voucher with a remittance advice.'] },
      { html: 'In imprest questions check that cash + vouchers = imprest. If not, there is a shortfall or an error, but the top-up is still imprest − cash.' },
    ],
    check: [
      { q: 'Imprest $300, cash in the tin $70. Top-up?', o: ['$230', '$300', '$70', '$370'], ex: '300 − 70.' },
      { q: 'Imprest $200, cash $40, vouchers $150. Shortfall?', o: ['$10', '$0', '$40', '$50'], ex: '40 + 150 = 190.' },
      { q: 'A credit balance in the cash book means:', o: ['An overdraft', 'Cash at bank', 'An error', 'Income'], ex: 'We owe the bank.' },
    ],
  },

  tb: {
    blocks: [
      { title: 'What a trial balance is', html: 'A <b>trial balance (TB)</b> is a list of the balances on all general ledger accounts at a given date, in two columns: debit and credit balances. If the double entry has been done correctly, the column totals are <b>equal</b>. The TB is the starting point for preparing financial statements.' },
      { title: 'Which balances go where', html: '<b>Debit:</b> assets (PPE, inventory, receivables, cash, prepayments), expenses (purchases, wages, carriage inwards and outwards, sales returns), drawings.<br><b>Credit:</b> liabilities (payables, loans, overdraft, accruals), income (revenue, discounts received, purchase returns), capital, contra-assets (accumulated depreciation, allowance for receivables).' },
      { title: 'Example: preparing a TB', html: 'Balances: capital 20,000 Cr; PPE 18,000 Dr; inventory 4,000 Dr; receivables 6,000 Dr; bank 2,000 Dr; payables 5,000 Cr; revenue 40,000 Cr; purchases 25,000 Dr; wages 9,000 Dr; drawings 3,000 Dr; loan 2,000 Cr.<br>Debits: 18 + 4 + 6 + 2 + 25 + 9 + 3 = <b>67,000</b>. Credits: 20 + 5 + 40 + 2 = <b>67,000</b>. The TB agrees.' },
      { title: 'Errors the TB will not find', html: 'Equal totals do not mean there are no errors. The TB <b>agrees</b> despite errors of:<ul><li><b>omission</b> — a transaction not recorded at all;</li><li><b>commission</b> — the right type of account but the wrong account (for example, another customer);</li><li><b>principle</b> — the wrong type of account (a machine purchase recorded as repairs);</li><li><b>original entry</b> — the wrong amount on both sides;</li><li><b>reversal</b> — debit and credit swapped;</li><li><b>compensating</b> — two errors cancel out.</li></ul>' },
      { title: 'Errors that break the balance', html: 'The TB totals do not agree if:<ul><li>only one side of an entry was recorded;</li><li>the debit and credit amounts differ (for example, a transposition on one side);</li><li>a balance was not transferred to the TB or was put on the wrong side;</li><li>an account was added up wrongly (overcast/undercast).</li></ul>The difference is put temporarily on a <b>suspense account</b>.' },
      { title: 'A balance on the wrong side', f: 'TB difference = 2 × the balance', calc: 'Drawings of 6,000 entered as a credit → credits exceed debits by <b>12,000</b>' },
      { title: 'The sign of a transposition', f: 'A difference caused by swapping digits is a multiple of 9', calc: '2,370 recorded as 2,730: difference 360 = 40 × 9' },
      { title: 'Suspense: TB debits exceed credits by 900; the cause is revenue of 900 not posted to Revenue', name: 'Suspense account', dr: ['Correction: Dr Suspense / Cr Revenue'], cr: ['TB difference (put on the smaller side)'] },
      { title: 'Common mistakes', items: ['Thinking that an agreeing TB means there are no errors.', 'Putting accumulated depreciation and the allowance on the debit side.', 'Confusing purchase returns (credit) with sales returns (debit).', 'Thinking that a balance on the wrong side gives a difference equal to the balance rather than double it.', 'Leaving a suspense balance in the financial statements.'] },
      { html: 'If the TB difference is a multiple of 9, check for transpositions. If the difference is twice some balance, look for that balance on the wrong side.' },
    ],
    check: [
      { q: 'Which balance is a credit?', o: ['Allowance for receivables', 'Drawings', 'Carriage inwards', 'Prepayments'], ex: 'A contra-asset.' },
      { q: 'Which error does NOT break the TB?', o: ['Error of principle', 'Only one side recorded', 'A balance omitted from the TB', 'A transposition on the debit side only'], ex: 'Both sides are equal.' },
      { q: 'A discount received balance of $3,000 was entered as a debit. TB difference:', o: ['Dr exceeds Cr by $6,000', 'Cr exceeds Dr by $6,000', 'Dr exceeds Cr by $3,000', 'No difference'], ex: 'Debits +3,000, credits −3,000.' },
      { q: 'Dr $120,500, Cr $119,700. Suspense balance:', o: ['$800 Cr', '$800 Dr', '$400 Cr', '$0'], ex: 'On the smaller side.' },
    ],
  },
};
