const cfg = require('./config');
const { icon, esc, href } = require('./layout');

const updated = new Date(cfg.lastUpdated).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
const pageWrap = (h1, inner) => `<div class="wrap page"><article class="prose"><h1>${h1}</h1>${inner}</article></div>`;

module.exports = (tools) => [
  {
    slug: '',
    title: `${cfg.name} – Free Car Calculators: Fuel Cost, Car Loan, Tire Size & More`,
    h1: cfg.name,
    description: 'Free car calculators for drivers worldwide: fuel cost, MPG to L/100 km, car loan payments, tire size, EV charging cost, depreciation and cost of ownership.',
    body: `
<section class="hero"><div class="wrap">
  <span class="eyebrow">${icon('gauge', 'ico')} ${tools.length} free calculators · no sign-up</span>
  <h1>Smart calculators for every driver</h1>
  <p class="lead">Know what your car really costs. Plan trips, compare tire sizes, check loan payments and see if an EV saves you money, in miles or kilometers and any currency.</p>
  <ul class="hero-points"><li>Instant results</li><li>Metric &amp; imperial</li><li>Private: runs in your browser</li></ul>
</div></section>
<section class="section" style="padding-top:8px"><div class="wrap">
  <div class="section-head"><h2>All calculators</h2></div>
  <div class="grid">${tools.map((t) => `<a class="tool-card" href="${href(t.slug)}"><span class="ico-wrap">${icon(t.icon)}</span><h3>${esc(t.short)}</h3><p>${esc(t.blurb)}.</p><span class="go">Open calculator →</span></a>`).join('')}</div>
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Why drivers use ${cfg.name}</h2></div>
  <div class="features">
    <div class="feature"><h3>Built for every country</h3><p>Switch between kilometers and miles, L/100 km and US or UK MPG, and pick from over 20 currencies.</p></div>
    <div class="feature"><h3>Formulas you can check</h3><p>Every calculator explains the exact formula it uses, with a worked example, so you can trust the result.</p></div>
    <div class="feature"><h3>Private by design</h3><p>Calculations happen on your device. We do not ask for your email, and your numbers are never sent to us.</p></div>
    <div class="feature"><h3>Fast on any device</h3><p>Lightweight pages that load quickly on phones, tablets and desktops, even on slow connections.</p></div>
  </div>
</div></section>
<section class="section"><div class="wrap prose" style="max-width:820px">
  <h2>Make better decisions about your car</h2>
  <p>Cars are one of the biggest expenses most households have, but the true cost is spread across many small bills: fuel, insurance, tires, servicing and the value the car loses every year. ${cfg.name} brings these numbers together in simple tools.</p>
  <p>Planning a road trip? Start with the <a href="/fuel-cost-calculator/">fuel cost calculator</a>. Buying a car? Check the monthly payment with the <a href="/car-loan-calculator/">car loan calculator</a>, estimate future value with the <a href="/car-depreciation-calculator/">depreciation calculator</a>, then see the full picture with the <a href="/car-cost-of-ownership-calculator/">cost of ownership calculator</a>. Thinking about an electric car? The <a href="/ev-charging-cost-calculator/">EV charging cost calculator</a> compares it with petrol or diesel using your own prices.</p>
</div></section>`,
  },
  {
    slug: 'about',
    title: 'About Us',
    h1: 'About',
    description: `About ${cfg.name}: who we are, why we build free car calculators and how we keep them accurate.`,
    body: pageWrap(`About ${cfg.name}`, `
<p class="lead">${cfg.name} is an independent website that builds free, easy-to-use calculators for drivers and car owners around the world.</p>
<h2>Why we exist</h2>
<p>Most people make big car decisions, such as buying, financing or switching to an electric car, without a clear view of the numbers. Many online calculators only work in one country's units, hide their formulas, or are covered in intrusive ads. We wanted tools that are quick, honest and work for everyone, whether you think in miles or kilometers, dollars or euros.</p>
<h2>How we build our calculators</h2>
<ul>
  <li><strong>Transparent formulas.</strong> Each calculator page explains the formula it uses and includes a worked example.</li>
  <li><strong>Standard definitions.</strong> Unit conversions use exact international definitions (for example, 1 mile = 1.609344 km and 1 US gallon = 3.785411784 liters).</li>
  <li><strong>Reviewed and updated.</strong> We review pages regularly and show the last review date on each calculator.</li>
  <li><strong>Privacy first.</strong> Calculations run in your browser. We never ask for personal details to use a tool.</li>
</ul>
<h2>Important note</h2>
<p>Our results are estimates for information and planning. They are not financial, legal or mechanical advice. For decisions about loans, insurance or vehicle modifications, check with a qualified professional or your vehicle manufacturer.</p>
<h2>Get in touch</h2>
<p>Found a mistake or have an idea for a new calculator? We would love to hear from you on our <a href="/contact/">contact page</a>.</p>`),
  },
  {
    slug: 'contact',
    title: 'Contact Us',
    h1: 'Contact',
    description: `Contact the ${cfg.name} team with questions, corrections or ideas for new car calculators.`,
    body: pageWrap('Contact us', `
<p class="lead">Questions, corrections or ideas for a new calculator? Send us an email and we will reply as soon as we can, usually within a few working days.</p>
<div class="card" style="padding:24px;margin:24px 0">
  <h2 style="margin-top:0">Email</h2>
  <p><a class="btn btn-primary" href="mailto:${cfg.email}">${cfg.email}</a></p>
  <p class="note" style="margin:0">Please include the page address and the numbers you entered if you are reporting a calculation problem.</p>
</div>
<h2>Before you write</h2>
<ul>
  <li>We cannot give personal financial advice or quotes for loans or insurance.</li>
  <li>We do not sell cars, parts or services.</li>
  <li>For advertising questions, please put "Advertising" in the subject line.</li>
</ul>`),
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    h1: 'Privacy Policy',
    description: `Privacy policy for ${cfg.name}: what data we collect, how cookies and advertising work, and your rights.`,
    body: pageWrap('Privacy Policy', `
<p><em>Last updated: ${updated}</em></p>
<p>This policy explains how ${cfg.name} ("we", "us") handles information when you visit ${cfg.url.replace('https://', '')} (the "Site").</p>
<h2>1. Information you enter in calculators</h2>
<p>All calculations run locally in your web browser. The numbers you type into our calculators are not sent to our servers or stored by us. To make the Site more convenient, we save your preferred unit system and currency in your browser's local storage. You can clear this at any time in your browser settings.</p>
<h2>2. Information collected automatically</h2>
<p>Like most websites, our hosting provider may record basic technical information such as IP address, browser type, pages requested and the time of the request. This is used for security, to prevent abuse and to keep the Site running. We may also use privacy-friendly analytics to understand which pages are popular. This data is aggregated and is not used to identify you.</p>
<h2>3. Advertising and cookies</h2>
<p>We use Google AdSense to show advertisements, which keeps the Site free. Google and its partners may use cookies or similar technologies to serve ads based on your previous visits to this and other websites.</p>
<ul>
  <li>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this Site and/or other sites on the Internet.</li>
  <li>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" rel="nofollow noopener" target="_blank">Google Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies at <a href="https://www.aboutads.info/choices/" rel="nofollow noopener" target="_blank">aboutads.info</a>.</li>
  <li>Learn more about <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener" target="_blank">how Google uses information from sites that use its services</a>.</li>
</ul>
<p>If you are in the European Economic Area, the United Kingdom or Switzerland, we ask for your consent before personalized ads or non-essential cookies are used, through a consent message provided by a Google-certified consent management platform. You can change your choice at any time.</p>
<h2>4. Email</h2>
<p>If you email us, we use your email address and message only to reply to you. We do not sell or share it, and we delete correspondence when it is no longer needed.</p>
<h2>5. Children</h2>
<p>The Site is a general-audience website and is not directed at children under 13. We do not knowingly collect personal information from children.</p>
<h2>6. Your rights</h2>
<p>Depending on where you live (for example under the GDPR in Europe or the CCPA/CPRA in California), you may have the right to access, correct or delete personal data about you, and to object to or restrict certain processing. Because we hold very little personal data, most requests can be handled by clearing your browser's cookies and local storage. For anything else, <a href="/contact/">contact us</a>.</p>
<h2>7. Changes</h2>
<p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>
<h2>8. Contact</h2>
<p>Questions about this policy: <a href="mailto:${cfg.email}">${cfg.email}</a>.</p>`),
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    h1: 'Terms of Use',
    description: `Terms of use for ${cfg.name} free car calculators.`,
    body: pageWrap('Terms of Use', `
<p><em>Last updated: ${updated}</em></p>
<p>By using ${cfg.name} (the "Site") you agree to these terms. If you do not agree, please do not use the Site.</p>
<h2>1. Use of the Site</h2>
<p>The Site and its calculators are free for personal and commercial use. You may not copy the Site's code or content in bulk, attempt to disrupt the Site, or use automated systems to access it in a way that places an unreasonable load on our servers.</p>
<h2>2. No professional advice</h2>
<p>All results are estimates based on the information you enter and general assumptions. They are provided for information only and are not financial, legal, tax, insurance or mechanical advice. Always confirm important figures with your lender, insurer, tire specialist, vehicle manufacturer or another qualified professional.</p>
<h2>3. Accuracy</h2>
<p>We work hard to keep our calculators correct, but we do not guarantee that the Site is free of errors or that results are suitable for any particular purpose. Prices, tax rules and regulations differ by country and change over time.</p>
<h2>4. Limitation of liability</h2>
<p>To the fullest extent permitted by law, ${cfg.name} is not liable for any loss or damage arising from your use of, or reliance on, the Site or its results.</p>
<h2>5. Third-party links and ads</h2>
<p>The Site may display advertisements and links to other websites. We are not responsible for the content, products or privacy practices of third parties.</p>
<h2>6. Intellectual property</h2>
<p>The text, design and code of the Site belong to ${cfg.name} unless stated otherwise. You may share links to any page and quote short extracts with attribution.</p>
<h2>7. Changes</h2>
<p>We may update these terms at any time. Continued use of the Site after a change means you accept the new terms.</p>
<h2>8. Contact</h2>
<p>Questions about these terms: <a href="mailto:${cfg.email}">${cfg.email}</a>.</p>`),
  },
  {
    slug: '404',
    file: '404.html',
    noindex: true,
    sitemap: false,
    title: 'Page not found',
    h1: 'Page not found',
    description: 'The page you are looking for does not exist.',
    body: `<div class="wrap page" style="text-align:center"><h1>Page not found</h1><p class="lead">Sorry, we could not find that page. Try one of our calculators instead.</p>
<div class="grid" style="text-align:left;margin-top:28px">${tools.map((t) => `<a class="tool-card" href="${href(t.slug)}"><span class="ico-wrap">${icon(t.icon)}</span><h3>${esc(t.short)}</h3><p>${esc(t.blurb)}</p></a>`).join('')}</div></div>`,
  },
];
