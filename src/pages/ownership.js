module.exports = {
  type: 'tool',
  slug: 'car-cost-of-ownership-calculator',
  order: 7,
  icon: 'route',
  short: 'Cost of Ownership Calculator',
  blurb: 'True yearly, monthly and per-km car cost',
  h1: 'Car Cost of Ownership Calculator',
  title: 'True Cost of Car Ownership Calculator – Per Month, Year & Mile',
  description: 'Find the true cost of owning a car: depreciation, fuel, insurance, maintenance, tax, parking and finance. See the total per year, per month and per km or mile.',
  intro: 'The price tag is only part of the story. Add up every cost of running a car to see what it really costs you each month and for every kilometer or mile you drive.',
  related: ['car-depreciation-calculator', 'car-loan-calculator', 'fuel-cost-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="calc-top">
    <div class="seg" data-system role="radiogroup" aria-label="Units">
      <label><input type="radio" name="sys" value="metric" checked><span>Kilometers · L/100 km</span></label>
      <label><input type="radio" name="sys" value="imperial"><span>Miles · MPG (US)</span></label>
    </div>
    <div class="field" style="flex-direction:row;align-items:center;gap:10px"><label for="cur">Currency</label><select id="cur" class="select" data-currency style="width:auto"></select></div>
  </div>
  <div class="form-grid">
    <div class="field"><label for="price">Purchase price</label><div class="input"><input id="price" type="number" inputmode="decimal" min="0" step="any" value="30000"></div></div>
    <div class="field"><label for="resale">Expected resale value</label><div class="input"><input id="resale" type="number" inputmode="decimal" min="0" step="any" value="15000"></div>
      <span class="hint">Not sure? Use the <a href="/car-depreciation-calculator/">depreciation calculator</a>.</span></div>
    <div class="field"><label for="years">Years of ownership</label><div class="input"><input id="years" type="number" inputmode="numeric" min="1" step="1" value="5"><span class="unit">years</span></div></div>
    <div class="field"><label for="dist">Distance per year</label><div class="input"><input id="dist" type="number" inputmode="decimal" min="0" step="any" value="15000"><span class="unit" data-u="dist">km</span></div></div>
    <div class="field"><label for="eco">Fuel economy</label><div class="input"><input id="eco" type="number" inputmode="decimal" min="0" step="any" value="7"><span class="unit" data-u="eco">L/100 km</span></div></div>
    <div class="field"><label for="fuel">Fuel price</label><div class="input"><input id="fuel" type="number" inputmode="decimal" min="0" step="any" value="1.75"><span class="unit" data-u="fuel">per liter</span></div></div>
    <div class="field"><label for="ins">Insurance per year</label><div class="input"><input id="ins" type="number" inputmode="decimal" min="0" step="any" value="900"></div></div>
    <div class="field"><label for="maint">Maintenance & repairs per year</label><div class="input"><input id="maint" type="number" inputmode="decimal" min="0" step="any" value="700"></div></div>
    <div class="field"><label for="tires">Tires per year</label><div class="input"><input id="tires" type="number" inputmode="decimal" min="0" step="any" value="200"></div></div>
    <div class="field"><label for="tax">Road tax & registration per year</label><div class="input"><input id="tax" type="number" inputmode="decimal" min="0" step="any" value="250"></div></div>
    <div class="field"><label for="park">Parking, tolls & washing per year</label><div class="input"><input id="park" type="number" inputmode="decimal" min="0" step="any" value="400"></div></div>
    <div class="field"><label for="interest">Total loan interest</label><div class="input"><input id="interest" type="number" inputmode="decimal" min="0" step="any" value="0"></div>
      <span class="hint">From the <a href="/car-loan-calculator/">car loan calculator</a>. Use 0 if paying cash.</span></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">True cost per month</span><button type="button" class="btn" data-copy="out-mo">Copy</button></div>
    <div class="big" id="out-mo">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Per year</div><div class="v" id="out-yr">–</div></div>
      <div class="stat"><div class="k" id="k-per">Per km</div><div class="v" id="out-per">–</div></div>
      <div class="stat"><div class="k">Total over ownership</div><div class="v" id="out-tot">–</div></div>
    </div>
    <div class="bar" id="bar" aria-hidden="true"></div>
    <div class="legend" id="legend"></div>
  </div>
</form>`,
  script: `
var U={metric:{dist:'km',eco:'L/100 km',fuel:'per liter',per:'km'},imperial:{dist:'miles',eco:'MPG (US)',fuel:'per US gallon',per:'mile'}};
var DEF={metric:{dist:15000,eco:7,fuel:1.75},imperial:{dist:12000,eco:30,fuel:3.4}};
var COL=['#0b5cff','#00b3a4','#f59e0b','#ef4444','#8b5cf6','#64748b','#ec4899'];
var last=null;
function calc(){
  var s=document.querySelector('input[name=sys]:checked').value,u=U[s];
  if(s!==last){document.querySelectorAll('[data-u]').forEach(function(e){e.textContent=u[e.getAttribute('data-u')];});
    if(last!==null){var d=DEF[s];Object.keys(d).forEach(function(k){document.getElementById(k).value=d[k];});}
    document.getElementById('k-per').textContent='Per '+u.per;last=s;}
  var cur=document.getElementById('cur').value,g=function(id){return Math.max(0,DC.num(id)||0);};
  var yrs=Math.max(1,g('years')),dist=g('dist'),eco=g('eco');
  var fuelYr=eco>0?(s==='metric'?dist*eco/100:dist/eco)*g('fuel'):0;
  var parts=[['Depreciation',Math.max(0,g('price')-g('resale'))/yrs],['Fuel',fuelYr],['Insurance',g('ins')],['Maintenance',g('maint')],['Tires',g('tires')],['Tax & registration',g('tax')],['Parking & tolls',g('park')],['Loan interest',g('interest')/yrs]];
  var yr=parts.reduce(function(a,p){return a+p[1];},0);
  DC.set('out-mo',DC.money(yr/12,cur));DC.set('out-yr',DC.money(yr,cur));
  DC.set('out-per',dist>0?DC.money(yr/dist,cur):'–');DC.set('out-tot',DC.money(yr*yrs,cur));
  var bar='',leg='';parts.forEach(function(p,i){if(p[1]<=0||yr<=0)return;var c=COL[i%COL.length];bar+='<i style="width:'+(p[1]/yr*100)+'%;background:'+c+'"></i>';leg+='<span><b style="background:'+c+'"></b>'+p[0]+' '+DC.fmt(p[1]/yr*100,0)+'%</span>';});
  DC.set('bar',bar);DC.set('legend',leg);
}
var r=document.querySelector('input[name=sys][value='+DC.defaultSystem()+']');if(r)r.checked=true;
DC.bind('f',calc);`,
  content: `
<h2>What is the total cost of ownership?</h2>
<p>Total cost of ownership (TCO) is everything you spend to own and use a car over a period of time, divided into a yearly, monthly or per-distance figure. It is the fairest way to compare two cars, or to compare buying a car with leasing, car sharing or public transport.</p>
<code class="formula">Yearly cost = (price − resale value + loan interest) ÷ years + fuel + insurance + maintenance + tires + tax + parking</code>

<h2>The costs most people forget</h2>
<ul>
  <li><strong>Depreciation:</strong> often the largest single cost of a newer car, even though you never pay it as a bill. See how it is estimated in our <a href="/car-depreciation-calculator/">depreciation calculator</a>.</li>
  <li><strong>Tires:</strong> a set of good tires lasts roughly 40,000–60,000 km (25,000–40,000 miles). Divide the cost of a set by the years it will last.</li>
  <li><strong>Maintenance as the car ages:</strong> servicing costs usually rise after the warranty ends. Budget more for cars older than five years.</li>
  <li><strong>Finance interest:</strong> if you borrow, interest is part of the price of the car.</li>
  <li><strong>Parking and tolls:</strong> in big cities, a parking permit or garage can cost more than fuel.</li>
</ul>

<h2>Typical cost breakdown</h2>
<p>For a new mid-size car kept for five years, depreciation usually accounts for 30–45% of the total, fuel for 15–30% and insurance for 10–20%. For an older, cheaper car, depreciation shrinks while maintenance becomes a bigger share. The colored bar in the calculator shows your own breakdown so you can see where savings are possible.</p>

<h2>How to lower the cost of running a car</h2>
<ul>
  <li>Compare insurance quotes every year rather than auto-renewing.</li>
  <li>Choose a car with good fuel economy for the type of driving you do most. Our <a href="/fuel-cost-calculator/">fuel cost calculator</a> helps compare.</li>
  <li>Keep cars longer: depreciation per year falls over time.</li>
  <li>Follow the service schedule; skipped maintenance usually costs more later.</li>
  <li>Check whether an <a href="/ev-charging-cost-calculator/">electric car</a> would be cheaper to run for your annual distance.</li>
</ul>`,
  faq: [
    { q: 'How much does it cost to own a car per month?', a: 'It varies widely by country, car and distance driven. Enter your own numbers above; for a typical new mid-size car the total is often two to three times the fuel bill alone.' },
    { q: 'What is a good cost per kilometer or mile?', a: 'Lower is better, but it depends on local prices. The per-distance figure is most useful for comparing options, such as two cars or owning versus car sharing, in the same area.' },
    { q: 'Should I include the purchase price?', a: 'The calculator includes the part of the purchase price you do not get back (price minus resale value). That is the real cost of the car itself over the time you own it.' },
    { q: 'Is leasing cheaper than buying?', a: 'Sometimes. Add up all lease payments, fees and the costs that remain (fuel, insurance, tires) and compare the yearly total with the result here for buying.' },
  ],
};
