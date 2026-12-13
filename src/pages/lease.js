module.exports = {
  type: 'tool',
  slug: 'car-lease-calculator',
  order: 6,
  icon: 'key',
  short: 'Car Lease Calculator',
  blurb: 'Monthly lease payment from price and residual',
  h1: 'Car Lease Calculator',
  title: 'Car Lease Calculator – Monthly Payment, Money Factor & Residual',
  description: 'Calculate a car lease payment from price, residual value, money factor or APR and term. See the depreciation and finance charge and the total lease cost.',
  intro: 'Check a dealer\'s lease quote before you sign. Enter the negotiated price, residual value and money factor (or interest rate) to see what your monthly payment should be.',
  related: ['car-loan-calculator', 'car-affordability-calculator', 'car-depreciation-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="form-grid">
    <div class="field"><label for="msrp">Car list price (MSRP)</label>
      <div class="input"><input id="msrp" type="number" inputmode="decimal" min="0" step="any" value="40000"></div></div>
    <div class="field"><label for="price">Negotiated price</label>
      <div class="input"><input id="price" type="number" inputmode="decimal" min="0" step="any" value="38000"></div>
      <span class="hint">The "capitalized cost". Negotiate this like a purchase price.</span></div>
    <div class="field"><label for="down">Down payment / cap cost reduction</label>
      <div class="input"><input id="down" type="number" inputmode="decimal" min="0" step="any" value="2000"></div></div>
    <div class="field"><label for="fees">Fees added (acquisition etc.)</label>
      <div class="input"><input id="fees" type="number" inputmode="decimal" min="0" step="any" value="650"></div></div>
    <div class="field"><label for="resid">Residual value</label>
      <div class="input"><input id="resid" type="number" inputmode="decimal" min="0" max="100" step="any" value="58"><span class="unit">% of MSRP</span></div></div>
    <div class="field"><label for="term">Lease term</label>
      <select id="term" class="select"><option value="24">24 months</option><option value="36" selected>36 months</option><option value="39">39 months</option><option value="48">48 months</option></select></div>
    <div class="field"><label for="rate">Interest</label>
      <div class="input"><input id="rate" type="number" inputmode="decimal" min="0" step="any" value="0.0025"><select id="rtype" class="unit-sel" aria-label="Interest type"><option value="mf">money factor</option><option value="apr">APR %</option></select></div>
      <span class="hint" id="rate-hint"></span></div>
    <div class="field"><label for="tax">Tax on monthly payment</label>
      <div class="input"><input id="tax" type="number" inputmode="decimal" min="0" step="any" value="0"><span class="unit">%</span></div></div>
    <div class="field"><label for="cur">Currency</label><select id="cur" class="select" data-currency></select></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Monthly lease payment</span><button type="button" class="btn" data-copy="out-pay">Copy</button></div>
    <div class="big" id="out-pay">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Depreciation part</div><div class="v" id="o-dep">–</div></div>
      <div class="stat"><div class="k">Finance part (rent)</div><div class="v" id="o-fin">–</div></div>
      <div class="stat"><div class="k">Residual value</div><div class="v" id="o-res">–</div></div>
      <div class="stat"><div class="k">Total cost of lease</div><div class="v" id="o-tot">–</div></div>
    </div>
    <p class="note" id="o-note"></p>
  </div>
</form>`,
  script: `
function calc(){
  var cur=document.getElementById('cur').value,msrp=DC.num('msrp')||0,price=DC.num('price')||0,down=DC.num('down')||0,fees=DC.num('fees')||0,
      resP=DC.num('resid')||0,n=+document.getElementById('term').value,r=DC.num('rate')||0,type=document.getElementById('rtype').value,tax=(DC.num('tax')||0)/100;
  var mf=type==='mf'?r:r/2400;
  DC.set('rate-hint',type==='mf'?'Money factor '+r+' ≈ '+DC.fmt(r*2400,2)+'% APR':'APR '+r+'% = money factor '+(r/2400).toFixed(5));
  var cap=price+fees-down,res=msrp*resP/100;
  var dep=(cap-res)/n,fin=(cap+res)*mf,base=dep+fin,pay=base*(1+tax);
  DC.set('out-pay',DC.money(pay,cur));DC.set('o-dep',DC.money(dep,cur));DC.set('o-fin',DC.money(fin,cur));DC.set('o-res',DC.money(res,cur));
  DC.set('o-tot',DC.money(pay*n+down,cur));
  DC.set('o-note',cap<res?'<span class="warn">The capitalized cost is lower than the residual value. Check your numbers.</span>':'Buying the car at the end of the lease would cost the residual value ('+DC.money(res,cur)+') plus any purchase fee.');
}
DC.bind('f',calc);`,
  content: `
<h2>How a lease payment is calculated</h2>
<p>When you lease, you pay for the part of the car's value you use up during the lease, plus a finance charge (often called "rent") on the money tied up in the car. A standard lease payment has three parts:</p>
<code class="formula">Depreciation = (capitalized cost − residual value) ÷ months</code>
<code class="formula">Finance charge = (capitalized cost + residual value) × money factor</code>
<code class="formula">Payment = (depreciation + finance charge) × (1 + tax rate)</code>
<p>The <strong>capitalized cost</strong> is the negotiated price plus fees, minus your down payment. The <strong>residual value</strong> is what the leasing company expects the car to be worth at the end, set as a percentage of the list price (MSRP).</p>

<h3>What is a money factor?</h3>
<p>The money factor is the lease interest rate written as a small decimal. Multiply it by 2,400 to get the approximate APR: a money factor of 0.0025 is about 6% APR. Dealers sometimes mark up the money factor above the bank's base rate, so always ask for it.</p>

<h3>Worked example</h3>
<p>A car with a list price of 40,000 is negotiated to 38,000. With 650 in fees and 2,000 down, the capitalized cost is 36,650. A 58% residual is 23,200. Over 36 months: depreciation = (36,650 − 23,200) ÷ 36 = 373.61. Finance = (36,650 + 23,200) × 0.0025 = 149.63. Payment before tax = <strong>523.24 per month</strong>.</p>

<h2>Tips for a better lease deal</h2>
<ul>
  <li><strong>Negotiate the price, not the payment.</strong> The capitalized cost is negotiable just like a purchase price.</li>
  <li><strong>Prefer cars with high residual values.</strong> A higher residual means less depreciation to pay for.</li>
  <li><strong>Keep the down payment small.</strong> If the car is stolen or written off early, a large down payment is usually lost.</li>
  <li><strong>Check the mileage allowance.</strong> Excess mileage charges at the end of the lease can be expensive.</li>
  <li><strong>Compare with buying.</strong> Use the <a href="/car-loan-calculator/">car loan calculator</a> and the <a href="/car-cost-of-ownership-calculator/">cost of ownership calculator</a> to compare.</li>
</ul>
<p class="note">Lease structures and tax rules differ between countries and leasing companies. Some regions tax the full price upfront instead of each payment. Use these results as an estimate and confirm with the lessor.</p>`,
  faq: [
    { q: 'What is a good money factor?', a: 'It depends on market interest rates and your credit. Convert it to APR (multiply by 2,400) and compare it with current car loan rates. If it is much higher, the dealer may have marked it up.' },
    { q: 'Is it better to lease or buy a car?', a: 'Leasing usually means lower monthly payments and a newer car, but you own nothing at the end. Buying usually costs less over the long term if you keep the car for many years.' },
    { q: 'Where do I find the residual value?', a: 'The leasing company sets it. Ask the dealer for the residual percentage and the term and mileage it applies to. Residuals are lower for longer leases and higher mileage allowances.' },
  ],
};
