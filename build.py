#!/usr/bin/env python3
"""Builds index.html, models/*.html, sitemap.xml from js/data.js. Run: python3 build.py"""
import json, re, pathlib, html, time
V = str(int(time.time()))
ROOT = pathlib.Path(__file__).parent
BASE = 'https://aveekmallickwork-beep.github.io/sanjib-hero-bhadrak/'
data = (ROOT/'js/data.js').read_text(encoding='utf-8')
models = []
for m in re.finditer(r"\{slug:'([^']+)',\s*name:'([^']+)',\s*type:'(\w+)',\s*seg:'([^']+)',\s*cc:([\d.]+),\s*price:(\d+)", data):
    models.append(dict(slug=m[1], name=m[2], type=m[3], seg=m[4], cc=m[5], price=int(m[6])))
assert len(models) == 21, len(models)
E = html.escape

FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Manrope:wght@400;600;700&family=Noto+Sans+Oriya:wght@400;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet">'

def head(title, desc, root, path, extra=''):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="theme-color" content="#ffffff">
<meta http-equiv="Cache-Control" content="no-cache, must-revalidate">
<link rel="canonical" href="{BASE}{path}">
<meta property="og:type" content="website"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{BASE}{path}"><meta property="og:image" content="{BASE}images/og.png">
<link rel="icon" href="{root}images/brand/favicon.png" type="image/png"><link rel="apple-touch-icon" href="{root}images/brand/favicon.png">
{FONTS}
<link rel="stylesheet" href="{root}css/style.css?v={V}">
{extra}</head>'''

def nav(root, home=False):
    p = '' if home else f'{root}index.html'
    return f'''<a class="skip" href="#main">Skip to content</a>
<header class="top always" id="top"><div class="wrap">
  <a class="logo" href="{root}index.html" aria-label="Sanjib Hero, Bhadrak home"><img class="mark" src="{root}images/brand/hero-mark.png" alt="Hero" width="22" height="34"><span class="lt"><b>SANJIB HERO</b><small>Bhadrak</small></span></a>
  <nav class="nav" aria-label="Main"><a href="{p}#models" data-i="navModels">Models</a><a href="{p}#ride" data-i="navRide">Test ride</a><a href="{p}#service" data-i="navService">Service</a><a href="{p}#emi" data-i="navEmi">EMI</a><a href="{p}#contact" data-i="navContact">Contact</a></nav>
  <div class="tr"><div class="lang" role="group" aria-label="Language"><button id="lEn" aria-pressed="true">EN</button><button id="lOr" aria-pressed="false">ଓଡ଼ିଆ</button><button id="lHi" aria-pressed="false">हिंदी</button></div><a class="pill p-red" href="{p}#ride" data-i="navCta">Book test ride</a></div>
</div></header>'''

WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8a3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.4z"/></svg>'

def footer(root):
    return f'''<footer><span class="fbrand"><img src="{root}images/brand/hero-mark-white.png" alt="Hero" width="16" height="25"><span data-i="foot">Sanjib Hero, Bhadrak · Authorised Hero MotoCorp sales &amp; service</span></span><span>© <span id="yr"></span> Sanjib Hero · <a href="https://www.heromotocorp.com" target="_blank" rel="noopener">heromotocorp.com</a></span></footer>
<a class="fab" data-wa="" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">{WA_ICON}</a>
<script src="{root}js/data.js?v={V}"></script>
<script src="{root}js/app.js?v={V}"></script>
</body>
</html>
'''

LD = {"@context":"https://schema.org","@type":"MotorcycleDealer","name":"Sanjib Hero","description":"Authorised Hero MotoCorp two-wheeler sales and service showroom in Bhadrak, Odisha.","url":BASE,"telephone":"+91-92899-22608",
      "address":{"@type":"PostalAddress","streetAddress":"3GM8+5J8 Baral Pokhari, Charampa","addressLocality":"Bhadrak","addressRegion":"Odisha","postalCode":"756101","addressCountry":"IN"},
      "openingHours":"10:00-20:00","brand":{"@type":"Brand","name":"Hero MotoCorp"}}

def home():
    return head('Sanjib Hero Bhadrak | Hero Bikes & Scooters, Sales and Service',
                'Sanjib Hero, Bhadrak: authorised Hero MotoCorp showroom at Baral Pokhari, Charampa. Explore Hero bikes and scooters, book a test ride or service on WhatsApp, and calculate your EMI.',
                '', '', f'<script type="application/ld+json">{json.dumps(LD)}</script>\n') + f'''
<body data-page="home" data-root="" data-v="{V}">
{nav('', True)}
<main id="main">
<section class="na" id="home">
  <div class="beam" aria-hidden="true"></div><div class="floor" aria-hidden="true"></div><svg class="word" viewBox="0 0 1000 150" preserveAspectRatio="xMaxYMin meet" aria-hidden="true"><text x="996" y="132" text-anchor="end" textLength="988" lengthAdjust="spacingAndGlyphs">GLAMOUR X</text></svg>
  <div class="l">
    <span class="kick" data-i="kick">Authorised Hero showroom · Bhadrak</span>
    <h1><span data-i="aH1">Step into the</span> <em data-i="aEm">spotlight</em></h1>
    <p data-i="aP">The new Glamour X 125 is here — with cruise control and ride modes. Test ride it today at Baral Pokhari, Charampa.</p>
    <div class="cta"><a class="pill p-red" href="?model=glamour-x-125#ride" data-i="mRide">Book a test ride</a><a class="pill p-line" href="#models" data-i="hExplore">Explore models</a></div>
    <div class="stats"><div class="stat"><small data-i="s2">Open</small><b>10 AM – 8 PM</b></div><a class="stat" data-wa="" target="_blank" rel="noopener"><small data-i="s3">Book on</small><b>WhatsApp</b></a><a class="stat" data-tel><small data-i="s4">Call us</small><b data-phone>092899 22608</b></a></div>
  </div>
  <a class="r" href="models/glamour-x-125.html" aria-label="Glamour X 125"><span class="contact" aria-hidden="true"></span><span class="bw"><img class="bike" src="images/hero/glamour-x-125-hd.webp" alt="Hero Glamour X 125" fetchpriority="high"><img class="refl" src="images/hero/glamour-x-125-hd.webp" alt="" aria-hidden="true">
    <span class="co c1" style="--x:21%;--y:33%"><i></i><b data-i="f1">LED headlamp</b></span>
    <span class="co c2" style="--x:50%;--y:19%"><i></i><b data-i="f2">Cruise control*</b></span>
    <span class="co c3" style="--x:29%;--y:15%"><i></i><b data-i="f3">Colour LCD + Bluetooth</b></span>
    <span class="co c4" style="--x:52%;--y:33%"><i></i><b data-i="f4">3 ride modes</b></span>
    <span class="co c5" style="--x:46%;--y:63%"><i></i><b>124.7cc · 11.4 bhp</b></span>
    <span class="co c6" style="--x:84%;--y:72%"><i></i><b>65 kmpl</b></span>
  </span></a>
  <div class="feats" aria-label="Glamour X 125 features"><span data-i="f1">LED headlamp</span><span data-i="f2">Cruise control*</span><span data-i="f3">Colour LCD + Bluetooth</span><span data-i="f4">3 ride modes</span><span>124.7cc · 11.4 bhp</span><span>65 kmpl</span></div>
  <div class="price"><small data-i="priceLbl">Glamour X 125 · from</small><b id="naPrice">₹89,562*</b><em data-i="fnote">*Cruise control on disc variant</em></div>
</section>

<section class="band dark" id="models"><div class="wrap">
  <div class="head rv"><div><h2 data-i="catT">Explore the range</h2><p data-i="catP">Swipe through the line-up. Open any model for its gallery, price and a test ride.</p></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><div class="tabs" role="tablist" aria-label="Category"><button role="tab" id="tB" aria-selected="true" data-i="tabBikes">Motorcycles</button><button role="tab" id="tS" aria-selected="false" data-i="tabScoot">Scooters</button><button role="tab" id="tE" aria-selected="false" data-i="tabEv">VIDA Electric</button></div>
    <div class="arrows"><button id="rPrev" aria-label="Previous models">←</button><button id="rNext" aria-label="Next models">→</button></div></div></div>
  <div class="rail" id="rail" tabindex="0" aria-label="Models"></div>
  <p class="note" data-i="priceNote">Starting ex-showroom prices at Sanjib Hero, Bhadrak. Open any model to see all its versions and prices. For the on-road price, colours and stock, call or WhatsApp us.</p>
</div></section>

<section class="band warm"><div class="wrap">
  <div class="head rv" id="service"><div><h2 data-i="svcHead">Service that keeps you riding</h2><p data-i="svcIntro">Book any of these in a minute. Our workshop team confirms your slot on WhatsApp.</p></div></div>
  <div class="tiles rv" id="tiles"></div>
  <div class="two">
  <form id="fRide" class="glass rv" novalidate>
    <h2 id="ride" data-i="rideT">Book a test ride</h2><p data-i="rideP">Your details go straight to our sales team on WhatsApp.</p>
    <label><span data-i="fName">Your name</span><input id="rName" autocomplete="name" required></label>
    <div class="row"><label><span data-i="fPhone">Phone number</span><input id="rPhone" type="tel" inputmode="numeric" autocomplete="tel" required></label>
    <label><span data-i="fModel">Model</span><select id="rModel"></select></label></div>
    <div class="chips" role="radiogroup" aria-label="Enquiry type"><label><input type="radio" name="rType" value="ride" checked><span data-i="optRide">Test ride</span></label><label><input type="radio" name="rType" value="price"><span data-i="optPrice">On-road price</span></label><label><input type="radio" name="rType" value="emi"><span data-i="optEmi">Finance / EMI</span></label><label><input type="radio" name="rType" value="exch"><span data-i="optExch">Exchange old bike</span></label></div>
    <label><span data-i="fDate">Preferred date</span><input id="rDate" type="date"></label>
    <label><span data-i="fMsg">Message (optional)</span><textarea id="rMsg"></textarea></label>
    <p class="err" id="rErr" role="alert"></p>
    <button class="pill p-red" data-i="send">Send on WhatsApp</button>
    <div class="done" id="rDone"><span data-i="doneTxt">Your message is ready. If WhatsApp didn't open, tap here:</span><a class="pill p-wht" target="_blank" rel="noopener" data-i="openWa">Open WhatsApp</a></div>
  </form>
  <form id="fSvc" class="glass rv" novalidate>
    <h2 data-i="svcT">Book a service</h2><p data-i="svcP">Pick a service type and date — we will confirm on WhatsApp.</p>
    <div class="row"><label><span data-i="fName">Your name</span><input id="sName" autocomplete="name" required></label>
    <label><span data-i="fPhone">Phone number</span><input id="sPhone" type="tel" inputmode="numeric" autocomplete="tel" required></label></div>
    <div class="row"><label><span data-i="fModel">Model</span><select id="sModel"></select></label>
    <label><span data-i="fReg">Registration number</span><input id="sReg" placeholder="OD 22 A 1234" autocapitalize="characters"></label></div>
    <label><span data-i="fSvcType">Service type</span><select id="sType"></select></label>
    <div class="row"><label><span data-i="fDate">Preferred date</span><input id="sDate" type="date" required></label>
    <label><span data-i="fKm">Odometer (km, optional)</span><input id="sKm" inputmode="numeric"></label></div>
    <label><span data-i="fIssue">Any problem we should know about?</span><textarea id="sMsg"></textarea></label>
    <p class="err" id="sErr" role="alert"></p>
    <button class="pill p-red" data-i="send">Send on WhatsApp</button>
    <div class="done" id="sDone"><span data-i="doneTxt">Your message is ready. If WhatsApp didn't open, tap here:</span><a class="pill p-wht" target="_blank" rel="noopener" data-i="openWa">Open WhatsApp</a></div>
  </form>
  </div>
</div></section>

<section class="band dark" id="emi"><div class="wrap">
  <div class="head rv"><div><h2 data-i="emiT">Plan your EMI</h2><p data-i="emiP">Pick a model, set your down payment and see your monthly EMI. Ask us about this month's offers and exchange bonus.</p></div></div>
  <div class="emi rv">
    <div class="in glass">
      <label><span data-i="fModel">Model</span><select id="eModel"></select></label>
      <label><span data-i="ePrice">Bike price (₹)</span><input id="ePrice" type="number" inputmode="numeric" min="30000" step="500"></label>
      <div class="rng"><div><span data-i="eDown">Down payment</span><output id="oDown"></output></div><input id="eDown" type="range" min="0" max="100000" step="1000" aria-label="Down payment"></div>
      <div class="rng"><div><span data-i="eRate">Interest rate (yearly)</span><output id="oRate"></output></div><input id="eRate" type="range" min="6" max="20" step="0.25" aria-label="Interest rate"></div>
      <div class="rng"><div><span data-i="eTen">Tenure</span><output id="oTen"></output></div><input id="eTen" type="range" min="6" max="60" step="6" aria-label="Tenure"></div>
    </div>
    <div class="res" aria-live="polite">
      <div data-i="eMonthly">Monthly EMI</div><div class="big" id="oEmi">₹0</div>
      <dl><dt data-i="eLoan">Loan amount</dt><dd id="oLoan"></dd><dt data-i="eInt">Total interest</dt><dd id="oInt"></dd><dt data-i="eTotal">Total payable</dt><dd id="oTot"></dd></dl>
      <a class="pill p-wht" id="eAsk" target="_blank" rel="noopener" data-i="eAskBtn">Ask about offers on WhatsApp</a>
      <small data-i="eNote">Estimate only. Actual rate, processing fee and approval depend on the finance partner.</small>
    </div>
  </div>
</div></section>
''' + contact() + '</main>\n' + footer('')

def contact():
    q = 'https://maps.google.com/maps?q=' + '3GM8%2B5J8%20Baral%20Pokhari%20Charampa%20Bhadrak%20Odisha%20756101' + '&z=16&output=embed'
    return f'''
<section class="band contact" id="contact"><div class="wrap">
  <div class="head rv"><h2 data-i="conT">Visit us in Bhadrak</h2></div>
  <div class="cgrid rv">
    <div class="cstack">
      <div class="cbox glass"><h3 data-i="addr">Address</h3><p>3GM8+5J8 Baral Pokhari, Charampa,<br>Bhadrak, Odisha 756101</p><a class="pill p-red" data-maps target="_blank" rel="noopener" data-i="dir">Get directions</a></div>
      <div class="cbox glass"><h3 data-i="callT">Call or WhatsApp</h3><p data-phone>092899 22608</p><a class="pill p-red" data-tel data-i="callBtn">Call now</a><a class="pill p-gl" data-wa="" target="_blank" rel="noopener">WhatsApp</a><p id="mailP" hidden></p></div>
      <div class="cbox glass"><h3 data-i="hrsT">Opening hours</h3><p>10:00 AM – 8:00 PM · <span data-i="hrsSub">Sales and service desk</span></p></div>
    </div>
    <div class="map"><iframe src="{q}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map to Sanjib Hero, Bhadrak"></iframe></div>
  </div>
  <svg class="outline" viewBox="0 0 1000 150" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><text x="500" y="122" text-anchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs">SANJIB HERO</text></svg>
</div></section>
'''

def model_page(m):
    t = f"{m['name']} in Bhadrak | Price, Photos & Test Ride | Sanjib Hero"
    d = (f"Hero {m['name']} electric scooter at Sanjib Hero, Bhadrak: battery, range, price and test ride booking on WhatsApp." if m['type']=='ev' else f"Hero {m['name']} ({m['cc']} cc {m['seg'].lower()}) at Sanjib Hero, Bhadrak: specifications, colours, mileage, starting price and EMI, and test ride booking on WhatsApp.")
    ld = {"@context":"https://schema.org","@type":"Product","name":f"Hero {m['name']}","brand":{"@type":"Brand","name":"Hero MotoCorp"},"category":m['seg'],
          "offers":{"@type":"Offer","priceCurrency":"INR","price":str(m['price']) if m['price'] else None,"seller":{"@type":"MotorcycleDealer","name":"Sanjib Hero, Bhadrak"},"availability":"https://schema.org/InStoreOnly"}}
    if not m['price']: del ld['offers']['price']
    return head(t, d, '../', f"models/{m['slug']}.html", f'<script type="application/ld+json">{json.dumps(ld)}</script>\n') + f'''
<body data-page="model" data-root="../" data-model="{m['slug']}" data-v="{V}">
{nav('../')}
<main id="main">
<section class="mhero"><div class="wrap">
  <div class="crumb"><a href="../index.html" data-i="home">Home</a> / <a href="../index.html#models" data-i="models">Models</a> / {E(m['name'])}</div>
  <div class="mgrid">
    <div class="gal">
      <div class="sw"><div class="slides" id="slides" aria-roledescription="carousel" aria-label="{E(m['name'])} photos"></div>
      <button class="gnav gprev" id="gPrev" aria-label="Previous photo">←</button><button class="gnav gnext" id="gNext" aria-label="Next photo">→</button>
      <span class="count" id="count">1 / 3</span></div>
      <div class="thumbs" id="thumbs"></div>
    </div>
    <div class="mside">
      <span class="seg">{E(m['seg'])}</span>
      <h1>{E(m['name'])}</h1>
      <div class="price"><span id="mPriceV"></span><small data-i="mPriceNote">Starting ex-showroom price at our showroom. See every version and its price below.</small></div>
      <div class="facts">
        <div class="fact glass"><small data-i="engine">Engine</small><b id="fEngine"></b></div>
        <div class="fact glass"><small data-i="fMileage">Mileage</small><b id="fMileage"></b></div>
        <div class="fact glass"><small data-i="fPowerL">Power</small><b id="fPower"></b></div>
        <div class="fact glass"><small data-i="gearbox">Gearbox</small><b id="fBox"></b></div>
      </div>
      <div class="fact glass" id="emiBox" hidden style="margin-bottom:18px"><small data-i="mEmi">EMI from</small><b><span id="mEmiV"></span><span data-i="perMonth">/month*</span></b><small data-i="mEmiNote">*36 months, 20% down, 9.5% yearly — estimate only.</small></div>
      <div class="acts">
        <a class="pill p-red" id="aRide" target="_blank" rel="noopener" data-i="mRide">Book a test ride</a>
        <a class="pill p-wht" id="aPrice" target="_blank" rel="noopener" data-i="mPrice">Get on-road price</a>
        <a class="pill p-gl" data-tel data-i="mCall">Call showroom</a>
      </div>
      <p class="note"><a href="https://www.heromotocorp.com" target="_blank" rel="noopener" data-i="official">Full specifications on heromotocorp.com ↗</a></p>
    </div>
  </div>
</div></section>
<section class="band warm"><div class="wrap specgrid">
  <div class="rv" id="verWrap" hidden><h2 data-i="verT">Versions &amp; prices</h2><table class="spect vert glass"><thead><tr><th scope="col" data-i="verCol">Version</th><th scope="col" data-i="exCol">Ex-showroom</th><th><span class="sr">WhatsApp</span></th></tr></thead><tbody id="verB"></tbody></table><p class="note" data-i="verNote">Ex-showroom prices at Sanjib Hero, Bhadrak. On-road price adds RTO and insurance — ask us for the final figure.</p></div>
  <div class="rv"><h2 data-i="specsT">Specifications</h2><table class="spect glass"><tbody id="specT"></tbody></table><p class="note" data-i="specNote">Manufacturer-claimed figures; they can differ slightly by variant. Colours depend on variant and stock.</p></div>
  <div class="rv"><h2 data-i="coloursT">Colour options</h2><ul class="cols" id="cols"></ul></div>
</div></section>
<section class="band dark others"><div class="wrap">
  <div class="head"><h2 data-i="others">More models</h2><div class="arrows"><button id="oPrev" aria-label="Previous models">←</button><button id="oNext" aria-label="Next models">→</button></div></div>
  <div class="rail" id="others" tabindex="0" aria-label="More models"></div>
</div></section>
''' + contact() + '</main>\n' + footer('../')

(ROOT/'index.html').write_text(home(), encoding='utf-8')
for m in models:
    (ROOT/'models'/f"{m['slug']}.html").write_text(model_page(m), encoding='utf-8')
urls = [BASE] + [f"{BASE}models/{m['slug']}.html" for m in models]
(ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{u}</loc></url>\n' for u in urls) + '</urlset>\n', encoding='utf-8')
(ROOT/'version.json').write_text(json.dumps({'v':V}), encoding='utf-8')
print('built', 1 + len(models), 'pages')
