module.exports = {
  type: 'tool',
  slug: 'fuel-economy-converter',
  order: 2,
  icon: 'gauge',
  short: 'Fuel Economy Converter',
  blurb: 'MPG (US/UK) ↔ L/100 km ↔ km/L',
  h1: 'Fuel Economy Converter: MPG to L/100 km',
  title: 'MPG to L/100 km Converter – US & UK MPG, km/L',
  description: 'Convert fuel economy instantly between MPG (US), MPG (UK), L/100 km, km/L and miles per liter. Includes a conversion table and the exact formulas.',
  intro: 'Type a value in any box and the others update instantly. Useful when comparing cars from different countries, reading foreign reviews or importing a vehicle.',
  related: ['fuel-cost-calculator', 'ev-charging-cost-calculator', 'tire-size-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="form-grid">
    <div class="field"><label for="mpgus">Miles per gallon (US)</label>
      <div class="input"><input id="mpgus" type="number" inputmode="decimal" min="0" step="any" value="30"><span class="unit">MPG US</span></div></div>
    <div class="field"><label for="mpguk">Miles per gallon (UK)</label>
      <div class="input"><input id="mpguk" type="number" inputmode="decimal" min="0" step="any"><span class="unit">MPG UK</span></div></div>
    <div class="field"><label for="l100">Liters per 100 km</label>
      <div class="input"><input id="l100" type="number" inputmode="decimal" min="0" step="any"><span class="unit">L/100 km</span></div></div>
    <div class="field"><label for="kml">Kilometers per liter</label>
      <div class="input"><input id="kml" type="number" inputmode="decimal" min="0" step="any"><span class="unit">km/L</span></div></div>
    <div class="field"><label for="mpl">Miles per liter</label>
      <div class="input"><input id="mpl" type="number" inputmode="decimal" min="0" step="any"><span class="unit">mi/L</span></div></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Rating</span></div>
    <div class="big" id="out-rate" style="font-size:1.6rem">–</div>
    <p class="note" id="out-note"></p>
  </div>
</form>`,
  script: `
var KM_MI=1.609344,L_USG=3.785411784,L_UKG=4.54609;
// everything goes through km/L
var to={mpgus:function(v){return v*KM_MI/L_USG;},mpguk:function(v){return v*KM_MI/L_UKG;},l100:function(v){return 100/v;},kml:function(v){return v;},mpl:function(v){return v*KM_MI;}};
var from={mpgus:function(k){return k*L_USG/KM_MI;},mpguk:function(k){return k*L_UKG/KM_MI;},l100:function(k){return 100/k;},kml:function(k){return k;},mpl:function(k){return k/KM_MI;}};
var ids=Object.keys(to);
function update(src){
  var v=DC.num(src);
  if(!(v>0)){ids.forEach(function(id){if(id!==src)document.getElementById(id).value='';});DC.set('out-rate','–');DC.set('out-note','');return;}
  var k=to[src](v);
  ids.forEach(function(id){if(id!==src)document.getElementById(id).value=+from[id](k).toFixed(2);});
  var l=100/k,r;
  if(l<4)r='Excellent (hybrid-level efficiency)';else if(l<6)r='Very good';else if(l<8)r='Average for a modern car';else if(l<11)r='Below average (SUV, older or larger car)';else r='Poor (large SUV, truck or performance car)';
  DC.set('out-rate',r);
  DC.set('out-note','That is '+DC.fmt(l,2)+' L/100 km. Fuel for 1,000 km: '+DC.fmt(l*10,0)+' liters. Fuel for 1,000 miles: '+DC.fmt(1000/from.mpgus(k),1)+' US gallons.');
}
ids.forEach(function(id){document.getElementById(id).addEventListener('input',function(){update(id);});});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();});
update('mpgus');
// build table
var rows='';[10,15,20,25,30,35,40,45,50,60].forEach(function(m){var k=to.mpgus(m);rows+='<tr><td>'+m+'</td><td>'+from.mpguk(k).toFixed(1)+'</td><td>'+(100/k).toFixed(1)+'</td><td>'+k.toFixed(1)+'</td></tr>';});
var t=document.getElementById('conv-table');if(t)t.innerHTML=rows;`,
  content: `
<h2>Fuel economy conversion formulas</h2>
<p>MPG measures distance per unit of fuel (higher is better). L/100 km measures fuel per unit of distance (lower is better). Because one is the inverse of the other, you cannot convert them with a simple multiplication. Use these formulas:</p>
<code class="formula">L/100 km = 235.215 ÷ MPG (US)</code>
<code class="formula">L/100 km = 282.481 ÷ MPG (UK)</code>
<code class="formula">MPG (UK) = MPG (US) × 1.20095</code>
<code class="formula">km/L = 100 ÷ L/100 km</code>
<p>The constants come from the definitions: 1 mile = 1.609344 km, 1 US gallon = 3.785411784 liters and 1 imperial (UK) gallon = 4.54609 liters.</p>

<h2>Quick conversion table</h2>
<div class="table-wrap" style="max-height:none"><table><thead><tr><th>MPG (US)</th><th>MPG (UK)</th><th>L/100 km</th><th>km/L</th></tr></thead><tbody id="conv-table"></tbody></table></div>

<h2>Which countries use which unit?</h2>
<ul>
  <li><strong>MPG (US gallons):</strong> United States.</li>
  <li><strong>MPG (imperial gallons):</strong> United Kingdom. Fuel is sold by the liter, but economy is still advertised in imperial MPG.</li>
  <li><strong>L/100 km:</strong> European Union, Canada (official figures), Australia, New Zealand, South Africa, China and many others.</li>
  <li><strong>km/L:</strong> Japan, India, Brazil, Mexico, Indonesia, the Philippines and much of Latin America and Southeast Asia.</li>
</ul>

<h2>Why L/100 km is better for comparing cars</h2>
<p>MPG can be misleading. Improving a car from 10 to 20 MPG saves far more fuel than improving another from 30 to 40 MPG, even though both gain 10 MPG. Over 10,000 miles, the first change saves 500 gallons while the second saves only 83. L/100 km makes this obvious because fuel used scales directly with the number: going from 23.5 to 11.8 L/100 km halves your fuel use.</p>
<p>When you compare two cars, convert both figures to L/100 km (or gallons per 100 miles) first. Then the difference in fuel bills is simply proportional to the difference in numbers.</p>`,
  faq: [
    { q: 'How do I convert 30 MPG to L/100 km?', a: 'Divide 235.215 by 30. 30 MPG (US) equals 7.84 L/100 km. 30 MPG (UK) equals 9.42 L/100 km.' },
    { q: 'What is a good fuel economy in L/100 km?', a: 'For a modern petrol car, under 6 L/100 km is very good and 6–8 is average. Hybrids often reach 4–5 L/100 km. Large SUVs and pickups usually use 10 or more.' },
    { q: 'Is km/L the same as L/100 km?', a: 'No, they are inverses. 20 km/L means the car goes 20 km on one liter, which equals 5 L/100 km. Divide 100 by either number to get the other.' },
    { q: 'Why does my UK car show a different MPG than the US version?', a: 'The UK uses the imperial gallon (4.546 L) and the US uses a smaller gallon (3.785 L). The same car shows about 20% higher MPG in the UK. Test cycles (WLTP vs EPA) also differ.' },
  ],
};
