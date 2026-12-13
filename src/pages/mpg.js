module.exports = {
  type: 'tool',
  slug: 'mpg-calculator',
  order: 2,
  icon: 'drop',
  short: 'MPG Calculator',
  blurb: 'Your real fuel economy from a fill-up',
  h1: 'MPG Calculator: Work Out Your Real Fuel Economy',
  title: 'MPG Calculator – Real Gas Mileage & L/100 km From a Fill-Up',
  description: 'Calculate your car\'s real fuel economy from distance driven and fuel used. Get MPG (US and UK), L/100 km and km/L, plus your cost per mile or km.',
  intro: 'Fill your tank, drive, fill up again, then enter the distance and the fuel you added. You get your real fuel economy in every common unit, which is usually different from the official rating.',
  related: ['fuel-economy-converter', 'fuel-cost-calculator', 'car-cost-of-ownership-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="form-grid">
    <div class="field"><label for="dist">Distance driven</label>
      <div class="input"><input id="dist" type="number" inputmode="decimal" min="0" step="any" value="520"><select id="du" class="unit-sel" aria-label="Distance unit"><option value="km">km</option><option value="mi">miles</option></select></div></div>
    <div class="field"><label for="fuel">Fuel added</label>
      <div class="input"><input id="fuel" type="number" inputmode="decimal" min="0" step="any" value="38.5"><select id="fu" class="unit-sel" aria-label="Fuel unit"><option value="l">liters</option><option value="usg">US gallons</option><option value="ukg">UK gallons</option></select></div></div>
    <div class="field"><label for="paid">Total paid (optional)</label>
      <div class="input"><input id="paid" type="number" inputmode="decimal" min="0" step="any" value="67"></div></div>
    <div class="field"><label for="cur">Currency</label><select id="cur" class="select" data-currency></select></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Your fuel economy</span><button type="button" class="btn" data-copy="out-main">Copy</button></div>
    <div class="big" id="out-main">–</div>
    <div class="stats">
      <div class="stat"><div class="k">MPG (US)</div><div class="v" id="o-mpgus">–</div></div>
      <div class="stat"><div class="k">MPG (UK)</div><div class="v" id="o-mpguk">–</div></div>
      <div class="stat"><div class="k">L/100 km</div><div class="v" id="o-l100">–</div></div>
      <div class="stat"><div class="k">km/L</div><div class="v" id="o-kml">–</div></div>
      <div class="stat"><div class="k">Cost per km</div><div class="v" id="o-pkm">–</div></div>
      <div class="stat"><div class="k">Cost per mile</div><div class="v" id="o-pmi">–</div></div>
    </div>
  </div>
</form>`,
  script: `
var KM=1.609344,USG=3.785411784,UKG=4.54609;
document.getElementById('du').value=DC.defaultSystem()==='imperial'?'mi':'km';
document.getElementById('fu').value=DC.defaultSystem()==='imperial'?'usg':'l';
if(DC.defaultSystem()==='imperial'){document.getElementById('dist').value=320;document.getElementById('fuel').value=10.5;document.getElementById('paid').value=36;}
function calc(){
  var d=DC.num('dist'),f=DC.num('fuel'),du=document.getElementById('du').value,fu=document.getElementById('fu').value,cur=document.getElementById('cur').value,paid=DC.num('paid');
  var km=du==='km'?d:d*KM,l=fu==='l'?f:fu==='usg'?f*USG:f*UKG;
  if(!(km>0&&l>0)){['out-main','o-mpgus','o-mpguk','o-l100','o-kml','o-pkm','o-pmi'].forEach(function(id){DC.set(id,'–');});return;}
  var l100=l/km*100,kml=km/l,mpgus=(km/KM)/(l/USG),mpguk=(km/KM)/(l/UKG);
  DC.set('o-mpgus',DC.fmt(mpgus,1));DC.set('o-mpguk',DC.fmt(mpguk,1));DC.set('o-l100',DC.fmt(l100,2));DC.set('o-kml',DC.fmt(kml,2));
  DC.set('out-main',fu==='usg'?DC.fmt(mpgus,1)+' MPG':fu==='ukg'?DC.fmt(mpguk,1)+' MPG (UK)':DC.fmt(l100,2)+' L/100 km');
  DC.set('o-pkm',paid>0?DC.money(paid/km,cur):'–');DC.set('o-pmi',paid>0?DC.money(paid/(km/KM),cur):'–');
}
DC.bind('f',calc);`,
  content: `
<h2>How to measure your real MPG (the brim-to-brim method)</h2>
<ol>
  <li>Fill the tank until the pump clicks off the first time. Do not top up.</li>
  <li>Reset your trip meter to zero, or write down the odometer reading.</li>
  <li>Drive as you normally would. A full tank gives the most accurate result.</li>
  <li>Fill up again at the same pump if possible, stopping at the first click.</li>
  <li>Enter the distance from the trip meter and the fuel added (shown on the pump or receipt) above.</li>
</ol>
<p>Repeat this over two or three tanks and average the results. Pumps shut off at slightly different levels, so one tank can be a few percent off.</p>

<h2>Formulas</h2>
<code class="formula">MPG = miles driven ÷ gallons used</code>
<code class="formula">L/100 km = liters used ÷ km driven × 100</code>
<code class="formula">km/L = km driven ÷ liters used</code>
<p>Example: 520 km on 38.5 liters is 38.5 ÷ 520 × 100 = <strong>7.40 L/100 km</strong>, which equals 13.5 km/L, 31.8 MPG (US) or 38.2 MPG (UK).</p>

<h2>Why your real MPG is lower than the official figure</h2>
<p>Official ratings (EPA in the US, WLTP in Europe and many other regions) come from standard laboratory tests. They are useful for comparing cars, but daily driving is usually 10–25% less efficient. Common reasons:</p>
<ul>
  <li>Short trips where the engine never reaches its best temperature.</li>
  <li>High motorway speeds, strong acceleration and heavy traffic.</li>
  <li>Cold weather, winter fuel blends and heating or air conditioning.</li>
  <li>Low tire pressure, roof racks and extra load.</li>
</ul>
<h2>Is your trip computer accurate?</h2>
<p>Dashboard fuel readouts are often optimistic by 2–8%. Comparing them with a brim-to-brim measurement tells you how far off your car's display is. If the difference suddenly grows, it can be an early sign of a problem such as a sticking brake, a faulty sensor or under-inflated tires.</p>`,
  faq: [
    { q: 'What is a good MPG?', a: 'For a modern petrol car, 30–40 MPG (US) or 6–8 L/100 km is typical. Hybrids often achieve 45–55 MPG (US), around 4.5 L/100 km. Large SUVs and pickups are usually below 25 MPG (US).' },
    { q: 'Can I calculate MPG without filling the tank?', a: 'Yes, if you know exactly how much fuel was used, for example from a fuel log app or a jerry can. The fill-up method is the most reliable because the pump measures the fuel precisely.' },
    { q: 'Why does my MPG change between summer and winter?', a: 'Cold engines, thicker oil, winter fuel blends and heating all increase consumption. A drop of 10–20% in winter is common, and even larger for short trips.' },
  ],
};
