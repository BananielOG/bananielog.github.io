module.exports = {
  type: 'tool',
  slug: 'driving-time-calculator',
  order: 11,
  icon: 'clock',
  short: 'Driving Time Calculator',
  blurb: 'Trip duration and arrival time with breaks',
  h1: 'Driving Time Calculator with Breaks',
  title: 'Driving Time Calculator – Trip Duration, Breaks & Arrival Time',
  description: 'Work out how long a drive will take from distance and average speed, including rest breaks, and see your arrival time. Works in km/h or mph.',
  intro: 'Plan a road trip realistically. Enter the distance, your expected average speed and how often you will stop, and the calculator gives your total trip time and arrival time.',
  related: ['fuel-cost-calculator', 'ev-charging-cost-calculator', 'mpg-calculator'],
  toolHtml: `
<form id="f" novalidate>
  <div class="calc-top">
    <div class="seg" data-system role="radiogroup" aria-label="Units">
      <label><input type="radio" name="sys" value="metric" checked><span>km · km/h</span></label>
      <label><input type="radio" name="sys" value="imperial"><span>miles · mph</span></label>
    </div>
  </div>
  <div class="form-grid">
    <div class="field"><label for="dist">Distance</label>
      <div class="input"><input id="dist" type="number" inputmode="decimal" min="0" step="any" value="650"><span class="unit" data-u="d">km</span></div></div>
    <div class="field"><label for="spd">Average speed</label>
      <div class="input"><input id="spd" type="number" inputmode="decimal" min="1" step="any" value="90"><span class="unit" data-u="s">km/h</span></div>
      <span class="hint">Use your real average, not the speed limit. Motorways ≈ 85–100 km/h (55–65 mph) including slowdowns.</span></div>
    <div class="field"><label for="every">Take a break every</label>
      <div class="input"><input id="every" type="number" inputmode="decimal" min="0" step="any" value="2"><span class="unit">hours</span></div></div>
    <div class="field"><label for="brk">Break length</label>
      <div class="input"><input id="brk" type="number" inputmode="numeric" min="0" step="1" value="15"><span class="unit">min</span></div></div>
    <div class="field"><label for="dep">Departure time</label>
      <div class="input"><input id="dep" type="time" value="08:00"></div></div>
  </div>
  <div class="results" aria-live="polite">
    <div class="result-main"><span class="label">Total trip time</span><button type="button" class="btn" data-copy="out-t">Copy</button></div>
    <div class="big" id="out-t">–</div>
    <div class="stats">
      <div class="stat"><div class="k">Driving time</div><div class="v" id="o-drive">–</div></div>
      <div class="stat"><div class="k">Number of breaks</div><div class="v" id="o-nb">–</div></div>
      <div class="stat"><div class="k">Time in breaks</div><div class="v" id="o-bt">–</div></div>
      <div class="stat"><div class="k">Arrival time</div><div class="v" id="o-arr">–</div></div>
    </div>
  </div>
</form>`,
  script: `
var U={metric:{d:'km',s:'km/h'},imperial:{d:'miles',s:'mph'}},DEF={metric:[650,90],imperial:[400,58]},last=null;
function hm(m){m=Math.round(m);var h=Math.floor(m/60),r=m%60;return (h?h+' h ':'')+r+' min';}
function calc(){
  var s=document.querySelector('input[name=sys]:checked').value;
  if(s!==last){document.querySelectorAll('[data-u]').forEach(function(e){e.textContent=U[s][e.getAttribute('data-u')];});
    if(last!==null){document.getElementById('dist').value=DEF[s][0];document.getElementById('spd').value=DEF[s][1];}last=s;}
  var d=DC.num('dist'),v=DC.num('spd'),ev=DC.num('every'),b=DC.num('brk')||0;
  if(!(d>0&&v>0)){['out-t','o-drive','o-nb','o-bt','o-arr'].forEach(function(id){DC.set(id,'–');});return;}
  var drive=d/v*60,nb=ev>0?Math.max(0,Math.ceil(drive/(ev*60))-1):0,bt=nb*b,tot=drive+bt;
  DC.set('out-t',hm(tot));DC.set('o-drive',hm(drive));DC.set('o-nb',nb);DC.set('o-bt',hm(bt));
  var t=document.getElementById('dep').value;
  if(t){var p=t.split(':'),m=+p[0]*60+ +p[1]+Math.round(tot),days=Math.floor(m/1440);m%=1440;
    var dt=new Date(2000,0,1,Math.floor(m/60),m%60);
    DC.set('o-arr',dt.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+(days?' (+'+days+' day'+(days>1?'s':'')+')':''));}
  else DC.set('o-arr','–');
}
var r=document.querySelector('input[name=sys][value='+DC.defaultSystem()+']');if(r)r.checked=true;
DC.bind('f',calc);`,
  content: `
<h2>How driving time is calculated</h2>
<code class="formula">Driving time = distance ÷ average speed</code>
<code class="formula">Total time = driving time + (number of breaks × break length)</code>
<p>Breaks are counted between driving stints, so a 5-hour drive with a stop every 2 hours has two breaks (after hours 2 and 4). No break is added at your destination.</p>
<h3>Example</h3>
<p>650 km at an average of 90 km/h is 7 hours 13 minutes of driving. With a 15-minute break every 2 hours you stop three times, adding 45 minutes, for a total of about <strong>7 hours 58 minutes</strong>. Leaving at 08:00, you arrive at about 15:58.</p>

<h2>Choosing a realistic average speed</h2>
<p>Average speed is always lower than the speed limit. Junctions, traffic, roadworks, towns and fuel stops all bring it down. As a starting point:</p>
<ul>
  <li><strong>Motorways / interstates:</strong> 85–100 km/h (55–65 mph) average.</li>
  <li><strong>Main rural roads:</strong> 60–75 km/h (40–45 mph).</li>
  <li><strong>Mountain or winding roads:</strong> 40–55 km/h (25–35 mph).</li>
  <li><strong>Cities:</strong> 20–30 km/h (12–20 mph) or less at rush hour.</li>
</ul>
<p>For a mixed route, look at the time your navigation app predicts for a similar journey and divide the distance by that time to find your typical average.</p>

<h2>How often should you take a break?</h2>
<p>Road-safety organizations in many countries recommend a break of at least 15 minutes every two hours of driving. Fatigue causes a large share of serious crashes on long, monotonous roads. Professional drivers in the EU must by law take a 45-minute break after 4.5 hours of driving. If you feel sleepy, stop as soon as it is safe: a short nap and some caffeine are much more effective than opening a window or turning up the music.</p>`,
  faq: [
    { q: 'How long does it take to drive 500 km?', a: 'At an average of 90 km/h it takes about 5 hours 33 minutes of driving. With 15-minute breaks every 2 hours, plan for about 6 hours.' },
    { q: 'How long does it take to drive 300 miles?', a: 'At an average of 60 mph, 5 hours of driving. Add two 15-minute breaks for a total of about 5.5 hours.' },
    { q: 'Does the calculator include traffic?', a: 'Only through the average speed you enter. Lower the average speed for busy times, cities or bad weather.' },
  ],
};
