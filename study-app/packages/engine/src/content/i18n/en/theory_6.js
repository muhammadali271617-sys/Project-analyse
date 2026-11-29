// English theory, batch 6: scf, ias10, cons, consPL.
export default {
  scf: {
    hint: 'Indirect: PBT + dep ± disposal + finance cost − ↑inventory − ↑receivables + ↑payables. Tax paid = opening + charge − closing.',
    theory: `
<h3>Structure (IAS 7)</h3>
<p>Three sections: <b>Operating activities</b>, <b>Investing activities</b>, <b>Financing activities</b>. The total is the change in cash and cash equivalents (cash + short-term highly liquid investments − overdraft).</p>
<h3>Indirect method — operating activities</h3>
<table class="calc"><tr><td>Profit before tax</td><td>X</td></tr><tr><td>+ Depreciation / amortisation</td><td>X</td></tr><tr><td>+ Loss on disposal / − Profit on disposal</td><td>X</td></tr><tr><td>+ Finance costs (− investment income)</td><td>X</td></tr><tr><td>− Increase in inventories (+ decrease)</td><td>(X)</td></tr><tr><td>− Increase in receivables (+ decrease)</td><td>(X)</td></tr><tr><td>+ Increase in payables (− decrease)</td><td>X</td></tr><tr class="tot"><td>Cash generated from operations</td><td>X</td></tr><tr><td>− Interest paid</td><td>(X)</td></tr><tr><td>− Income taxes paid</td><td>(X)</td></tr><tr class="tot"><td>Net cash from operating activities</td><td>X</td></tr></table>
<p><b>Direct method</b>: cash received from customers − cash paid to suppliers and employees.</p>
<h3>Investing</h3><p>Purchase of PPE / intangibles (−), proceeds from sale of PPE (+), interest and dividends received (+).</p>
<h3>Financing</h3><p>Proceeds from share issue (+), loans raised (+) / repaid (−), dividends paid (−; IAS 7 also allows operating, but in FA it is usually financing), lease payments.</p>
<h3>Working T-accounts (workings)</h3>
<ul><li><b>PPE</b>: Opening CA + Revaluation + <b>Additions (balancing figure)</b> − Depreciation − CA of disposals = Closing CA.</li>
<li><b>Tax paid</b> = Opening liability + Charge in P&L − Closing liability.</li>
<li><b>Interest paid</b> = Opening accrual + Finance cost − Closing accrual.</li>
<li><b>Share issue</b> = Δ(Share capital + Share premium) − bonus issue from retained earnings.</li>
<li><b>Dividends paid</b> = Opening RE + Profit − Closing RE (if there are no other movements).</li></ul>
<div class="plant"><b>Factory example.</b> PBT $820k, depreciation $310k, profit on sale of an old press $40k, interest $60k. Fridge inventory rose by $150k, dealer receivables fell by $30k, payables rose by $70k. Cash generated = 820 + 310 − 40 + 60 − 150 + 30 + 70 = <b>$1,100k</b>.</div>
<div class="trap"><b>Exam trap:</b> an increase in inventory or receivables is a <b>minus</b> (cash is “tied up”); an increase in payables is a <b>plus</b>. Profit on disposal is <b>deducted</b> (the proceeds themselves go in investing). A bonus issue is not a cash transaction.</div>
<div class="hack"><b>Memory hack:</b> “Asset went up — cash went out; liability went up — cash stayed in.”</div>
`,
  },
  ias10: {
    hint: 'The condition existed at the reporting date → adjusting (adjust). It arose afterwards → non-adjusting (disclose if material).',
    theory: `
<h3>The period</h3>
<p>Events between the <b>reporting date</b> and the <b>date the financial statements are authorised for issue</b>.</p>
<h3>Adjusting events</h3>
<p>They give <b>additional evidence about conditions that existed at the reporting date</b> → we adjust the figures:</p>
<ul><li>Inventory sold after the date for less than cost (evidence of NRV at the date);</li><li>Bankruptcy of a customer whose debt existed at the date (evidence that it is irrecoverable);</li><li>A court ruling on a case that began before the date;</li><li>Discovery of fraud or errors;</li><li>Confirmation of the cost of an asset bought or sold before the date.</li></ul>
<h3>Non-adjusting events</h3>
<p>The conditions arose <b>after</b> the reporting date → we do not adjust, but we <b>disclose</b> (the nature and an estimate of the effect) if material:</p>
<ul><li>A fire or flood after the date;</li><li>A major business acquisition, a share issue;</li><li>A fall in the market value of investments after the date;</li><li>Announcement of a restructuring;</li><li>Dividends <b>declared after</b> the reporting date — not a liability, disclosure only.</li></ul>
<p><b>Exception — going concern</b>: if after the date it becomes clear that the company cannot continue trading, the statements are not prepared on a going concern basis, even if the cause arose after the date.</p>
<div class="plant"><b>Factory example.</b> Reporting date 31 December. In January: (1) a warehouse with $400k of air conditioners burned down — <b>non-adjusting</b>, disclose; (2) a dealer who owed $90k at 31 December is declared bankrupt — <b>adjusting</b>, write off; (3) a batch of obsolete microwaves (cost $60k) is sold for $35k — <b>adjusting</b>, write the inventory down to NRV.</div>
<div class="trap"><b>Exam trap:</b> the key question is <b>when the condition arose</b>, not when we found out about it. A fire after the date is non-adjusting, however large the amount.</div>
<div class="hack"><b>Memory hack:</b> “Did this <b>already</b> exist at 31 December?” Yes — adjusting. No — non-adjusting.</div>
`,
  },
  cons: {
    hint: 'Goodwill = consideration + NCI − FV net assets at acq. NCI = NCI at acq + NCI% × post-acq. Group RE = P + P% × post-acq − PURP.',
    theory: `
<h3>Control (IFRS 10)</h3>
<p>An investor controls an investee if it has <b>power</b> (usually &gt;50% of votes), <b>exposure to variable returns</b> and the <b>ability to use power</b> to affect those returns. Parent + subsidiaries = group; consolidation adds together 100% of assets and liabilities line by line.</p>
<h3>Goodwill (IFRS 3)</h3>
<table class="calc"><tr><td>Consideration transferred (cash + FV of the parent’s shares + deferred/contingent)</td><td>X</td></tr><tr><td>+ NCI at acquisition (at fair value OR NCI share × net assets)</td><td>X</td></tr><tr><td>− Fair value of net assets at acquisition (SC + reserves at the date + FV adjustments)</td><td>(X)</td></tr><tr class="tot"><td>Goodwill</td><td>X</td></tr></table>
<p>Goodwill is not amortised; it is tested for impairment every year.</p>
<h3>NCI at the reporting date</h3>
<p>NCI at acquisition + NCI% × post-acquisition reserves of S (after adjustments: extra depreciation on FV adjustments, PURP if S is the seller) − NCI% × impairment (only if NCI is at FV).</p>
<h3>Group retained earnings</h3>
<p>P’s RE + P% × S’s post-acq RE (adjusted) − PURP (if P is the seller) − P% × impairment (with NCI at FV; 100% under the proportionate method).</p>
<h3>Intra-group transactions</h3>
<ul><li>Intra-group receivables and payables are cancelled. First account for <b>cash in transit</b> (Dr Cash / Cr Receivables) and <b>goods in transit</b> (Dr Inventory / Cr Payables).</li>
<li><b>PURP</b> (provision for unrealised profit) — profit on goods sold within the group and still in the buyer’s inventory: Dr RE (of the seller) / Cr Inventory.<br>Mark-up of 25% on cost: PURP = goods left × 25/125. Margin of 20%: PURP = goods left × 20%.</li>
<li>The investment in S in P’s balance sheet is replaced by goodwill.</li></ul>
<div class="plant"><b>Factory example.</b> TechnoDom bought 80% of KompressorPro for $900k when KP had SC $500k and RE $300k. NCI at FV $210k. Goodwill = 900 + 210 − 800 = <b>$310k</b>. A year later KP’s RE = $420k → post-acq 120; NCI = 210 + 20% × 120 = <b>$234k</b>; group RE = TechnoDom’s RE + 80% × 120 = +96.</div>
<div class="trap"><b>Exam trap:</b> the subsidiary’s share capital and share premium <b>never</b> appear in group equity. PURP is deducted from the <b>seller</b>: if S was the seller, it is shared with the NCI.</div>
<div class="hack"><b>Memory hack:</b> do the 5 standard workings (W1 group structure, W2 net assets of S, W3 goodwill, W4 NCI, W5 group RE) — this is how all ACCA examiners do it.</div>
`,
  },
  consPL: {
    hint: 'Revenue = P + S × months/12 − intra-group. COS = ... − intra-group + PURP. NCI = NCI% × S’s profit (after PURP if S is the seller). Associate: % × profit, one line.',
    theory: `
<h3>Consolidated P&L</h3>
<ul><li>Add 100% of P’s and S’s income and expenses line by line, with <b>S only for the period after acquisition</b> (time-apportion when it is bought mid-year).</li>
<li><b>Intra-group sales</b>: deduct the amount of intra-group sales from both revenue and cost of sales (Dr Revenue / Cr COS).</li>
<li><b>PURP</b>: increases cost of sales (reduces profit) in the seller’s column.</li>
<li>Intra-group interest and dividends are cancelled; dividends from S are not group income.</li>
<li>At the end: Profit attributable to: <b>owners of the parent</b> and <b>non-controlling interest</b> = NCI% × S’s profit (after acquisition, after PURP if S is the seller, after extra FV depreciation and impairment when NCI is at FV).</li></ul>
<h3>Associates (IAS 28)</h3>
<p><b>Significant influence</b> — the power to participate in financial and operating policy decisions (usually <b>20–50%</b> of votes, a seat on the board).</p>
<p><b>Equity method</b> (not line by line!):</p>
<ul><li>SOFP: <b>Investment in associate = Cost + Share of post-acquisition retained earnings − Impairment</b>.</li>
<li>P&L: one line, <b>Share of profit of associate</b> = % × the associate’s profit for the year (× months after acquisition) − impairment for the year.</li>
<li>Dividends from an associate are not group income (they are already in the share of profit); they reduce the investment.</li></ul>
<div class="plant"><b>Factory example.</b> TechnoDom (revenue $8m) bought 75% of KompressorPro (revenue $2.4m for the year) on 1 April. After the acquisition the factory sold parts worth $300k to KP. Consolidated revenue = 8,000 + 2,400 × 9/12 − 300 = <b>$9,500k</b>. Plus 30% of the dealer MaishiyServis (an associate) with a profit of $200k → share of profit = <b>$60k</b>.</div>
<div class="trap"><b>Exam trap:</b> intra-group sales are deducted <b>in full</b> (not × %), while PURP applies only to goods still in inventory. An associate is not consolidated line by line, and PURP with it is × the % held.</div>
<div class="hack"><b>Memory hack:</b> “Subsidiary — add everything (100%), then give the NCI its share; Associate — take only our share in one line.”</div>
<h3>Consolidated P&L step by step</h3>
<p>1) <b>Add</b> P and S line by line (S only from the acquisition date: bought on 1 April → take 9/12).<br>2) <b>Remove intra-group sales</b> from revenue and from COS (by the same amount).<br>3) <b>URP</b> (unrealised profit) on goods still within the group: add it to COS.<br>4) Split out the <b>NCI</b> share of profit for the year: NCI% × S’s post-acquisition profit (minus URP if S was the seller).<br>5) An associate (usually 20–50%): one line, <b>share of profit of associate</b> = % × its profit.</p>
<p>A 25% mark-up on goods of $10,000 in the buyer’s inventory: URP = 10,000 × 25/125 = $2,000.</p>
`,
  },
};
