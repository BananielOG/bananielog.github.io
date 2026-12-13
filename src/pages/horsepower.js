module.exports = {
  type: 'tool',
  slug: 'horsepower-converter',
  order: 12,
  icon: 'engine',
  short: 'Horsepower & Torque Converter',
  blurb: 'hp ↔ kW ↔ PS, Nm ↔ lb-ft',
  h1: 'Horsepower, kW and Torque Converter',
  title: 'Horsepower to kW Converter – hp, PS, kW, Nm & lb-ft',
  description: 'Convert engine power between hp, bhp, PS and kW, and torque between Nm, lb-ft and kgm. Also calculate horsepower from torque and rpm.',
  intro: 'Car specifications use different units in different countries. Type in any box to convert power and torque instantly, or work out horsepower from a torque figure and engine speed.',
  related: ['fuel-economy-converter', 'tire-size-calculator', 'mpg-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <h3 style="margin:0 0 10px;font-size:1rem">Power</h3>
  <div class="form-grid">
    <div class="field"><label for="hp">Horsepower (hp / bhp)</label><div class="input"><input id="hp" type="number" inputmode="decimal" min="0" step="any" value="150"><span class="unit">hp</span></div></div>
    <div class="field"><label for="ps">Metric horsepower (PS / CV)</label><div class="input"><input id="ps" type="number" inputmode="decimal" min="0" step="any"><span class="unit">PS</span></div></div>
    <div class="field"><label for="kw">Kilowatts</label><div class="input"><input id="kw" type="number" inputmode="decimal" min="0" step="any"><span class="unit">kW</span></div></div>
  </div>
  <h3 style="margin:22px 0 10px;font-size:1rem">Torque</h3>
  <div class="form-grid">
    <div class="field"><label for="nm">Newton meters</label><div class="input"><input id="nm" type="number" inputmode="decimal" min="0" step="any" value="250"><span class="unit">Nm</span></div></div>
    <div class="field"><label for="lbft">Pound-feet</label><div class="input"><input id="lbft" type="number" inputmode="decimal" min="0" step="any"><span class="unit">lb-ft</span></div></div>
    <div class="field"><label for="kgm">Kilogram-meters</label><div class="input"><input id="kgm" type="number" inputmode="decimal" min="0" step="any"><span class="unit">kgm</span></div></div>
  </div>
  <h3 style="margin:22px 0 10px;font-size:1rem">Horsepower from torque and rpm</h3>
  <div class="form-grid">
    <div class="field"><label for="tq">Torque</label><div class="input"><input id="tq" type="number" inputmode="decimal" min="0" step="any" value="300"><select id="tqu" class="unit-sel" aria-label="Torque unit"><option value="nm">Nm</option><option value="lbft">lb-ft</option></select></div></div>
    <div class="field"><label for="rpm">Engine speed</label><div class="input"><input id="rpm" type="number" inputmode="decimal" min="0" step="any" value="4500"><span class="unit">rpm</span></div></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Power at that rpm</span><button type="button" class="btn" data-copy="out-p">Copy</button></div>
    <div class="big" id="out-p">–</div>
    <p class="note" id="out-p2"></p>
  </div>
</form>`,
  script: `
var HP=0.745699872,PS=0.73549875,LBFT=1.3558179483,KGM=9.80665;
var P={hp:function(v){return v*HP;},ps:function(v){return v*PS;},kw:function(v){return v;}},Pi={hp:function(k){return k/HP;},ps:function(k){return k/PS;},kw:function(k){return k;}};
var T={nm:function(v){return v;},lbft:function(v){return v*LBFT;},kgm:function(v){return v*KGM;}},Ti={nm:function(n){return n;},lbft:function(n){return n/LBFT;},kgm:function(n){return n/KGM;}};
function link(map,inv,src){var v=DC.num(src);Object.keys(map).forEach(function(id){if(id===src)return;document.getElementById(id).value=v>0?+inv[id](map[src](v)).toFixed(2):'';});}
Object.keys(P).forEach(function(id){document.getElementById(id).addEventListener('input',function(){link(P,Pi,id);});});
Object.keys(T).forEach(function(id){document.getElementById(id).addEventListener('input',function(){link(T,Ti,id);});});
link(P,Pi,'hp');link(T,Ti,'nm');
function calc(){var t=DC.num('tq'),rpm=DC.num('rpm'),nm=document.getElementById('tqu').value==='nm'?t:t*LBFT;
  if(!(nm>0&&rpm>0)){DC.set('out-p','–');DC.set('out-p2','');return;}
  var kw=nm*rpm*2*Math.PI/60/1000;
  DC.set('out-p',DC.fmt(kw/HP,0)+' hp');DC.set('out-p2','= '+DC.fmt(kw,1)+' kW = '+DC.fmt(kw/PS,0)+' PS');}
['tq','tqu','rpm'].forEach(function(id){document.getElementById(id).addEventListener('input',calc);document.getElementById(id).addEventListener('change',calc);});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();});
calc();`,
  content: `
<h2>Power units explained</h2>
<ul>
  <li><strong>hp (mechanical horsepower)</strong>, also written bhp: used in the US and UK. 1 hp = 745.7 watts.</li>
  <li><strong>PS</strong> (Pferdestärke), also called CV, ch or pk: the metric horsepower used in much of Europe, Latin America and Asia. 1 PS = 735.5 watts, so 1 PS is about 1.4% less than 1 hp.</li>
  <li><strong>kW (kilowatt)</strong>: the official SI unit and the one used on registration documents in the EU, Australia and many other countries, and for every electric car.</li>
</ul>
<code class="formula">kW = hp × 0.7457 &nbsp;&nbsp;|&nbsp;&nbsp; kW = PS × 0.7355 &nbsp;&nbsp;|&nbsp;&nbsp; hp = PS × 0.9863</code>

<h2>Torque units</h2>
<code class="formula">1 lb-ft = 1.3558 Nm &nbsp;&nbsp;|&nbsp;&nbsp; 1 kgm = 9.80665 Nm</code>
<p>Torque is the twisting force the engine produces. Power is torque multiplied by how fast the engine turns, which is why an engine's peak power arrives at higher rpm than its peak torque.</p>

<h2>Horsepower from torque and rpm</h2>
<code class="formula">hp = torque (lb-ft) × rpm ÷ 5,252</code>
<code class="formula">kW = torque (Nm) × rpm ÷ 9,549</code>
<p>This is why torque and horsepower curves cross at 5,252 rpm when plotted in lb-ft and hp. Example: 300 Nm at 4,500 rpm gives 300 × 4,500 ÷ 9,549 = 141.4 kW, or about 190 hp.</p>

<h2>Why the same car has different power figures</h2>
<p>A car advertised with 150 PS in Germany is listed as 148 hp in the UK and 110 kW on its registration papers. They are the same engine. Differences can also come from measurement standards: older US "gross" ratings were measured without accessories and were higher than today's "net" figures (SAE J1349). Power measured on a dynamometer at the wheels ("whp") is lower again because of drivetrain losses, typically 10–20%.</p>`,
  faq: [
    { q: 'How many kW is 100 hp?', a: '100 mechanical horsepower is 74.6 kW. 100 PS (metric horsepower) is 73.5 kW.' },
    { q: 'Is bhp the same as hp?', a: 'In everyday car specifications, yes. "Brake horsepower" refers to power measured at the engine crankshaft and uses the same 745.7-watt unit as mechanical horsepower.' },
    { q: 'What is CV in a car specification?', a: 'CV (caballos de vapor or cavalli vapore) is the Spanish and Italian name for metric horsepower, the same as PS. 1 CV = 0.7355 kW.' },
  ],
};
