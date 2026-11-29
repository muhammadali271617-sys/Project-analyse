// English theory, batch 7: ratio, rev, reval, etb.
export default {
  ratio: {
    hint: 'ROCE = PBIT / (equity + NCL). Quick = (CA − inventory)/CL. Days = balance / (revenue or COS) × 365.',
    theory: `
<h3>Profitability</h3>
<p><b>Gross profit margin</b> = GP / Revenue × 100%. <b>Operating profit margin</b> = PBIT / Revenue × 100%.<br><b>ROCE</b> = PBIT / Capital employed × 100%, where <b>capital employed = Equity + Non-current liabilities</b> (or total assets − current liabilities).<br><b>Asset turnover</b> = Revenue / Capital employed (times). ROCE = margin × asset turnover.</p>
<h3>Liquidity</h3>
<p><b>Current ratio</b> = Current assets / Current liabilities. <b>Quick ratio (acid test)</b> = (Current assets − Inventory) / Current liabilities.</p>
<h3>Efficiency (working capital)</h3>
<p><b>Inventory days</b> = Inventory / COS × 365. <b>Receivables days</b> = Trade receivables / Revenue (credit sales) × 365. <b>Payables days</b> = Trade payables / COS (or purchases) × 365. <b>Inventory turnover</b> = COS / Inventory.</p>
<h3>Gearing</h3>
<p><b>Gearing</b> = Debt / (Debt + Equity) × 100% (or Debt / Equity). <b>Interest cover</b> = PBIT / Interest (finance costs).</p>
<h3>Interpretation</h3>
<ul><li>A higher GP margin: higher prices, cheaper materials, a change in product mix.</li><li>Higher inventory days: stockpiling, slow-moving items, preparing for the season.</li><li>Higher receivables days: weak credit control, new large customers on extended terms.</li><li>Higher payables days: liquidity problems or better terms from suppliers.</li><li>High gearing: higher financial risk; interest must be paid.</li></ul>
<div class="plant"><b>Factory example.</b> TechnoDom: revenue $12m, GP $3m, PBIT $1.2m, equity $6m, loans $2m. GP margin = 25%; ROCE = 1.2 / 8 = 15%; asset turnover = 12 / 8 = 1.5; operating margin = 10% (check: 10% × 1.5 = 15% ✓).</div>
<div class="trap"><b>Exam trap:</b> PBIT = profit <b>before</b> interest and tax. Capital employed includes long-term loans. The quick ratio excludes inventory specifically.</div>
<div class="hack"><b>Memory hack:</b> paying payables in cash when the current ratio is &gt; 1 <b>increases</b> it (and decreases it when the ratio is &lt; 1). Test it with numbers: 200/100 → 150/50.</div>
<h3>Formula cheat sheet (as the FA exam uses them)</h3>
<p><b>ROCE</b> = PBIT ÷ (equity + non-current liabilities) × 100. <b>Gross margin</b> = GP ÷ revenue. <b>Operating margin</b> = PBIT ÷ revenue. <b>Asset turnover</b> = revenue ÷ capital employed.</p>
<p><b>Current ratio</b> = CA ÷ CL. <b>Quick ratio</b> = (CA − inventory) ÷ CL.</p>
<p><b>Receivables days</b> = receivables ÷ revenue × 365. <b>Inventory days</b> = inventory ÷ COS × 365. <b>Payables days</b> = payables ÷ COS (or purchases) × 365.</p>
<p><b>Gearing</b> = debt ÷ (debt + equity) or debt ÷ equity — check which one the question gives. <b>Interest cover</b> = PBIT ÷ finance costs.</p>
<p>Tip: a ratio on its own means nothing. Compare it with last year or with a competitor and ask “why”.</p>
`,
  },
  rev: {
    hint: '5 steps: contract → obligations → price → allocate → recognise. An advance payment is a contract liability.',
    theory: `
<h3>IFRS 15 in five steps</h3>
<p>Imagine you sell an air conditioner with installation and a year of servicing. How do you know how much revenue to recognise, and when?</p>
<ol><li><b>Identify the contract</b> — there is an agreement with the customer.</li><li><b>Identify performance obligations</b> — what exactly was promised: the goods, installation, servicing.</li><li><b>Determine the transaction price</b> — how much we will receive (less expected discounts).</li><li><b>Allocate the price</b> — split the price between the promises in proportion to their standalone selling prices.</li><li><b>Recognise revenue</b> — when (or as) each promise is fulfilled.</li></ol>
<h3>Point in time or over time</h3>
<p>Goods are usually <b>point in time</b>: revenue when control passes to the customer (on delivery). A year of services is <b>over time</b>: revenue in parts as the work is performed.</p>
<h3>Cash in advance</h3>
<p>We received an advance payment but have not yet delivered the goods → this is not revenue but a <b>contract liability</b> (we owe the goods): Dr Bank / Cr Contract liability. Once the goods are delivered → Dr Contract liability / Cr Revenue.</p>
<div class="trap"><b>Trap:</b> receiving cash ≠ revenue. Revenue is recognised when the promise is fulfilled.</div>
`,
  },
  reval: {
    hint: 'Surplus = FV − CA (in OCI). Disposal: proceeds − CA. Part exchange allowance = proceeds.',
    theory: `
<h3>Revaluation model (IAS 16)</h3>
<p>A company may carry buildings at <b>fair value</b>. It must then revalue the whole class of assets (for example, all buildings) regularly.</p>
<p>An increase in value: <b>Dr Asset (up to the new value), Dr Accumulated depreciation (cleared to zero), Cr Revaluation surplus</b>. Surplus = new value − carrying amount. It goes to <b>OCI</b>, not to profit.</p>
<p>After a revaluation, depreciation = new value ÷ remaining life. The difference between the new and old depreciation may be transferred each year from revaluation surplus to retained earnings (<b>excess depreciation transfer</b>).</p>
<p>A fall in value first reduces any surplus previously created for that asset; the rest is an expense in P&L.</p>
<h3>Disposal</h3>
<p>Profit/loss on disposal = <b>proceeds − carrying amount</b>. If an old vehicle is traded in against a new one (part exchange), the trade-in allowance is the proceeds. Any revaluation surplus left on the asset sold is transferred to retained earnings (it does not go through P&L).</p>
`,
  },
  etb: {
    hint: 'Every adjustment is a double entry. Profit and net assets change by the same amount.',
    theory: `
<h3>From trial balance to financial statements</h3>
<p>The trial balance (TB) is the “raw material”. Before preparing the statements we make <b>year-end adjustments</b>, each of them a double entry:</p>
<ul><li><b>Closing inventory</b>: Dr Inventory (SOFP) / Cr Cost of sales. The TB usually shows only opening inventory.</li><li><b>Depreciation</b>: Dr Depreciation expense / Cr Accumulated depreciation.</li><li><b>Accruals</b>: Dr Expense / Cr Accruals. <b>Prepayments</b>: Dr Prepayments / Cr Expense.</li><li><b>Irrecoverable debts and the allowance</b>.</li><li><b>Income tax</b>: Dr Tax expense / Cr Tax payable.</li></ul>
<p>Tip: for each adjustment ask “how does profit change?” and “how do net assets change?”. Almost always by the same amount, because profit sits in equity.</p>
`,
  },
};
