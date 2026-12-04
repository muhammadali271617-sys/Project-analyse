// English theory, batch 8: sole, grp, gw.
export default {
  sole: {
    hint: 'Closing capital = opening + introduced + profit − drawings. A company has dividends and income tax expense instead.',
    theory: `
<h3>Sole trader</h3>
<p>The business and the owner are legally the same person: <b>unlimited liability</b> — the owner answers for the business’s debts with all their personal property. In the accounts we still keep them separate (business entity concept).</p>
<p>Capital: <b>Closing capital = opening capital + capital introduced + profit − drawings</b>. Cash, goods or personal expenses paid from the business’s money are all <b>drawings</b>. The owner’s personal tax paid by the business is also drawings, not a business expense.</p>
<h3>Limited company</h3>
<p>A separate legal entity with <b>limited liability</b>: shareholders risk only what they invested. Equity = share capital + share premium + reserves (retained earnings, revaluation surplus). Instead of drawings there are <b>dividends</b>. Income tax is an expense of the company (income tax expense). Directors’ salaries are an expense.</p>
`,
  },
  grp: {
    hint: 'Control → subsidiary (full consolidation). Significant influence → associate (equity method). Otherwise — an investment.',
    theory: `
<h3>Who is who in a group</h3>
<p>A <b>subsidiary</b> is a company under the parent’s <b>control</b>. Control under IFRS 10: power over the company, exposure to variable returns and the ability to affect those returns. Usually this means &gt;50% of voting shares, but control can exist with a smaller holding (for example, the right to appoint most of the board).</p>
<p>An <b>associate</b> — <b>significant influence</b>, usually 20–50%: we take part in decisions but do not control. Accounted for using the <b>equity method</b> (one line).</p>
<p>A <b>trade investment</b> — under 20% with no influence: an ordinary financial investment (IFRS 9).</p>
<p>Subsidiaries are consolidated <b>line by line</b> at 100%, and the share belonging to outside shareholders is shown as the <b>NCI</b> (non-controlling interest).</p>
`,
  },
  gw: {
    hint: 'GW = consideration + NCI − FV net assets. Consolidated RE = P + P% × post-acq S.',
    theory: `
<h3>Goodwill made simple</h3>
<p>P pays more for S than its net assets are worth, because it is buying customers, a brand, a team. That extra amount is <b>goodwill</b>.</p>
<p><b>Goodwill = consideration + NCI at acquisition − fair value of net assets at acquisition</b>.</p>
<p>S’s net assets at the acquisition date = share capital + reserves at that date + <b>fair value adjustments</b> (for example, land worth more than its value in S’s books).</p>
<p>NCI at acquisition is either at <b>fair value</b> (often S’s share price is given) or a <b>proportionate share</b> of net assets. The question tells you which method to use.</p>
<p>If P pays with its own shares (share exchange), consideration = number of shares × market price of P’s shares.</p>
<p>After that: consolidated retained earnings = 100% of P + P% × S’s post-acquisition profit. NCI at the year end = NCI at acquisition + NCI% × S’s post-acquisition profit.</p>
`,
  },
};
