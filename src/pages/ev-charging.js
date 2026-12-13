module.exports = {
  type: 'tool',
  slug: 'ev-charging-cost-calculator',
  order: 5,
  icon: 'bolt',
  short: 'EV Charging Cost Calculator',
  blurb: 'Cost per charge, per km and vs. gasoline',
  h1: 'EV Charging Cost Calculator',
  title: 'EV Charging Cost Calculator – Cost per Charge, per Mile & vs Gas',
  description: 'Calculate the cost to charge an electric car at home or in public: cost per charge, per km or mile, charging time and savings versus a petrol car.',
  intro: 'Work out the cost of charging your electric vehicle and compare it with running a petrol or diesel car. Includes charging losses, which many calculators ignore.',
  related: ['fuel-cost-calculator', 'car-cost-of-ownership-calculator', 'fuel-economy-converter'],
  toolHtml: `
<form id="f" novalidate>
  <div class="calc-top">
    <div class="seg" data-system role="radiogroup" aria-label="Units">
      <label><input type="radio" name="sys" value="metric" checked><span>Kilometers</span></label>
      <label><input type="radio" name="sys" value="imperial"><span>Miles</span></label>
    </div>
  </div>
  <div class="form-grid">
    <div class="field"><label for="bat">Battery capacity (usable)</label>
      <div class="input"><input id="bat" type="number" inputmode="decimal" min="0" step="any" value="60"><span class="unit">kWh</span></div></div>
    <div class="field"><label for="from">Charge from</label>
      <div class="input"><input id="from" type="number" inputmode="numeric" min="0" max="100" value="20"><span class="unit">%</span></div></div>
    <div class="field"><label for="to">Charge to</label>
      <div class="input"><input id="to" type="number" inputmode="numeric" min="0" max="100" value="80"><span class="unit">%</span></div></div>
    <div class="field"><label for="price">Electricity price</label>
      <div class="input"><input id="price" type="number" inputmode="decimal" min="0" step="any" value="0.25"><span class="unit">per kWh</span></div></div>
    <div class="field"><label for="cur">Currency</label><select id="cur" class="select" data-currency></select></div>
    <div class="field"><label for="eff">Efficiency</label>
      <div class="input"><input id="eff" type="number" inputmode="decimal" min="0" step="any" value="17"><span class="unit" data-u="eff">kWh/100 km</span></div></div>
    <div class="field"><label for="pwr">Charger power</label>
      <select id="pwr" class="select"><option value="2.3">2.3 kW – household socket</option><option value="7.4" selected>7.4 kW – home wallbox</option><option value="11">11 kW – AC (3-phase)</option><option value="22">22 kW – AC public</option><option value="50">50 kW – DC fast</option><option value="150">150 kW – DC rapid</option></select></div>
    <div class="field"><label for="loss">Charging losses</label>
      <div class="input"><input id="loss" type="number" inputmode="decimal" min="0" max="50" step="any" value="10"><span class="unit">%</span></div>
      <span class="hint">Typical: 10–15% on AC, 5–10% on DC.</span></div>
  </div>
  <h3 style="margin:22px 0 10px;font-size:1rem">Compare with a petrol / diesel car (optional)</h3>
  <div class="form-grid">
    <div class="field"><label for="ice">Fuel economy</label>
      <div class="input"><input id="ice" type="number" inputmode="decimal" min="0" step="any" value="7"><span class="unit" data-u="ice">L/100 km</span></div></div>
    <div class="field"><label for="fuel">Fuel price</label>
      <div class="input"><input id="fuel" type="number" inputmode="decimal" min="0" step="any" value="1.75"><span class="unit" data-u="fuel">per liter</span></div></div>
    <div class="field"><label for="year">Distance per year</label>
      <div class="input"><input id="year" type="number" inputmode="decimal" min="0" step="any" value="15000"><span class="unit" data-u="dist">km</span></div></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Cost of this charge</span><button type="button" class="btn" data-copy="out-cost">Copy</button></div>
    <div class="big" id="out-cost">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Energy from grid</div><div class="v" id="out-kwh">–</div></div>
      <div class="stat"><div class="k">Charging time</div><div class="v" id="out-time">–</div></div>
      <div class="stat"><div class="k">Range added</div><div class="v" id="out-range">–</div></div>
      <div class="stat"><div class="k" id="k-per">EV cost per 100 km</div><div class="v" id="out-per">–</div></div>
      <div class="stat"><div class="k" id="k-ice">Petrol cost per 100 km</div><div class="v" id="out-iceper">–</div></div>
      <div class="stat"><div class="k">Yearly saving with EV</div><div class="v" id="out-save">–</div></div>
    </div>
    <p class="note">Charging time is an estimate. DC fast charging slows down above about 80%, so real times from 80–100% are longer.</p>
  </div>
</form>`,
  script: `
var U={metric:{eff:'kWh/100 km',ice:'L/100 km',fuel:'per liter',dist:'km',per:'100 km'},imperial:{eff:'kWh/100 mi',ice:'MPG (US)',fuel:'per US gallon',dist:'miles',per:'100 miles'}};
var DEF={metric:{eff:17,ice:7,fuel:1.75,year:15000},imperial:{eff:30,ice:30,fuel:3.4,year:12000}};
var last=null;
function calc(){
  var s=document.querySelector('input[name=sys]:checked').value,u=U[s];
  if(s!==last){document.querySelectorAll('[data-u]').forEach(function(e){e.textContent=u[e.getAttribute('data-u')];});
    if(last!==null){var d=DEF[s];Object.keys(d).forEach(function(k){document.getElementById(k).value=d[k];});}
    document.getElementById('k-per').textContent='EV cost per '+u.per;document.getElementById('k-ice').textContent='Fuel car cost per '+u.per;last=s;}
  var cur=document.getElementById('cur').value;
  var bat=DC.num('bat'),f=DC.num('from'),t=DC.num('to'),p=DC.num('price'),eff=DC.num('eff'),pwr=+document.getElementById('pwr').value,loss=(DC.num('loss')||0)/100;
  var into=bat*Math.max(0,Math.min(100,t)-Math.max(0,f))/100;
  var grid=into/(1-loss);
  var cost=grid*p;
  DC.set('out-cost',DC.money(cost,cur));
  DC.set('out-kwh',isFinite(grid)?DC.fmt(grid,1)+' kWh':'–');
  var h=grid/pwr;DC.set('out-time',isFinite(h)?(h<1?Math.round(h*60)+' min':Math.floor(h)+' h '+Math.round(h%1*60)+' min'):'–');
  DC.set('out-range',eff>0?DC.fmt(into/eff*100,0)+' '+u.dist:'–');
  var evper=eff>0?eff/(1-loss)*p:NaN;
  DC.set('out-per',DC.money(evper,cur));
  var ice=DC.num('ice'),fp=DC.num('fuel'),yr=DC.num('year');
  var iceper=ice>0&&fp>=0?(s==='metric'?ice*fp:100/ice*fp):NaN;
  DC.set('out-iceper',DC.money(iceper,cur));
  var save=(iceper-evper)*yr/100;
  DC.set('out-save',isFinite(save)?(save<0?'<span class="warn">'+DC.money(save,cur)+'</span>':DC.money(save,cur)):'–');
}
var r=document.querySelector('input[name=sys][value='+DC.defaultSystem()+']');if(r)r.checked=true;
DC.bind('f',calc);`,
  content: `
<h2>How much does it cost to charge an electric car?</h2>
<p>The cost of a charge is the energy you put into the battery, plus the energy lost while charging, multiplied by your electricity price:</p>
<code class="formula">Cost = battery (kWh) × (target % − start %) ÷ (1 − losses) × price per kWh</code>
<p>For example, charging a 60 kWh battery from 20% to 80% adds 36 kWh. With 10% losses, about 40 kWh comes from the grid. At 0.25 per kWh, the charge costs <strong>10.00</strong>.</p>

<h3>Why charging losses matter</h3>
<p>Not all the electricity you pay for reaches the battery. Some is turned into heat in the charger, cables and battery, and some powers the car's cooling system while it charges. Studies of real cars usually measure losses of 10–15% on slow AC charging and somewhat less on DC fast charging. Ignoring losses makes an EV look cheaper to run than it really is.</p>

<h2>Home charging vs. public charging</h2>
<ul>
  <li><strong>Home charging</strong> is almost always the cheapest option, especially on a time-of-use or off-peak tariff designed for EVs.</li>
  <li><strong>Public AC chargers</strong> (7–22 kW) at supermarkets, car parks and workplaces are often moderately priced, and some are free.</li>
  <li><strong>DC fast and rapid chargers</strong> (50–350 kW) are convenient on road trips but can cost two to four times more per kWh than home electricity. Some networks also charge a session fee or per-minute fees.</li>
</ul>
<p>Enter the price for each option above to see how much your mix of home and public charging changes the cost per kilometer or mile.</p>

<h2>Typical EV efficiency</h2>
<p>Efficiency is the electric equivalent of fuel economy. Small cars may use 13–15 kWh/100 km (21–24 kWh/100 mi), mid-size models 15–19 kWh/100 km, and large SUVs or pickups 20–28 kWh/100 km or more. Efficiency gets worse in cold weather, at high motorway speeds and with heavy use of heating. Your car's trip computer shows your real average.</p>

<h2>Charging time</h2>
<code class="formula">Time (hours) ≈ energy from grid (kWh) ÷ charger power (kW)</code>
<p>The car can only charge as fast as the slowest part of the chain: the charger, the cable, or the car's onboard charger (for AC) and battery (for DC). Many cars accept only 7.4 or 11 kW on AC, even when plugged into a 22 kW post.</p>`,
  faq: [
    { q: 'Is it cheaper to charge an EV than to fill a petrol car?', a: 'In most countries, yes, when you charge mainly at home. Fast public charging can be close to petrol prices. Enter your own prices in the comparison section to see your actual saving.' },
    { q: 'Should I charge to 100% every time?', a: 'Most manufacturers recommend charging to around 80% for daily use and to 100% only before long trips, because it reduces battery wear. Check your car\'s manual, as some battery types (such as LFP) are fine at 100%.' },
    { q: 'How do I find my electricity price per kWh?', a: 'Look at your electricity bill. Divide the energy cost by the kWh used, or use the unit rate listed on your tariff. Include taxes for an accurate result.' },
    { q: 'What is usable battery capacity?', a: 'Batteries keep a hidden buffer to protect their life. Usable capacity is the part you can actually use, and it is usually a few kWh less than the gross figure in adverts.' },
  ],
};
