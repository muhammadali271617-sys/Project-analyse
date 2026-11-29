// English theory, batch 3: ppe, int, acc, rec.
export default {
  ppe: {
    hint: 'SL = (Cost − RV)/life; RB = CA × %. Profit on disposal = proceeds − carrying amount. Revaluation: surplus = FV − CA.',
    theory: `
<h3>Recognition and initial measurement</h3>
<p><b>Property, plant and equipment (PPE)</b> are tangible assets held for production, rental or administration and used for more than one period. They are recognised at <b>cost</b>:</p>
<ul><li>Purchase price + import duties + irrecoverable taxes − trade discounts;</li>
<li><b>Directly attributable costs</b>: site preparation, delivery and handling, installation and assembly, <b>testing</b>, professional fees (architects, engineers);</li>
<li>Estimated cost of dismantling and restoring the site (if there is an obligation).</li></ul>
<p><b>Not capitalised</b>: staff training, general administrative costs, opening costs, repairs and maintenance, insurance during use.</p>
<p><b>Capital expenditure</b> (adds to the asset) vs <b>revenue expenditure</b> (expense of the period). An improvement that increases capacity or life is capital; a repair that restores the original condition is revenue.</p>
<h3>Depreciation</h3>
<ul><li><b>Straight line</b>: (Cost − Residual value) / Useful life.</li>
<li><b>Reducing balance</b>: Carrying amount × %.</li>
<li><b>Units of production</b>: (Cost − RV) × units produced in the year / total expected units.</li></ul>
<p>It starts when the asset is <b>available for use</b>. Read the policy carefully: <i>pro rata (monthly)</i> or <i>full year in the year of acquisition, none in the year of disposal</i>.</p>
<p>Entry: <b>Dr Depreciation expense / Cr Accumulated depreciation</b>. Carrying amount = Cost − Accumulated depreciation.</p>
<p>A change in useful life or method is a <b>change in accounting estimate</b>: applied prospectively; new depreciation = current carrying amount (− RV) / remaining life.</p>
<h3>Revaluation model</h3>
<p>If used, it applies to the whole class of assets, regularly. An increase: <b>Dr Cost (asset) / Dr Accumulated depreciation (cleared) / Cr Revaluation surplus</b> (through OCI). Depreciation is then based on the revalued amount over the remaining life. The “excess depreciation” can be transferred each year from revaluation surplus to retained earnings (through SOCIE). A decrease first reduces any surplus on the same asset; the rest goes to P&L.</p>
<h3>Disposal</h3>
<p><b>Profit/(loss) = Proceeds − Carrying amount at the disposal date</b>. Using a disposal account: Dr Disposal / Cr Cost; Dr Acc. dep / Cr Disposal; Dr Bank (or Cost of the new asset in a part exchange) / Cr Disposal.</p>
<p><b>Part exchange</b>: the allowance for the old asset = disposal proceeds; the new asset’s cost is its full price.</p>
<div class="plant"><b>Factory example.</b> A press for stamping fridge casings: price $180,000, delivery $6,000, installation $9,000, commissioning $5,000, operator training $3,000. Cost = <b>$200,000</b> (training is an expense). Life 8 years, RV $20,000, in use from 1 April, year end 31 December, pro rata: (200,000 − 20,000)/8 × 9/12 = <b>$16,875</b>.</div>
<div class="trap"><b>Exam trap:</b> (1) Deduct residual value in straight line but NOT in reducing balance. (2) Read the policy for the years of purchase and disposal. (3) After a revaluation, depreciation is based on the NEW value over the REMAINING life.</div>
<div class="hack"><b>Memory hack:</b> for a disposal write “Cost − Acc dep = CA; Proceeds − CA = P/L”. Two lines and you have the answer.</div>
`,
  },
  int: {
    hint: 'Research — expense. Development — capitalise if PIRATE. Amortisation — from the start of commercial production.',
    theory: `
<h3>What an intangible asset is</h3>
<p><b>Intangible asset</b> — an identifiable non-monetary asset without physical substance. <b>Identifiable</b> = separable (can be sold or licensed) or arising from contractual/legal rights.</p>
<p>Examples: patents, licences, purchased trademarks, software, capitalised development costs.</p>
<h3>Research vs development</h3>
<p><b>Research</b> (searching for new knowledge) — <b>always an expense</b>.</p>
<p><b>Development</b> (applying knowledge to create a specific product) — <b>must be capitalised</b> when ALL the <b>PIRATE</b> criteria are met:</p>
<ul><li><b>P</b>robable future economic benefits</li><li><b>I</b>ntention to complete and use or sell</li><li><b>R</b>esources adequate to complete</li><li><b>A</b>bility to use or sell</li><li><b>T</b>echnical feasibility</li><li><b>E</b>xpenditure can be measured reliably</li></ul>
<p>Costs before the date all criteria are met are an expense and are <b>not reinstated</b> later.</p>
<h3>Amortisation</h3>
<p>Capitalised development is amortised <b>from the start of commercial production/use</b> (available for use) over the period of benefit. Intangibles with an <b>indefinite life</b> are not amortised but are tested for impairment every year.</p>
<h3>What cannot be recognised</h3>
<p>Internally generated <b>goodwill, brands, mastheads, publishing titles, customer lists</b>, training, advertising and start-up costs. Purchased goodwill arises only when a business is acquired.</p>
<p>After recognition: cost model; revaluation only if there is an <b>active market</b> (rare).</p>
<div class="plant"><b>Factory example.</b> “TechnoDom” is developing an inverter compressor. January–April: research into materials $80,000 → expense. From 1 May technical feasibility is proven, funding and a market exist → May–December costs of $240,000 are capitalised. Production starts on 1 January next year, sales life 5 years → amortisation of $48,000 a year from January.</div>
<div class="trap"><b>Exam trap:</b> development that meets the criteria <b>must</b> be capitalised (not “may”). Amortisation starts not when the costs are incurred but when sales/use begin.</div>
<div class="hack"><b>Memory hack:</b> “A PIRATE looks for future treasure”: if even one letter is missing — expense.</div>
`,
  },
  acc: {
    hint: 'Expense = paid − opening accrual + closing accrual + opening prepayment − closing prepayment. Accrual — liability, prepayment — asset.',
    theory: `
<h3>The accruals (matching) principle</h3>
<p>Income and expenses belong to the period they relate to, not the period of payment.</p>
<table class="tbl"><tr><th>Situation</th><th>Name</th><th>In the balance sheet</th><th>Year-end entry</th></tr>
<tr><td>Expense incurred, not paid</td><td><b>Accrued expense</b> (accrual)</td><td>Current liability</td><td>Dr Expense / Cr Accruals</td></tr>
<tr><td>Expense paid in advance</td><td><b>Prepayment</b></td><td>Current asset</td><td>Dr Prepayments / Cr Expense</td></tr>
<tr><td>Income earned, not received</td><td><b>Accrued income</b></td><td>Current asset</td><td>Dr Accrued income / Cr Income</td></tr>
<tr><td>Income received in advance</td><td><b>Deferred income</b> (income in advance)</td><td>Current liability</td><td>Dr Income / Cr Deferred income</td></tr></table>
<h3>Formula for the year’s expense</h3>
<p><b>Expense = Paid − Opening accrual + Closing accrual + Opening prepayment − Closing prepayment</b>.</p>
<p>Using a T-account: debit side — opening prepayment (b/d), payments, closing accrual (c/d); credit side — opening accrual (b/d), closing prepayment (c/d), and the <b>balancing figure = the P&L expense</b>.</p>
<div class="plant"><b>Factory example.</b> The shop’s electricity is paid quarterly at the end of the following month. The last bill paid covered the period to 30 September. October–December usage is estimated at $36,000 → at 31 December an <b>accrual of $36,000</b>: Dr Electricity expense / Cr Accruals.<br>Warehouse rent of $24,000 a year was paid on 1 October for 12 months in advance → at 31 December the <b>prepayment</b> = 24,000 × 9/12 = $18,000; the year’s expense = $6,000.</div>
<div class="trap"><b>Exam trap:</b> an accrual is a <b>liability</b> (increases the expense), a prepayment is an <b>asset</b> (reduces the expense). Opening balances work the other way round: an opening accrual reduces the year’s expense, an opening prepayment increases it.</div>
<div class="hack"><b>Memory hack:</b> draw a monthly timeline: what was paid and which months it relates to. 90% of questions are solved with a 12-box ruler.</div>
`,
  },
  rec: {
    hint: 'Write off first, then the allowance on what is left. In P&L: write-offs + change in allowance − debts recovered.',
    theory: `
<h3>Irrecoverable (bad) debts</h3>
<p>If a debt will definitely not be collected (the customer is bankrupt), it is written off: <b>Dr Irrecoverable debts expense / Cr Receivables</b>.</p>
<p>If a debt written off earlier is unexpectedly paid (<b>debt recovered</b>): <b>Dr Bank / Cr Irrecoverable debts expense</b> (reducing the expense). Receivables are not touched if the debt was already written off (or reinstate it and clear it at once — same result).</p>
<h3>Allowance for receivables</h3>
<p>An estimate of the part of receivables that may not be collected (IFRS 9 — expected credit losses; in FA usually a % of receivables plus specific amounts).</p>
<ul><li><b>First</b> write off irrecoverable debts, <b>then</b> calculate the allowance on the remaining receivables.</li>
<li>Only the <b>change</b> in the allowance goes to P&L: increase — Dr Irrecoverable debts expense / Cr Allowance; decrease — Dr Allowance / Cr Irrecoverable debts expense.</li>
<li>In the balance sheet: <b>Receivables − Allowance</b> = net receivables.</li></ul>
<div class="plant"><b>Factory example.</b> Dealer receivables $820,000. The dealer “Maishiy Texnika” is bankrupt, debt $20,000 — write it off. Allowance: specific for a disputed dealer $15,000 + 2% of the rest. Remaining: 800,000; general part: 2% × (800,000 − 15,000) = 15,700; total allowance 30,700. It was 25,000 → increase 5,700.<br>P&L expense: 20,000 + 5,700 = <b>$25,700</b>; balance sheet net receivables = 800,000 − 30,700 = <b>$769,300</b>.</div>
<div class="trap"><b>Exam trap:</b> (1) P&L takes the change, not the whole allowance; (2) the general % is applied to receivables <b>after</b> write-offs and <b>excluding</b> debts already covered by a specific allowance; (3) the allowance does not reduce the receivables control account — it is a separate account.</div>
<div class="hack"><b>Memory hack:</b> the order “Write off → Calculate allowance → Compare with last year → Change to P&L”.</div>
<h3>Ageing</h3>
<p>The allowance is often based on the “age” of debts: recent debts — a small %, old debts — a large %. For example: up to 30 days 1%, 31–60 days 3%, over 90 days 25%. Allowance = total of all bands.</p>
<h3>Specific allowance vs write-off</h3>
<p>If the customer will <b>definitely</b> not pay (bankrupt) — <b>write off</b>: Dr Irrecoverable debts expense / Cr Receivables. If we are only <b>doubtful</b> — keep the debt but create a <b>specific allowance</b>: Dr Irrecoverable debts expense / Cr Allowance.</p>
<h3>Debt written off and recovered in the same year</h3>
<p>First reinstate the debt: Dr Receivables / Cr Irrecoverable debts expense, then the normal payment: Dr Bank / Cr Receivables. If the debt was written off in a <b>previous</b> year — simply Dr Bank / Cr Irrecoverable debts expense.</p>
<p>And remember: P&L takes only the <b>change</b> in the allowance; the balance sheet shows the whole allowance (deducted from receivables).</p>
`,
  },
};
