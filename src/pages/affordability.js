module.exports = {
  type: 'tool',
  slug: 'car-affordability-calculator',
  order: 7,
  icon: 'wallet',
  short: 'Car Affordability Calculator',
  blurb: 'How much car can you afford?',
  h1: 'How Much Car Can I Afford?',
  title: 'Car Affordability Calculator – How Much Car Can I Afford?',
  description: 'Find the most expensive car you can afford from your income or monthly budget, down payment, trade-in, interest rate and loan term. Includes running costs.',
  intro: 'Start from what you can comfortably pay each month, not from the car you want. This calculator turns your budget into a maximum car price and checks it against your income.',
  related: ['car-loan-calculator', 'car-lease-calculator', 'car-cost-of-ownership-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="form-grid">
    <div class="field"><label for="inc">Monthly take-home income</label>
      <div class="input"><input id="inc" type="number" inputmode="decimal" min="0" step="any" value="3500"></div></div>
    <div class="field"><label for="pct">Share of income for the car payment</label>
      <div class="input"><input id="pct" type="number" inputmode="decimal" min="0" max="100" step="any" value="10"><span class="unit">%</span></div>
      <span class="hint">10% is a cautious rule of thumb; 15% is the usual upper limit.</span></div>
    <div class="field"><label for="run">Other car costs per month</label>
      <div class="input"><input id="run" type="number" inputmode="decimal" min="0" step="any" value="250"></div>
      <span class="hint">Fuel, insurance, maintenance, parking.</span></div>
    <div class="field"><label for="down">Down payment</label>
      <div class="input"><input id="down" type="number" inputmode="decimal" min="0" step="any" value="4000"></div></div>
    <div class="field"><label for="trade">Trade-in value</label>
      <div class="input"><input id="trade" type="number" inputmode="decimal" min="0" step="any" value="0"></div></div>
    <div class="field"><label for="rate">Interest rate (APR)</label>
      <div class="input"><input id="rate" type="number" inputmode="decimal" min="0" step="any" value="6.5"><span class="unit">%</span></div></div>
    <div class="field"><label for="term">Loan term</label>
      <select id="term" class="select"><option value="36">36 months</option><option value="48" selected>48 months</option><option value="60">60 months</option><option value="72">72 months</option></select></div>
    <div class="field"><label for="tax">Sales tax / fees on price</label>
      <div class="input"><input id="tax" type="number" inputmode="decimal" min="0" step="any" value="0"><span class="unit">%</span></div></div>
    <div class="field"><label for="cur">Currency</label><select id="cur" class="select" data-currency></select></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Maximum car price</span><button type="button" class="btn" data-copy="out-max">Copy</button></div>
    <div class="big" id="out-max">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Monthly payment</div><div class="v" id="o-pay">–</div></div>
      <div class="stat"><div class="k">Amount you can borrow</div><div class="v" id="o-loan">–</div></div>
      <div class="stat"><div class="k">Total interest</div><div class="v" id="o-int">–</div></div>
      <div class="stat"><div class="k">All car costs / income</div><div class="v" id="o-share">–</div></div>
    </div>
    <p class="note" id="o-note"></p>
  </div>
</form>`,
  script: `
function calc(){
  var cur=document.getElementById('cur').value,inc=DC.num('inc')||0,pct=DC.num('pct')||0,run=DC.num('run')||0,down=DC.num('down')||0,trade=DC.num('trade')||0,
      apr=DC.num('rate')||0,n=+document.getElementById('term').value,tax=(DC.num('tax')||0)/100;
  var pay=inc*pct/100,r=apr/1200;
  var loan=r===0?pay*n:pay*(1-Math.pow(1+r,-n))/r;
  var max=(loan+down+trade)/(1+tax);
  DC.set('out-max',DC.money(max,cur));DC.set('o-pay',DC.money(pay,cur));DC.set('o-loan',DC.money(loan,cur));DC.set('o-int',DC.money(pay*n-loan,cur));
  var share=inc>0?(pay+run)/inc*100:NaN;
  DC.set('o-share',isFinite(share)?DC.fmt(share,0)+'%':'–');
  DC.set('o-note',!isFinite(share)?'':share>20?'<span class="warn">Your total car costs are above 20% of take-home pay. Consider a cheaper car, a bigger down payment or lower running costs.</span>':'Your total car costs are within the common guideline of 15–20% of take-home pay.');
}
DC.bind('f',calc);`,
  content: `
<h2>How this calculator works</h2>
<p>First it sets your monthly car payment as a share of your take-home income. Then it works backwards from the loan formula to find how much you can borrow with that payment:</p>
<code class="formula">Loan amount = payment × (1 − (1 + r)<sup>−n</sup>) ÷ r</code>
<p>where <strong>r</strong> is the monthly interest rate (APR ÷ 12 ÷ 100) and <strong>n</strong> is the number of months. Your maximum price is the loan amount plus your down payment and trade-in, less any sales tax and fees.</p>

<h2>Rules of thumb for car affordability</h2>
<ul>
  <li><strong>The 10% rule:</strong> keep the loan payment under about 10% of your take-home pay.</li>
  <li><strong>The 15–20% rule:</strong> keep all car costs (payment, fuel, insurance, maintenance, parking) under 15–20% of take-home pay.</li>
  <li><strong>The 20/4/10 rule:</strong> put at least 20% down, borrow for no more than 4 years, and keep total car costs under 10% of gross income. This is strict, but it keeps you away from negative equity.</li>
</ul>
<p>These are guidelines, not laws. If you have high rent, debt or little savings, aim lower. If you drive for work or have no other transport costs, you might reasonably spend more.</p>

<h2>Don't forget running costs</h2>
<p>A cheaper car with high fuel use and expensive insurance can cost more per month than a slightly pricier but efficient one. Estimate running costs with the <a href="/fuel-cost-calculator/">fuel cost calculator</a> and the <a href="/car-cost-of-ownership-calculator/">cost of ownership calculator</a> before deciding.</p>

<h2>Ways to afford a better car safely</h2>
<ul>
  <li>Save for a larger down payment before buying.</li>
  <li>Improve your credit score to get a lower interest rate.</li>
  <li>Consider a two- or three-year-old car; the first owner pays the steepest depreciation.</li>
  <li>Avoid stretching the loan to 72 or 84 months just to lower the payment.</li>
</ul>
<p class="note">This calculator is for planning and education only and is not financial advice.</p>`,
  faq: [
    { q: 'How much should I spend on a car based on my salary?', a: 'A common guideline is that the loan payment should be no more than 10–15% of your monthly take-home pay, and all car costs together no more than about 20%.' },
    { q: 'Should I use gross or net income?', a: 'This calculator uses take-home (net) income because that is the money you actually have to pay bills. The 20/4/10 rule uses gross income, so it gives a stricter limit.' },
    { q: 'Does a longer loan let me afford more car?', a: 'It lowers the payment, so the maximum price goes up, but you pay much more interest and are more likely to owe more than the car is worth.' },
  ],
};
