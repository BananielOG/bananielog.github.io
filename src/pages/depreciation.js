module.exports = {
  type: 'tool',
  slug: 'car-depreciation-calculator',
  order: 9,
  icon: 'trend',
  short: 'Car Depreciation Calculator',
  blurb: 'Estimate future value year by year',
  h1: 'Car Depreciation Calculator',
  title: 'Car Depreciation Calculator – Estimate Your Car\'s Future Value',
  description: 'Estimate how much value a new or used car will lose each year. See the projected resale value, total depreciation and cost per year for up to 15 years of ownership.',
  intro: 'Depreciation is usually the biggest cost of owning a car, yet you never get a bill for it. Estimate how much value your car will lose and what it could be worth when you sell it.',
  related: ['car-cost-of-ownership-calculator', 'car-loan-calculator', 'fuel-cost-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="form-grid">
    <div class="field"><label for="price">Purchase price</label>
      <div class="input"><input id="price" type="number" inputmode="decimal" min="0" step="any" value="35000"></div></div>
    <div class="field"><label for="age">Age when bought</label>
      <select id="age" class="select"><option value="0" selected>New</option><option value="1">1 year old</option><option value="2">2 years old</option><option value="3">3 years old</option><option value="5">5 years old</option><option value="8">8+ years old</option></select></div>
    <div class="field"><label for="years">Years you will keep it</label>
      <div class="input"><input id="years" type="number" inputmode="numeric" min="1" max="15" value="5"><span class="unit">years</span></div></div>
    <div class="field"><label for="prof">Depreciation profile</label>
      <select id="prof" class="select"><option value="0.8">Slow (holds value well)</option><option value="1" selected>Average</option><option value="1.25">Fast (luxury / low demand)</option><option value="custom">Custom yearly rate</option></select></div>
    <div class="field" id="custom-wrap" hidden><label for="custom">Custom rate per year</label>
      <div class="input"><input id="custom" type="number" inputmode="decimal" min="0" max="60" step="any" value="15"><span class="unit">%</span></div></div>
    <div class="field"><label for="cur">Currency</label><select id="cur" class="select" data-currency></select></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Estimated value when you sell</span><button type="button" class="btn" data-copy="out-val">Copy</button></div>
    <div class="big" id="out-val">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Total depreciation</div><div class="v" id="out-dep">–</div></div>
      <div class="stat"><div class="k">Value lost</div><div class="v" id="out-pct">–</div></div>
      <div class="stat"><div class="k">Average cost per year</div><div class="v" id="out-yr">–</div></div>
      <div class="stat"><div class="k">Average cost per month</div><div class="v" id="out-mo">–</div></div>
    </div>
    <div class="table-wrap" style="background:var(--surface)"><table><thead><tr><th>Year</th><th>Value at end of year</th><th>Lost this year</th><th>% of price left</th></tr></thead><tbody id="tbl"></tbody></table></div>
  </div>
</form>`,
  script: `
// Typical yearly loss for an average car by vehicle age (index 0 = first year).
var BASE=[0.20,0.15,0.13,0.12,0.11,0.10,0.10,0.09,0.09,0.08,0.08,0.08,0.07,0.07,0.07,0.07,0.07,0.07,0.07,0.07,0.07,0.07,0.07];
function calc(){
  var cur=document.getElementById('cur').value,price=DC.num('price')||0,age=+document.getElementById('age').value,
      yrs=Math.min(15,Math.max(1,Math.round(DC.num('years'))||1)),prof=document.getElementById('prof').value;
  document.getElementById('custom-wrap').hidden=prof!=='custom';
  var v=price,rows='';
  for(var y=1;y<=yrs;y++){
    var rate=prof==='custom'?(DC.num('custom')||0)/100:Math.min(0.6,BASE[age+y-1]*+prof);
    var lost=v*rate;v-=lost;
    rows+='<tr><td>'+y+'</td><td>'+DC.money(v,cur)+'</td><td>'+DC.money(lost,cur)+'</td><td>'+DC.fmt(price?v/price*100:0,0)+'%</td></tr>';
  }
  var dep=price-v;
  DC.set('out-val',DC.money(v,cur));DC.set('out-dep',DC.money(dep,cur));
  DC.set('out-pct',price?DC.fmt(dep/price*100,0)+'%':'–');
  DC.set('out-yr',DC.money(dep/yrs,cur));DC.set('out-mo',DC.money(dep/yrs/12,cur));
  DC.set('tbl',rows);
}
DC.bind('f',calc);`,
  content: `
<h2>How car depreciation works</h2>
<p>Depreciation is the difference between what you pay for a car and what you get when you sell it. It happens fastest at the start: a new car commonly loses around 15–25% of its value in the first year and roughly half within five years. After that, the yearly loss slows down because there is less value left to lose.</p>
<p>This calculator applies a declining yearly rate based on the car's age, which matches the typical curve seen in used-car markets in North America, Europe and Australia:</p>
<div class="table-wrap" style="max-height:none"><table><thead><tr><th>Car age</th><th>Typical loss that year (average car)</th></tr></thead><tbody>
<tr><td>Year 1</td><td>about 20%</td></tr><tr><td>Year 2</td><td>about 15%</td></tr><tr><td>Year 3</td><td>about 13%</td></tr><tr><td>Years 4–5</td><td>11–12%</td></tr><tr><td>Years 6–10</td><td>8–10%</td></tr><tr><td>After 10 years</td><td>around 7%</td></tr>
</tbody></table></div>
<p>The "slow" profile uses 80% of these rates and the "fast" profile uses 125%. Choose "custom" if you know the rate for your model from local listings.</p>
<code class="formula">Value after each year = value at start of year × (1 − yearly rate)</code>

<h2>What makes a car lose value faster or slower</h2>
<ul>
  <li><strong>Brand reputation and reliability:</strong> models known for low running costs and long life usually hold value best.</li>
  <li><strong>Mileage:</strong> well above the average (roughly 15,000–20,000 km or 10,000–12,000 miles a year) lowers resale value.</li>
  <li><strong>Condition and service history:</strong> a complete, documented service record can noticeably raise the price buyers will pay.</li>
  <li><strong>Supply and demand:</strong> fuel price spikes, new emissions rules and changing tastes can move values for whole categories of cars.</li>
  <li><strong>Luxury and high-tech cars:</strong> expensive cars with costly repairs often fall fastest after the warranty ends.</li>
</ul>

<h2>How to reduce depreciation</h2>
<ul>
  <li>Buy a car that is two or three years old: the first owner absorbs the steepest part of the curve.</li>
  <li>Keep it longer. The yearly cost of depreciation falls the longer you own the car.</li>
  <li>Choose popular colors and trims that are easy to resell.</li>
  <li>Keep every service receipt and fix small damage before selling.</li>
</ul>
<p class="note">Results are general estimates. For a precise value, compare listings for the same model, year and mileage in your area.</p>`,
  faq: [
    { q: 'How much does a new car depreciate in the first year?', a: 'Typically 15–25%, depending on the model and market. Some popular models lose less; many luxury cars lose more.' },
    { q: 'At what age does a car stop depreciating?', a: 'It never fully stops, but the yearly loss becomes small after 8–10 years. Some classic or rare cars eventually gain value, which this calculator does not model.' },
    { q: 'Do electric cars depreciate faster?', a: 'In recent years many EVs have depreciated faster than comparable petrol cars because of rapid technology changes and price cuts on new models. This varies a lot by model and country, so use the fast profile or a custom rate if local data shows it.' },
    { q: 'Is depreciation a real cost if I don\'t sell the car?', a: 'Yes. It is money you have already spent that you cannot get back. It matters when you sell, trade in, or if the car is written off and the insurer pays its market value.' },
  ],
};
