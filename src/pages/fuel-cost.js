module.exports = {
  type: 'tool',
  slug: 'fuel-cost-calculator',
  order: 1,
  icon: 'fuel',
  short: 'Fuel Cost Calculator',
  blurb: 'Trip cost from distance, economy and fuel price',
  h1: 'Fuel Cost Calculator',
  title: 'Fuel Cost Calculator – Trip Gas Cost in MPG or L/100 km',
  description: 'Free fuel cost calculator. See what a trip costs in gas or diesel using miles or km, MPG or L/100 km and any currency. Split the cost with passengers.',
  intro: 'Find out what a journey will cost in fuel. Works with miles or kilometers, MPG (US or UK) or L/100 km, and any currency. Add a return trip or split the cost with passengers.',
  related: ['fuel-economy-converter', 'ev-charging-cost-calculator', 'car-cost-of-ownership-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="calc-top">
    <div class="seg" data-system role="radiogroup" aria-label="Units">
      <label><input type="radio" name="sys" value="metric" checked><span>Kilometers · L/100 km</span></label>
      <label><input type="radio" name="sys" value="imperial"><span>Miles · MPG (US)</span></label>
      <label><input type="radio" name="sys" value="uk"><span>Miles · MPG (UK)</span></label>
    </div>
  </div>
  <div class="form-grid">
    <div class="field"><label for="dist">Trip distance</label>
      <div class="input"><input id="dist" type="number" inputmode="decimal" min="0" step="any" value="250"><span class="unit" data-u="dist">km</span></div></div>
    <div class="field"><label for="eco">Fuel economy</label>
      <div class="input"><input id="eco" type="number" inputmode="decimal" min="0" step="any" value="7"><span class="unit" data-u="eco">L/100 km</span></div></div>
    <div class="field"><label for="price">Fuel price</label>
      <div class="input"><input id="price" type="number" inputmode="decimal" min="0" step="any" value="1.75"><span class="unit" data-u="price">per liter</span></div></div>
    <div class="field"><label for="cur">Currency</label><select id="cur" class="select" data-currency></select></div>
    <div class="field"><label for="people">Split between</label>
      <div class="input"><input id="people" type="number" inputmode="numeric" min="1" step="1" value="1"><span class="unit">people</span></div></div>
    <div class="field"><span class="lbl">Trip type</span>
      <label class="check"><input id="ret" type="checkbox"> Return trip (double distance)</label></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Total fuel cost</span><button type="button" class="btn" data-copy="out-total">Copy</button></div>
    <div class="big" id="out-total">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Fuel needed</div><div class="v" id="out-fuel">–</div></div>
      <div class="stat"><div class="k">Cost per person</div><div class="v" id="out-pp">–</div></div>
      <div class="stat"><div class="k" id="k-unit">Cost per km</div><div class="v" id="out-unit">–</div></div>
      <div class="stat"><div class="k">Total distance</div><div class="v" id="out-dist">–</div></div>
    </div>
  </div>
</form>`,
  script: `
var U={metric:{dist:'km',eco:'L/100 km',price:'per liter',vol:'L',per:'km'},imperial:{dist:'miles',eco:'MPG (US)',price:'per US gallon',vol:'US gal',per:'mile'},uk:{dist:'miles',eco:'MPG (UK)',price:'per liter',vol:'L',per:'mile'}};
var DEF={metric:[250,7,1.75],imperial:[150,30,3.4],uk:[150,45,1.45]};
var last=null;
function sys(){return document.querySelector('input[name=sys]:checked').value;}
function calc(){
  var s=sys(),u=U[s];
  if(s!==last){
    document.querySelectorAll('[data-u]').forEach(function(e){e.textContent=u[e.getAttribute('data-u')];});
    if(last!==null){var d=DEF[s];['dist','eco','price'].forEach(function(id,i){document.getElementById(id).value=d[i];});}
    document.getElementById('k-unit').textContent='Cost per '+u.per;
    last=s;
  }
  var dist=DC.num('dist'),eco=DC.num('eco'),price=DC.num('price'),ppl=Math.max(1,Math.round(DC.num('people'))||1),cur=document.getElementById('cur').value;
  if(document.getElementById('ret').checked)dist*=2;
  var fuel;
  if(s==='metric')fuel=dist*eco/100;
  else if(s==='imperial')fuel=dist/eco;
  else fuel=dist/eco*4.54609; // UK gallons to liters, price is per liter
  var ok=dist>=0&&eco>0&&price>=0&&isFinite(fuel);
  var total=ok?fuel*price:NaN;
  DC.set('out-total',DC.money(total,cur));
  DC.set('out-fuel',ok?DC.fmt(fuel,1)+' '+u.vol:'–');
  DC.set('out-pp',DC.money(total/ppl,cur));
  DC.set('out-unit',ok&&dist>0?DC.money(total/dist,cur):'–');
  DC.set('out-dist',ok?DC.fmt(dist,0)+' '+u.dist:'–');
}
var r=document.querySelector('input[name=sys][value='+DC.defaultSystem()+']');if(r){r.checked=true;}
DC.bind('f',calc);`,
  content: `
<h2>How to calculate fuel cost for a trip</h2>
<p>Every fuel cost estimate needs three numbers: how far you will drive, how much fuel your car uses, and what you pay for fuel. The calculator converts these into the amount of fuel the trip needs and multiplies it by the price.</p>
<p>The formula depends on how your country measures fuel economy:</p>
<p><strong>L/100 km</strong> (Europe, Australia, most of Asia, Latin America and Africa):</p>
<code class="formula">Fuel cost = distance (km) × consumption (L/100 km) ÷ 100 × price per liter</code>
<p><strong>MPG (US)</strong> (United States):</p>
<code class="formula">Fuel cost = distance (miles) ÷ MPG × price per gallon</code>
<p><strong>MPG (UK)</strong> (United Kingdom): fuel is sold in liters but economy is quoted in imperial gallons, which hold 4.546 liters. A US gallon is smaller, 3.785 liters, so the same car shows a higher MPG figure in the UK than in the US.</p>
<code class="formula">Fuel cost = distance (miles) ÷ MPG × 4.546 × price per liter</code>

<h3>Worked example</h3>
<p>A 400 km trip in a car that uses 6.5 L/100 km, with petrol at 1.80 per liter: 400 × 6.5 ÷ 100 = 26 liters. 26 × 1.80 = <strong>46.80</strong> for the trip. Shared by three people, that is 15.60 each.</p>

<h2>Where to find your car's real fuel economy</h2>
<ul>
  <li><strong>Trip computer:</strong> most cars built after 2010 show average consumption on the dashboard. Reset it before a long drive for a realistic figure.</li>
  <li><strong>Brim-to-brim method:</strong> fill the tank, reset the trip meter, drive normally, then fill up again. Divide the fuel added by the distance driven. This is the most accurate number you can get.</li>
  <li><strong>Official ratings:</strong> EPA (US) and WLTP (EU/UK) figures are useful for comparing cars but are usually 10–20% better than what drivers get in daily use.</li>
</ul>

<h2>What changes real-world fuel consumption</h2>
<p>Your result is only as good as the consumption number you enter. These factors push it up or down:</p>
<ul>
  <li><strong>Speed:</strong> aerodynamic drag rises with the square of speed. Driving at 120 km/h (75 mph) instead of 100 km/h (62 mph) typically uses 15–25% more fuel.</li>
  <li><strong>Load and roof boxes:</strong> a roof box can add 10–20% at highway speeds. Extra weight matters most in city driving.</li>
  <li><strong>Tire pressure:</strong> under-inflated tires increase rolling resistance. Check pressures monthly and before long trips.</li>
  <li><strong>Air conditioning and cold weather:</strong> both raise consumption, especially on short journeys when the engine never fully warms up.</li>
  <li><strong>Traffic:</strong> stop-and-go driving can use far more fuel than a steady motorway cruise in the same car.</li>
</ul>
<p>For a cautious budget, add about 10% to the result for mountain roads, heavy traffic or a fully loaded car.</p>`,
  faq: [
    { q: 'How much fuel does a 100 km trip use?', a: 'Multiply your car\'s consumption by one. A car rated at 6 L/100 km uses about 6 liters for 100 km. In MPG terms, 100 km is 62.1 miles, so a 30 MPG (US) car uses about 2.07 US gallons.' },
    { q: 'Is the cost different for diesel and petrol (gasoline)?', a: 'The method is the same. Enter the price and consumption for your fuel. Diesel cars often use 15–25% less fuel by volume, but diesel can cost more per liter, so compare both numbers.' },
    { q: 'Why is UK MPG higher than US MPG for the same car?', a: 'A UK (imperial) gallon is 4.546 liters and a US gallon is 3.785 liters. Because the UK gallon is about 20% bigger, the car travels further on it, so the MPG number is about 20% higher.' },
    { q: 'How do I split fuel costs fairly with passengers?', a: 'Enter the number of people sharing in the "Split between" box, including the driver. Some groups also add a share of tolls, parking and wear on the car, which the fuel cost does not include.' },
    { q: 'Does this calculator store my data?', a: 'No. All calculations run in your browser. Only your unit and currency choices are remembered on your own device for convenience.' },
  ],
};
