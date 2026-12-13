module.exports = {
  type: 'tool',
  slug: 'car-loan-calculator',
  order: 3,
  icon: 'loan',
  short: 'Car Loan Calculator',
  blurb: 'Monthly payment, total interest, schedule',
  h1: 'Car Loan Calculator',
  title: 'Car Loan Calculator – Monthly Payment & Amortization Schedule',
  description: 'Calculate your monthly car payment, total interest and full amortization schedule. Includes down payment, trade-in, sales tax and fees. Works in any currency.',
  intro: 'Estimate your monthly payment before you visit the dealer. Include your down payment, trade-in value, sales tax and fees to see the real amount you will borrow and the total interest you will pay.',
  related: ['car-cost-of-ownership-calculator', 'car-depreciation-calculator', 'fuel-cost-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="form-grid">
    <div class="field"><label for="price">Vehicle price</label>
      <div class="input"><input id="price" type="number" inputmode="decimal" min="0" step="any" value="30000"></div></div>
    <div class="field"><label for="down">Down payment</label>
      <div class="input"><input id="down" type="number" inputmode="decimal" min="0" step="any" value="5000"></div></div>
    <div class="field"><label for="trade">Trade-in value</label>
      <div class="input"><input id="trade" type="number" inputmode="decimal" min="0" step="any" value="0"></div></div>
    <div class="field"><label for="rate">Interest rate (APR)</label>
      <div class="input"><input id="rate" type="number" inputmode="decimal" min="0" step="any" value="6.5"><span class="unit">%</span></div></div>
    <div class="field"><label for="term">Loan term</label>
      <select id="term" class="select"><option value="24">24 months (2 years)</option><option value="36">36 months (3 years)</option><option value="48">48 months (4 years)</option><option value="60" selected>60 months (5 years)</option><option value="72">72 months (6 years)</option><option value="84">84 months (7 years)</option></select></div>
    <div class="field"><label for="tax">Sales tax / VAT on price</label>
      <div class="input"><input id="tax" type="number" inputmode="decimal" min="0" step="any" value="0"><span class="unit">%</span></div>
      <span class="hint">Use 0 if the price already includes tax.</span></div>
    <div class="field"><label for="fees">Fees added to loan</label>
      <div class="input"><input id="fees" type="number" inputmode="decimal" min="0" step="any" value="0"></div></div>
    <div class="field"><label for="cur">Currency</label><select id="cur" class="select" data-currency></select></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Monthly payment</span><button type="button" class="btn" data-copy="out-pay">Copy</button></div>
    <div class="big" id="out-pay">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Amount financed</div><div class="v" id="out-loan">–</div></div>
      <div class="stat"><div class="k">Total interest</div><div class="v" id="out-int">–</div></div>
      <div class="stat"><div class="k">Total of payments</div><div class="v" id="out-totp">–</div></div>
      <div class="stat"><div class="k">Total cost of car</div><div class="v" id="out-tot">–</div></div>
    </div>
    <div class="bar" aria-hidden="true"><i id="bar-p" style="background:var(--brand)"></i><i id="bar-i" style="background:var(--brand-2)"></i></div>
    <div class="legend"><span><b style="background:var(--brand)"></b>Principal</span><span><b style="background:var(--brand-2)"></b>Interest</span></div>
  </div>
  <details style="margin-top:18px"><summary class="btn">Show amortization schedule</summary>
    <div class="table-wrap"><table><thead><tr><th>Year</th><th>Principal paid</th><th>Interest paid</th><th>Balance left</th></tr></thead><tbody id="sched"></tbody></table></div>
  </details>
</form>`,
  script: `
function calc(){
  var cur=document.getElementById('cur').value;
  var price=DC.num('price')||0,down=DC.num('down')||0,trade=DC.num('trade')||0,apr=DC.num('rate')||0,n=+document.getElementById('term').value,tax=DC.num('tax')||0,fees=DC.num('fees')||0;
  var loan=Math.max(0,price*(1+tax/100)+fees-down-trade);
  var r=apr/100/12;
  var pay=loan===0?0:(r===0?loan/n:loan*r/(1-Math.pow(1+r,-n)));
  var totp=pay*n,intr=totp-loan;
  DC.set('out-pay',DC.money(pay,cur));
  DC.set('out-loan',DC.money(loan,cur));
  DC.set('out-int',DC.money(intr,cur));
  DC.set('out-totp',DC.money(totp,cur));
  DC.set('out-tot',DC.money(totp+down+trade,cur));
  var pp=totp>0?loan/totp*100:100;
  document.getElementById('bar-p').style.width=pp+'%';
  document.getElementById('bar-i').style.width=(100-pp)+'%';
  var bal=loan,rows='',yp=0,yi=0;
  for(var m=1;m<=n;m++){var i=bal*r,p=pay-i;bal=Math.max(0,bal-p);yp+=p;yi+=i;
    if(m%12===0||m===n){rows+='<tr><td>'+Math.ceil(m/12)+'</td><td>'+DC.money(yp,cur)+'</td><td>'+DC.money(yi,cur)+'</td><td>'+DC.money(bal,cur)+'</td></tr>';yp=0;yi=0;}}
  DC.set('sched',rows);
}
DC.bind('f',calc);`,
  content: `
<h2>How car loan payments are calculated</h2>
<p>Almost all car loans are <em>amortizing</em> loans: you pay the same amount every month, and each payment covers that month's interest first, with the rest reducing the balance. Early payments are mostly interest; later payments are mostly principal.</p>
<code class="formula">Payment = P × r ÷ (1 − (1 + r)<sup>−n</sup>)</code>
<p>where <strong>P</strong> is the amount financed, <strong>r</strong> is the monthly interest rate (APR ÷ 12 ÷ 100) and <strong>n</strong> is the number of monthly payments.</p>
<p>The amount financed is the vehicle price plus any tax and fees you roll into the loan, minus your down payment and trade-in value.</p>

<h3>Worked example</h3>
<p>Borrowing 25,000 at 6.5% APR for 60 months: r = 0.065 ÷ 12 = 0.005417. The payment is 25,000 × 0.005417 ÷ (1 − 1.005417<sup>−60</sup>) ≈ <strong>489.15 per month</strong>. Over five years you pay 29,349 in total, of which about 4,349 is interest.</p>

<h2>Short term or long term?</h2>
<p>A longer loan lowers the monthly payment but raises the total interest, often by a lot. On the same 25,000 loan at 6.5%:</p>
<div class="table-wrap" style="max-height:none"><table><thead><tr><th>Term</th><th>Monthly payment</th><th>Total interest</th></tr></thead><tbody>
<tr><td>36 months</td><td>766</td><td>2,584</td></tr>
<tr><td>48 months</td><td>593</td><td>3,458</td></tr>
<tr><td>60 months</td><td>489</td><td>4,349</td></tr>
<tr><td>72 months</td><td>420</td><td>5,258</td></tr>
<tr><td>84 months</td><td>371</td><td>6,184</td></tr>
</tbody></table></div>
<p>Long terms carry a second risk: cars lose value fastest in the first years. With a 72- or 84-month loan you can owe more than the car is worth (negative equity) for a long time, which is a problem if you need to sell it or it is written off.</p>

<h2>Tips to pay less for car finance</h2>
<ul>
  <li><strong>Get a pre-approved quote</strong> from a bank or credit union before visiting the dealer, so you can compare it with dealer finance.</li>
  <li><strong>Compare by APR and total cost</strong>, not by monthly payment. Dealers can make any payment look affordable by stretching the term.</li>
  <li><strong>Put more money down.</strong> A larger down payment cuts interest and protects you against negative equity.</li>
  <li><strong>Check for early repayment fees.</strong> Paying extra each month can save a lot of interest if your lender allows it.</li>
  <li><strong>Think about the full cost of owning the car</strong>, not just the loan. Use our <a href="/car-cost-of-ownership-calculator/">cost of ownership calculator</a>.</li>
</ul>
<p class="note">This calculator gives estimates for information only. Your lender's figures may differ because of fees, payment timing and rounding. It is not financial advice.</p>`,
  faq: [
    { q: 'What is a good interest rate for a car loan?', a: 'It depends on your country, credit history, the loan term and whether the car is new or used. Compare offers from several lenders using the APR, which includes most fees, rather than the headline rate.' },
    { q: 'Should I include sales tax in the loan?', a: 'Only if you plan to finance it. If you pay tax and fees upfront, leave them at 0 and add them to the down payment instead. In many countries the advertised price already includes VAT.' },
    { q: 'How much car can I afford?', a: 'A common guideline is to keep all car costs (loan, insurance, fuel, maintenance) below 15–20% of your take-home pay, and the loan payment itself below about 10%. Adjust the price and term above until the payment fits.' },
    { q: 'Does a 0% APR offer save money?', a: 'Often, but check the price. Some dealers offer 0% finance or a cash discount, not both. Enter both options here to see which gives the lower total cost.' },
  ],
};
