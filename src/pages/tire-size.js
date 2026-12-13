module.exports = {
  type: 'tool',
  slug: 'tire-size-calculator',
  order: 10,
  icon: 'tire',
  short: 'Tire Size Calculator',
  blurb: 'Compare sizes and speedometer error',
  h1: 'Tire Size Calculator & Comparison',
  title: 'Tire Size Calculator – Compare Tire Sizes & Speedometer Error',
  description: 'Compare two tire sizes side by side: diameter, width, sidewall, circumference, revolutions per mile and speedometer error. Works with sizes like 205/55R16.',
  intro: 'Enter your current tire size and the size you are considering. You will see the difference in diameter, the change in ground clearance and how far your speedometer will be off.',
  related: ['fuel-economy-converter', 'car-cost-of-ownership-calculator', 'fuel-cost-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))">
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="lbl" style="margin-bottom:6px">Current tire</legend>
      <div class="input"><input id="w1" type="number" inputmode="numeric" value="205" aria-label="Current width (mm)"><span class="unit">/</span><input id="a1" type="number" inputmode="numeric" value="55" aria-label="Current aspect ratio (%)"><span class="unit">R</span><input id="r1" type="number" inputmode="decimal" value="16" aria-label="Current rim diameter (inches)"></div>
      <span class="hint">Width (mm) / aspect ratio (%) R rim (inches)</span></fieldset>
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="lbl" style="margin-bottom:6px">New tire</legend>
      <div class="input"><input id="w2" type="number" inputmode="numeric" value="225" aria-label="New width (mm)"><span class="unit">/</span><input id="a2" type="number" inputmode="numeric" value="45" aria-label="New aspect ratio (%)"><span class="unit">R</span><input id="r2" type="number" inputmode="decimal" value="17" aria-label="New rim diameter (inches)"></div>
      <span class="hint">Example: 225/45R17</span></fieldset>
    <div class="field"><label for="spd">Speedometer reading</label>
      <div class="input"><input id="spd" type="number" inputmode="decimal" value="100"><select id="spdu" class="unit-sel" aria-label="Speed unit"><option>km/h</option><option>mph</option></select></div></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Diameter difference</span></div>
    <div class="big" id="out-diff">–</div>
    <p class="note" id="out-verdict" style="margin-top:4px"></p>
    <div class="table-wrap" style="max-height:none;background:var(--surface)"><table>
      <thead><tr><th></th><th>Current</th><th>New</th><th>Difference</th></tr></thead>
      <tbody id="cmp"></tbody></table></div>
    <p class="note" id="out-speed"></p>
  </div>
</form>`,
  script: `
function dims(w,a,r){var side=w*a/100,dia=r*25.4+2*side;return{w:w,side:side,dia:dia,rim:r*25.4,circ:Math.PI*dia,rpk:1e6/(Math.PI*dia),rpm:1609344/(Math.PI*dia)};}
function row(k,a,b,u,d){var diff=b-a,pct=a?diff/a*100:0;return '<tr><td>'+k+'</td><td>'+DC.fmt(a,d)+' '+u+'</td><td>'+DC.fmt(b,d)+' '+u+'</td><td>'+(diff>=0?'+':'')+DC.fmt(diff,d)+' ('+(pct>=0?'+':'')+DC.fmt(pct,1)+'%)</td></tr>';}
function calc(){
  var t1=dims(DC.num('w1'),DC.num('a1'),DC.num('r1')),t2=dims(DC.num('w2'),DC.num('a2'),DC.num('r2'));
  if(!(t1.dia>0&&t2.dia>0)){DC.set('out-diff','–');DC.set('cmp','');DC.set('out-verdict','Enter a valid tire size, for example 205/55R16.');DC.set('out-speed','');return;}
  var pct=(t2.dia-t1.dia)/t1.dia*100;
  DC.set('out-diff',(pct>=0?'+':'')+DC.fmt(pct,2)+'%');
  var a=Math.abs(pct),v;
  if(a<=1.5)v='<span style="color:var(--ok);font-weight:700">Within ±1.5%.</span> Generally a safe replacement size, provided it fits your wheels and load/speed rating.';
  else if(a<=3)v='<span class="warn" style="font-weight:700">Between 1.5% and 3%.</span> Often acceptable, but check clearance and that the speedometer stays legal.';
  else v='<span class="warn" style="font-weight:700">More than 3% difference.</span> Not recommended without checking with a tire specialist. It can affect ABS, stability control and gearing.';
  DC.set('out-verdict',v);
  DC.set('cmp',
    row('Overall diameter',t1.dia,t2.dia,'mm',1)+
    row('Diameter (inches)',t1.dia/25.4,t2.dia/25.4,'in',2)+
    row('Section width',t1.w,t2.w,'mm',0)+
    row('Sidewall height',t1.side,t2.side,'mm',1)+
    row('Circumference',t1.circ,t2.circ,'mm',0)+
    row('Revolutions per km',t1.rpk,t2.rpk,'',1)+
    row('Revolutions per mile',t1.rpm,t2.rpm,'',1)+
    row('Ground clearance change',0,(t2.dia-t1.dia)/2,'mm',1));
  var s=DC.num('spd'),u=document.getElementById('spdu').value;
  if(s>0){var real=s*t2.dia/t1.dia;DC.set('out-speed','When your speedometer shows <strong>'+DC.fmt(s,0)+' '+u+'</strong>, you will actually be traveling at about <strong>'+DC.fmt(real,1)+' '+u+'</strong>. '+(real>s?'Your speedometer will read low, so you will be going faster than it shows.':real<s?'Your speedometer will read high, so you will be going slower than it shows.':''));}
  else DC.set('out-speed','');
}
DC.bind('f',calc);`,
  content: `
<h2>How to read a tire size</h2>
<p>Look at the sidewall of your tire. You will see a code such as <code>205/55R16 91V</code>. Here is what each part means:</p>
<ul>
  <li><strong>205</strong> – section width in millimeters, measured from sidewall to sidewall.</li>
  <li><strong>55</strong> – aspect ratio: the sidewall height as a percentage of the width. 55% of 205 mm is 112.75 mm.</li>
  <li><strong>R</strong> – radial construction, used by almost every modern car tire.</li>
  <li><strong>16</strong> – the wheel (rim) diameter in inches.</li>
  <li><strong>91</strong> – load index (91 means up to 615 kg per tire).</li>
  <li><strong>V</strong> – speed rating (V means up to 240 km/h or 149 mph).</li>
</ul>
<p>Some tires start with a letter: <strong>P</strong> means passenger car (common in the US) and <strong>LT</strong> means light truck. The calculator works the same for all of them.</p>

<h2>Tire diameter formula</h2>
<code class="formula">Diameter (mm) = rim (in) × 25.4 + 2 × width (mm) × aspect ratio ÷ 100</code>
<p>For 205/55R16: 16 × 25.4 + 2 × 205 × 0.55 = 406.4 + 225.5 = <strong>631.9 mm</strong> (24.9 inches).</p>

<h2>Speedometer error after changing tire size</h2>
<p>Your speedometer counts how fast the wheels turn. A larger tire travels further per turn, so the car moves faster than the speedometer shows. A smaller tire has the opposite effect.</p>
<code class="formula">Real speed = shown speed × new diameter ÷ old diameter</code>
<p>Regulations in many regions (such as UNECE rules in Europe) allow a speedometer to read higher than the true speed but never lower. That is why fitting larger tires is the riskier direction: your car may end up traveling faster than displayed.</p>

<h2>Plus sizing: bigger wheels, same overall diameter</h2>
<p>"Plus one" or "plus two" sizing means fitting a wheel one or two inches larger while lowering the aspect ratio so the overall diameter stays nearly the same. For example, 205/55R16 → 225/45R17 → 225/40R18. The calculator shows how close each option is. Tire specialists usually recommend staying within about 3% of the original diameter, and many aim for under 1.5%.</p>
<p>Before changing sizes, also check:</p>
<ul>
  <li>The load index and speed rating are at least equal to the original.</li>
  <li>The tire fits inside the wheel arch at full steering lock and suspension compression.</li>
  <li>Your insurer and local laws accept the change. Some countries require approved sizes only.</li>
</ul>`,
  faq: [
    { q: 'Can I use a different tire size than the original?', a: 'Often yes, if the overall diameter stays within about 3%, the tire fits your wheel width, and the load index and speed rating are equal or higher. Your car\'s door sticker or manual usually lists approved alternative sizes.' },
    { q: 'Do bigger tires change fuel economy?', a: 'Wider and heavier tires usually increase fuel consumption slightly because of more rolling resistance and drag. A larger diameter also makes your trip meter under-read distance, so calculated MPG looks worse or better than it really is.' },
    { q: 'What does a 3% diameter difference mean in practice?', a: 'At a displayed 100 km/h (62 mph), you would really be going about 103 km/h (64 mph) with tires 3% larger. Your odometer would also record 3% less distance than you actually drive.' },
    { q: 'Is 225/45R17 the same size as 205/55R16?', a: 'Very close. 225/45R17 is 634.3 mm tall and 205/55R16 is 631.9 mm, a difference of only about 0.4%, which is why it is a popular plus-one upgrade.' },
  ],
};
