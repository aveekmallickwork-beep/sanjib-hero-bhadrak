/* Sanjib Hero Bhadrak — shared site script (home + model pages) */
(function(){
'use strict';
const S=window.SITE, M=window.MODELS;
const T={en:{navModels:'Models',navRide:'Test ride',navService:'Service',navEmi:'EMI',navContact:'Contact',navCta:'Book test ride',
hl:'Ride home a Hero you can trust',hlp:'New bikes and scooters, test rides, easy EMI and genuine service — at Baral Pokhari, Charampa.',hExplore:'Explore models',hr:'Sales & Service',hrp:"Bhadrak's authorised Hero showroom. Choose it, test ride it, finance it and keep it running — with one team you know.",
s1:'Hero models',s2:'Open',s3:'Book on',hcT:'Your partner in every ride',hcP:'Free and paid services, oil change and repairs. Book your slot in under a minute.',
catT:'Explore the range',catP:'Swipe through the line-up. Open any model for its gallery, price and a test ride.',tabBikes:'Motorcycles',tabScoot:'Scooters',
from:'Starting ex-showroom',ask:'Call for price',view:'View model →',manual:'Manual',auto:'Automatic',priceNote:"Prices are indicative ex-showroom starting prices. For today's on-road price in Bhadrak, colours and stock, call or WhatsApp us.",
rideT:'Book a test ride',rideP:'Your details go straight to our sales team on WhatsApp.',fName:'Your name',fPhone:'Phone number',fModel:'Model',optRide:'Test ride',optPrice:'On-road price',optEmi:'Finance / EMI',optExch:'Exchange old bike',fDate:'Preferred date',fMsg:'Message (optional)',send:'Send on WhatsApp',doneTxt:"Your message is ready. If WhatsApp didn't open, tap here:",openWa:'Open WhatsApp',
svcHead:'Service that keeps you riding',svcIntro:'Book any of these in a minute. Our workshop team confirms your slot on WhatsApp.',
svcT:'Book a service',svcP:'Pick a service type and date — we will confirm on WhatsApp.',fReg:'Registration number',fSvcType:'Service type',fKm:'Odometer (km, optional)',fIssue:'Any problem we should know about?',
svc:{free:'Free service',paid:'Paid / periodic service',oil:'Engine oil change',repair:'General repair',accident:'Accident repair',tyre:'Tyre / brake work',check:'General check-up'},
svcD:{free:'Your scheduled free services, on time.',paid:'Periodic service to keep the engine healthy.',oil:'Quick oil change while you wait.',repair:'Noises, starting trouble, electricals.',accident:'Body and frame repair after a fall.',tyre:'Tyres, tubes, brake pads and shoes.'},
errName:'Please enter your name.',errPhone:'Please enter a 10-digit mobile number.',errDate:'Please choose a date.',
emiT:'Plan your EMI',emiP:"Pick a model, set your down payment and see your monthly EMI. Ask us about this month's offers and exchange bonus.",ePrice:'Bike price (₹)',eDown:'Down payment',eRate:'Interest rate (yearly)',eTen:'Tenure',months:'months',eMonthly:'Monthly EMI',eLoan:'Loan amount',eInt:'Total interest',eTotal:'Total payable',eAskBtn:'Ask about offers on WhatsApp',eNote:'Estimate only. Actual rate, processing fee and approval depend on the finance partner.',
conT:'Visit us in Bhadrak',addr:'Address',dir:'Get directions',callT:'Call or WhatsApp',callBtn:'Call now',hrsT:'Opening hours',hrsSub:'Sales and service desk',foot:'Sanjib Hero, Bhadrak · Authorised Hero MotoCorp sales & service',
home:'Home',models:'Models',engine:'Engine',body:'Type',gearbox:'Gearbox',segment:'Segment',mPriceNote:'Indicative ex-showroom starting price. Ask us for the on-road price in Bhadrak.',
mRide:'Book a test ride',mPrice:'Get on-road price',mCall:'Call showroom',mEmi:'EMI from',perMonth:'/month*',mEmiNote:'*36 months, 20% down, 9.5% yearly — estimate only.',others:'More models',illus:'Illustration · showroom photos coming soon',official:'Full specifications on heromotocorp.com ↗',bikeT:'Motorcycle',scootT:'Scooter'},
or:{navModels:'ମଡେଲ୍',navRide:'ଟେଷ୍ଟ ରାଇଡ୍',navService:'ସର୍ଭିସ',navEmi:'EMI',navContact:'ଯୋଗାଯୋଗ',navCta:'ଟେଷ୍ଟ ରାଇଡ୍ ବୁକ୍',
hl:'ଭରସାର ହିରୋ ନେଇ ଘରକୁ ଫେରନ୍ତୁ',hlp:'ନୂଆ ବାଇକ୍ ଓ ସ୍କୁଟର, ଟେଷ୍ଟ ରାଇଡ୍, ସହଜ EMI ଓ ଅସଲି ସର୍ଭିସ — ବରାଳ ପୋଖରୀ, ଚରମ୍ପାରେ।',hExplore:'ମଡେଲ୍ ଦେଖନ୍ତୁ',hr:'ବିକ୍ରି ଓ ସର୍ଭିସ',hrp:'ଭଦ୍ରକର ଅନୁମୋଦିତ ହିରୋ ସୋରୁମ୍। ଗାଡ଼ି ବାଛନ୍ତୁ, ଟେଷ୍ଟ ରାଇଡ୍ କରନ୍ତୁ, ଫାଇନାନ୍ସ କରନ୍ତୁ ଓ ଚଳାଉଥାନ୍ତୁ — ଏକ ପରିଚିତ ଟିମ୍ ସହ।',
s1:'ହିରୋ ମଡେଲ୍',s2:'ଖୋଲା ସମୟ',s3:'ବୁକିଂ',hcT:'ପ୍ରତି ଯାତ୍ରାରେ ଆପଣଙ୍କ ସାଥୀ',hcP:'ମାଗଣା ଓ ପେଡ୍ ସର୍ଭିସ, ଅଏଲ୍ ବଦଳ ଓ ମରାମତି। ଏକ ମିନିଟରେ ସ୍ଲଟ୍ ବୁକ୍ କରନ୍ତୁ।',
catT:'ସମସ୍ତ ମଡେଲ୍ ଦେଖନ୍ତୁ',catP:'ସ୍ୱାଇପ୍ କରି ମଡେଲ୍ ଦେଖନ୍ତୁ। ଫଟୋ, ମୂଲ୍ୟ ଓ ଟେଷ୍ଟ ରାଇଡ୍ ପାଇଁ ଯେକୌଣସି ମଡେଲ୍ ଖୋଲନ୍ତୁ।',tabBikes:'ମୋଟରସାଇକେଲ୍',tabScoot:'ସ୍କୁଟର',
from:'ଆରମ୍ଭ ଏକ୍ସ-ସୋରୁମ୍ ମୂଲ୍ୟ',ask:'ମୂଲ୍ୟ ପାଇଁ କଲ୍ କରନ୍ତୁ',view:'ମଡେଲ୍ ଦେଖନ୍ତୁ →',manual:'ମାନୁଆଲ୍',auto:'ଅଟୋମାଟିକ୍',priceNote:'ମୂଲ୍ୟଗୁଡ଼ିକ ଆନୁମାନିକ ଏକ୍ସ-ସୋରୁମ୍ ଆରମ୍ଭ ମୂଲ୍ୟ। ଭଦ୍ରକରେ ଆଜିର ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟ, ରଙ୍ଗ ଓ ଷ୍ଟକ୍ ପାଇଁ ଆମକୁ କଲ୍ ବା ହ୍ୱାଟସଆପ୍ କରନ୍ତୁ।',
rideT:'ଟେଷ୍ଟ ରାଇଡ୍ ବୁକ୍ କରନ୍ତୁ',rideP:'ଆପଣଙ୍କ ବିବରଣୀ ସିଧା ହ୍ୱାଟସଆପ୍‌ରେ ଆମ ସେଲ୍ସ ଟିମ୍ ପାଖରେ ପହଞ୍ଚିବ।',fName:'ଆପଣଙ୍କ ନାମ',fPhone:'ଫୋନ୍ ନମ୍ବର',fModel:'ମଡେଲ୍',optRide:'ଟେଷ୍ଟ ରାଇଡ୍',optPrice:'ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟ',optEmi:'ଫାଇନାନ୍ସ / EMI',optExch:'ପୁରୁଣା ଗାଡ଼ି ବଦଳ',fDate:'ପସନ୍ଦର ତାରିଖ',fMsg:'ବାର୍ତ୍ତା (ଇଚ୍ଛାଧୀନ)',send:'ହ୍ୱାଟସଆପ୍‌ରେ ପଠାନ୍ତୁ',doneTxt:'ଆପଣଙ୍କ ବାର୍ତ୍ତା ପ୍ରସ୍ତୁତ। ହ୍ୱାଟସଆପ୍ ନ ଖୋଲିଲେ ଏଠାରେ ଦବାନ୍ତୁ:',openWa:'ହ୍ୱାଟସଆପ୍ ଖୋଲନ୍ତୁ',
svcHead:'ଆପଣଙ୍କ ଗାଡ଼ି ସଦା ଚାଲୁ ରଖିବା ସର୍ଭିସ',svcIntro:'ଏଥିରୁ ଯେକୌଣସି ଏକ ମିନିଟରେ ବୁକ୍ କରନ୍ତୁ। ଆମ ୱର୍କସପ୍ ଟିମ୍ ହ୍ୱାଟସଆପ୍‌ରେ ସ୍ଲଟ୍ ନିଶ୍ଚିତ କରିବ।',
svcT:'ସର୍ଭିସ ବୁକ୍ କରନ୍ତୁ',svcP:'ସର୍ଭିସ ପ୍ରକାର ଓ ତାରିଖ ବାଛନ୍ତୁ — ଆମେ ହ୍ୱାଟସଆପ୍‌ରେ ନିଶ୍ଚିତ କରିବୁ।',fReg:'ରେଜିଷ୍ଟ୍ରେସନ୍ ନମ୍ବର',fSvcType:'ସର୍ଭିସ ପ୍ରକାର',fKm:'ଓଡୋମିଟର (କି.ମି., ଇଚ୍ଛାଧୀନ)',fIssue:'କିଛି ସମସ୍ୟା ଅଛି କି?',
svc:{free:'ମାଗଣା ସର୍ଭିସ',paid:'ପେଡ୍ / ନିୟମିତ ସର୍ଭିସ',oil:'ଇଞ୍ଜିନ୍ ଅଏଲ୍ ବଦଳ',repair:'ସାଧାରଣ ମରାମତି',accident:'ଦୁର୍ଘଟଣା ମରାମତି',tyre:'ଟାୟାର / ବ୍ରେକ୍ କାମ',check:'ସାଧାରଣ ଯାଞ୍ଚ'},
svcD:{free:'ଆପଣଙ୍କ ମାଗଣା ସର୍ଭିସ, ଠିକ୍ ସମୟରେ।',paid:'ଇଞ୍ଜିନ୍ ସୁସ୍ଥ ରଖିବା ପାଇଁ ନିୟମିତ ସର୍ଭିସ।',oil:'ଅପେକ୍ଷା କରୁ କରୁ ଅଏଲ୍ ବଦଳ।',repair:'ଶବ୍ଦ, ଷ୍ଟାର୍ଟ ସମସ୍ୟା, ଇଲେକ୍ଟ୍ରିକାଲ୍।',accident:'ଦୁର୍ଘଟଣା ପରେ ବଡି ଓ ଫ୍ରେମ୍ ମରାମତି।',tyre:'ଟାୟାର, ଟ୍ୟୁବ୍, ବ୍ରେକ୍ ପ୍ୟାଡ୍।'},
errName:'ଦୟାକରି ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ।',errPhone:'ଦୟାକରି ୧୦ ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।',errDate:'ଦୟାକରି ଏକ ତାରିଖ ବାଛନ୍ତୁ।',
emiT:'ଆପଣଙ୍କ EMI ଯୋଜନା',emiP:'ମଡେଲ୍ ବାଛନ୍ତୁ, ଡାଉନ୍ ପେମେଣ୍ଟ ସେଟ୍ କରନ୍ତୁ ଓ ମାସିକ EMI ଦେଖନ୍ତୁ। ଏହି ମାସର ଅଫର୍ ଓ ଏକ୍ସଚେଞ୍ଜ ବୋନସ୍ ବିଷୟରେ ପଚାରନ୍ତୁ।',ePrice:'ଗାଡ଼ି ମୂଲ୍ୟ (₹)',eDown:'ଡାଉନ୍ ପେମେଣ୍ଟ',eRate:'ସୁଧ ହାର (ବାର୍ଷିକ)',eTen:'ଅବଧି',months:'ମାସ',eMonthly:'ମାସିକ EMI',eLoan:'ଋଣ ପରିମାଣ',eInt:'ମୋଟ ସୁଧ',eTotal:'ମୋଟ ପରିଶୋଧ',eAskBtn:'ହ୍ୱାଟସଆପ୍‌ରେ ଅଫର୍ ପଚାରନ୍ତୁ',eNote:'ଏହା କେବଳ ଆକଳନ। ପ୍ରକୃତ ସୁଧ ହାର, ପ୍ରୋସେସିଂ ଫି ଓ ଅନୁମୋଦନ ଫାଇନାନ୍ସ ସଂସ୍ଥା ଉପରେ ନିର୍ଭର କରେ।',
conT:'ଭଦ୍ରକରେ ଆମ ପାଖକୁ ଆସନ୍ତୁ',addr:'ଠିକଣା',dir:'ରାସ୍ତା ଦେଖନ୍ତୁ',callT:'କଲ୍ ବା ହ୍ୱାଟସଆପ୍',callBtn:'ବର୍ତ୍ତମାନ କଲ୍ କରନ୍ତୁ',hrsT:'ଖୋଲା ସମୟ',hrsSub:'ସେଲ୍ସ ଓ ସର୍ଭିସ ଡେସ୍କ',foot:'ସଞ୍ଜିବ ହିରୋ, ଭଦ୍ରକ · ଅନୁମୋଦିତ ହିରୋ ମୋଟୋକର୍ପ ବିକ୍ରି ଓ ସର୍ଭିସ',
home:'ମୂଳ ପୃଷ୍ଠା',models:'ମଡେଲ୍',engine:'ଇଞ୍ଜିନ୍',body:'ପ୍ରକାର',gearbox:'ଗିଅରବକ୍ସ',segment:'ଶ୍ରେଣୀ',mPriceNote:'ଆନୁମାନିକ ଏକ୍ସ-ସୋରୁମ୍ ଆରମ୍ଭ ମୂଲ୍ୟ। ଭଦ୍ରକରେ ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟ ପାଇଁ ପଚାରନ୍ତୁ।',
mRide:'ଟେଷ୍ଟ ରାଇଡ୍ ବୁକ୍ କରନ୍ତୁ',mPrice:'ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟ ଜାଣନ୍ତୁ',mCall:'ସୋରୁମ୍‌କୁ କଲ୍',mEmi:'EMI ଆରମ୍ଭ',perMonth:'/ମାସ*',mEmiNote:'*୩୬ ମାସ, ୨୦% ଡାଉନ୍, ୯.୫% ବାର୍ଷିକ — କେବଳ ଆକଳନ।',others:'ଅନ୍ୟ ମଡେଲ୍',illus:'ଚିତ୍ର · ସୋରୁମ୍ ଫଟୋ ଶୀଘ୍ର ଆସୁଛି',official:'ସମ୍ପୂର୍ଣ୍ଣ ବିବରଣୀ heromotocorp.com ରେ ↗',bikeT:'ମୋଟରସାଇକେଲ୍',scootT:'ସ୍କୁଟର'}};
const W={ride:'Test ride request',price:'On-road price enquiry',emi:'Finance / EMI enquiry',exch:'Exchange enquiry'};
let L='en';
const $=id=>document.getElementById(id), t=k=>T[L][k]??T.en[k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ROOT=document.body.dataset.root||'';
const wa=text=>'https://wa.me/'+S.phone+'?text='+encodeURIComponent(text);
const emiCalc=(P,ratePct,n)=>{const r=ratePct/1200;return P<=0?0:(r===0?P/n:P*r*(1+r)**n/((1+r)**n-1))};

/* ---------- artwork (used until real photos are added) ---------- */
let uid=0;
function art(kind,color,opts){
  opts=opts||{};const u='a'+(uid++);const c=color||'#e0262c';
  if(kind==='scooter'||kind==='maxi'){
    const maxi=kind==='maxi';
    return `<svg viewBox="0 0 800 470" role="img" aria-label="Scooter illustration"><defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".4" stop-color="${c}"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient><linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".5" stop-color="#9a9a9a"/><stop offset="1" stop-color="#ddd"/></linearGradient>
    <g id="${u}w"><circle r="${maxi?86:78}" fill="#0c0c0c"/><circle r="${maxi?60:54}" fill="#1b1b1b"/><circle r="${maxi?56:50}" fill="none" stroke="#777" stroke-width="3"/><g stroke="#3a3a3a" stroke-width="9" stroke-linecap="round"><path d="M0-16V-46"/><path d="M0-16V-46" transform="rotate(72)"/><path d="M0-16V-46" transform="rotate(144)"/><path d="M0-16V-46" transform="rotate(216)"/><path d="M0-16V-46" transform="rotate(288)"/></g><circle r="16" fill="url(#${u}c)"/></g></defs>
    <ellipse cx="400" cy="452" rx="300" ry="13" fill="#3a1205" opacity=".35"/>
    <use href="#${u}w" x="${maxi?610:600}" y="${maxi?362:370}"/>
    <path d="M250 330 C300 330 330 360 380 360 L560 360 C600 330 640 300 680 300 L700 250 C690 210 640 196 590 200 L430 210 C400 212 380 236 360 260 C340 290 300 300 260 296Z" fill="url(#${u}b)"/>
    <path d="M440 196 C500 170 600 168 650 182 C668 188 664 204 646 206 L450 214Z" fill="#161616"/>
    <path d="M590 200 C640 200 690 212 708 236" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/>
    <path d="M684 260 L720 252 L722 270 L688 276Z" fill="#ff3b3b"/>
    <path d="M190 330 L250 110" stroke="#555" stroke-width="16" stroke-linecap="round"/>
    <path d="M150 150 C150 110 200 80 250 90 L300 120 L320 300 L260 330 C230 300 200 270 190 240Z" fill="url(#${u}b)"/>
    <path d="M230 96 L300 70" stroke="#1a1a1a" stroke-width="12" stroke-linecap="round"/><path d="M196 92 L236 98" stroke="#222" stroke-width="12" stroke-linecap="round"/>
    <path d="M162 150 C166 124 196 112 216 120 L220 160 C200 170 172 172 162 150Z" fill="#fff8dc"/>
    ${maxi?'<path d="M228 92 L262 40 L290 48 L262 104Z" fill="#9fd3ff" opacity=".55"/>':''}
    <path d="M120 300 C140 250 220 240 260 260" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <use href="#${u}w" x="${maxi?190:192}" y="${maxi?362:370}"/>
    </svg>`;
  }
  const sport=kind==='sporty', prem=kind==='premium';
  const wa1=opts.hero?' class="wheel" id="wr"':'', wa2=opts.hero?' class="wheel" id="wf"':'';
  return `<svg viewBox="0 0 800 470" role="img" aria-label="Motorcycle illustration"><defs>
  <linearGradient id="${u}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
  <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".5" stop-color="#9a9a9a"/><stop offset="1" stop-color="#dcdcdc"/></linearGradient>
  <linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#111"/></linearGradient>
  <linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#b8862f"/><stop offset=".5" stop-color="#f1c66a"/><stop offset="1" stop-color="#a8761f"/></linearGradient>
  <radialGradient id="${u}l"><stop offset="0" stop-color="#fffbe6"/><stop offset=".6" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
  <g id="${u}w"><circle r="104" fill="#0c0c0c"/><circle r="104" fill="none" stroke="#262626" stroke-width="3" stroke-dasharray="6 10"/><circle r="80" fill="#1b1b1b"/><circle r="76" fill="none" stroke="${c}" stroke-width="3"/>
  <g fill="url(#${u}d)" stroke="#2c2c2c" stroke-width="2"><path d="M-6 -18 L-10 -74 L10 -74 L6 -18Z"/><path d="M-6 -18 L-10 -74 L10 -74 L6 -18Z" transform="rotate(72)"/><path d="M-6 -18 L-10 -74 L10 -74 L6 -18Z" transform="rotate(144)"/><path d="M-6 -18 L-10 -74 L10 -74 L6 -18Z" transform="rotate(216)"/><path d="M-6 -18 L-10 -74 L10 -74 L6 -18Z" transform="rotate(288)"/></g>
  <circle r="50" fill="none" stroke="#8d8d8d" stroke-width="7" stroke-dasharray="4 8" opacity=".8"/><circle r="20" fill="url(#${u}c)"/><circle r="7" fill="#333"/></g></defs>
  <ellipse cx="400" cy="452" rx="330" ry="14" fill="#3a1205" opacity=".35"/>
  <g${wa1}><use href="#${u}w" x="612" y="342"/></g>
  <path d="M470 300 L612 342" stroke="url(#${u}d)" stroke-width="22" stroke-linecap="round"/>
  <path d="M520 250 L560 300" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
  <path d="M440 312 C520 300 620 290 700 250 L712 268 C640 312 540 330 452 336Z" fill="url(#${u}d)"/>
  <path d="M640 262 L716 236 L726 262 L650 288Z" fill="url(#${u}c)"/>
  <path d="M300 220 L380 300 L470 300 L520 210Z" fill="#222"/>
  <rect x="352" y="238" width="122" height="88" rx="14" fill="url(#${u}d)"/><g stroke="#555" stroke-width="3"><path d="M362 254 H464"/><path d="M362 268 H464"/><path d="M362 282 H464"/><path d="M362 296 H464"/></g>
  <circle cx="440" cy="310" r="18" fill="url(#${u}c)"/><circle cx="440" cy="310" r="8" fill="#444"/>
  <path d="M352 300 C330 330 340 360 400 362 L470 356" stroke="url(#${u}c)" stroke-width="12" fill="none" stroke-linecap="round"/>
  <path d="M470 ${sport?150:160} C540 168 610 ${sport?176:182} 640 196 L628 214 C590 206 520 200 468 198Z" fill="#141414"/>
  <path d="M600 190 L720 ${sport?136:150} L730 ${sport?146:160} L660 210 L620 214Z" fill="url(#${u}t)"/><path d="M712 ${sport?140:154} L730 ${sport?146:160} L726 ${sport?156:170} L708 ${sport?152:166}Z" fill="#ff3b3b"/>
  <path d="M296 186 C320 ${prem?150:140} 400 120 470 138 C500 146 512 170 506 200 L470 214 L330 226 C306 222 290 206 296 186Z" fill="url(#${u}t)"/>
  <path d="M322 168 C360 140 430 134 478 148" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M330 226 L300 300 L338 300 L380 226Z" fill="${sport?c:'#2a2a2a'}" opacity="${sport?'.85':'1'}"/>
  <path d="M250 150 L188 342" stroke="${sport||prem?`url(#${u}g)`:`url(#${u}c)`}" stroke-width="18" stroke-linecap="round"/><path d="M270 156 L208 342" stroke="${sport||prem?`url(#${u}g)`:`url(#${u}c)`}" stroke-width="10" stroke-linecap="round" opacity=".8"/>
  <path d="M246 118 L322 106" stroke="#1a1a1a" stroke-width="10" stroke-linecap="round"/>
  <path d="M270 128 L318 150 L300 190 L254 168Z" fill="#191919"/>
  ${prem?`<circle cx="232" cy="146" r="36" fill="#1a1a1a"/><circle cx="232" cy="146" r="70" fill="url(#${u}l)" opacity=".7"/><circle cx="232" cy="146" r="26" fill="#fff8dc"/><circle cx="232" cy="146" r="26" fill="none" stroke="#999" stroke-width="5"/>`
  :`<path d="M206 140 C200 110 236 96 262 108 L280 128 L262 180 C236 182 212 168 206 140Z" fill="url(#${u}t)"/><circle cx="226" cy="146" r="60" fill="url(#${u}l)" opacity=".75"/><path d="M212 132 C214 120 230 116 240 122 L246 150 C236 158 216 154 212 132Z" fill="#fff8dc"/>`}
  ${sport?`<path d="M200 120 L262 60 L280 70 L240 128Z" fill="#111" opacity=".85"/>`:''}
  <g${wa2}><use href="#${u}w" x="188" y="342"/></g>
  <path d="M120 290 C140 250 210 236 250 250" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>
  </svg>`;
}
const ART_COLORS=['#e0262c','#1d1d1d','#1f5fd1'];
const photo=(m,i)=>`${ROOT}images/models/${m.slug}/${m.photos[i]}`;
function media(m,i,alt){
  return m.photos.length?`<img src="${esc(photo(m,i))}" alt="${esc(alt||m.name)}" loading="lazy" decoding="async">`:art(m.art,ART_COLORS[i%3]);
}

/* ---------- language ---------- */
function applyLang(l){
  L=l;document.documentElement.lang=l;document.body.classList.toggle('or',l==='or');
  $('lEn')?.setAttribute('aria-pressed',l==='en');$('lOr')?.setAttribute('aria-pressed',l==='or');
  document.querySelectorAll('[data-i]').forEach(e=>{const v=t(e.dataset.i);if(typeof v==='string')e.textContent=v});
  try{localStorage.setItem('sh-lang',l)}catch(e){}
  document.dispatchEvent(new Event('langchange'));
}

/* ---------- shared bits: nav, fab, contact, reveal ---------- */
function common(){
  const top=$('top');
  addEventListener('scroll',()=>top&&top.classList.toggle('solid',scrollY>40),{passive:true});
  $('lEn')&&($('lEn').onclick=()=>applyLang('en'));$('lOr')&&($('lOr').onclick=()=>applyLang('or'));
  document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa||`Hi ${S.name}, I have a question.`));
  document.querySelectorAll('[data-tel]').forEach(a=>a.href='tel:+'+S.phone);
  document.querySelectorAll('[data-phone]').forEach(e=>e.textContent=S.phoneDisplay);
  document.querySelectorAll('[data-maps]').forEach(a=>a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(S.mapsQuery));
  if(S.email){const p=$('mailP');if(p){p.hidden=false;p.innerHTML=`<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`}}
  const yr=$('yr');if(yr)yr.textContent=new Date().getFullYear();
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}

/* ---------- model cards rail ---------- */
function cardHTML(m){
  return `<a class="mcard glass" href="${ROOT}models/${m.slug}.html"><div class="ph">${media(m,0)}</div><div class="bd"><span class="seg">${esc(m.seg)}</span><h3>${esc(m.name)}</h3>
  <div class="price">${m.price?inr(m.price):esc(t('ask'))}${m.price?`<small>${esc(t('from'))}</small>`:''}</div>
  <div class="spec"><span><b>${m.cc}</b> cc</span><span>${esc(m.type==='bike'?t('manual'):t('auto'))}</span></div><span class="more">${esc(t('view'))}</span></div></a>`;
}
function rail(el,list){el.innerHTML=list.map(cardHTML).join('')}
function railArrows(railEl,prev,next){
  const go=d=>{const c=railEl.firstElementChild;const w=c?c.getBoundingClientRect().width+18:300;railEl.scrollBy({left:d*w,behavior:'smooth'})};
  prev.onclick=()=>go(-1);next.onclick=()=>go(1);
  railEl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
}

/* ---------- forms ---------- */
function check(name,phone,errEl,date){
  const p=phone.replace(/\D/g,'').slice(-10);
  if(!name.trim()){errEl.textContent=t('errName');return null}
  if(p.length!==10){errEl.textContent=t('errPhone');return null}
  if(date!==undefined&&!date){errEl.textContent=t('errDate');return null}
  errEl.textContent='';return p;
}
function sendWa(url,done){done.querySelector('a').href=url;done.classList.add('show');try{window.open(url,'_blank','noopener')}catch(e){}}
function modelOptions(){return M.map(m=>`<option>${esc(m.name)}</option>`).join('')}

/* ---------- HOME ---------- */
function home(){
  // banner media
  const hero=$('home');
  if(S.heroVideo||S.heroImage){
    const box=document.createElement('div');box.className='hero-media';
    box.innerHTML=S.heroVideo?`<video autoplay muted loop playsinline ${S.heroImage?`poster="${esc(S.heroImage)}"`:''}><source src="${esc(S.heroVideo)}" type="video/mp4"></video>`:`<img src="${esc(S.heroImage)}" alt="">`;
    hero.prepend(box);hero.classList.add('has-media');
  }
  const bike=$('bike');bike.innerHTML=art('commuter','#e0262c',{hero:true});
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, giant=document.querySelector('.giant');
  $('stage').addEventListener('pointermove',e=>{if(reduce||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();bike.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg');bike.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*8+'deg')});
  $('stage').addEventListener('pointerleave',()=>{bike.style.setProperty('--ry','0deg');bike.style.setProperty('--rx','0deg')});
  let tick=false;
  const onScroll=()=>{const y=scrollY;if(!reduce&&y<1200){giant.style.setProperty('--gy',y*.25+'px');bike.style.setProperty('--by',y*-.08+'px');['wf','wr'].forEach(w=>$(w)&&$(w).style.setProperty('--spin',-y*.9+'deg'))}tick=false};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
  bike.addEventListener('animationend',e=>{if(e.target===bike)bike.style.animation='none'});
  $('mCount').textContent=M.length;

  // showroom rail
  let tab='bike';const r=$('rail');
  const draw=()=>rail(r,M.filter(m=>m.type===tab));
  const setTab=x=>{tab=x;$('tB').setAttribute('aria-selected',x==='bike');$('tS').setAttribute('aria-selected',x==='scooter');draw();r.scrollTo({left:0})};
  $('tB').onclick=()=>setTab('bike');$('tS').onclick=()=>setTab('scooter');
  railArrows(r,$('rPrev'),$('rNext'));

  // service tiles
  const icons={free:'M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z',paid:'M4 7h16M4 12h16M4 17h10',oil:'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z',repair:'M14 6l4 4-8 8H6v-4z M16 4l4 4',accident:'M12 3l9 16H3z M12 9v4 M12 16v1',tyre:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z'};
  const tiles=()=>{$('tiles').innerHTML=Object.keys(icons).map(k=>`<div class="tile glass"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg><b>${esc(t('svc')[k])}</b><span>${esc(t('svcD')[k])}</span></div>`).join('')};

  // selects
  const selects=()=>{
    for(const id of ['rModel','sModel']){const v=$(id).value;$(id).innerHTML=modelOptions()+(id==='sModel'?'<option>Other Hero model</option>':'');if(v)$(id).value=v}
    const ev=$('eModel').value;$('eModel').innerHTML=M.filter(m=>m.price).map(m=>`<option value="${m.price}">${esc(m.name)}</option>`).join('');if(ev)$('eModel').value=ev;
    const sv=$('sType').value;$('sType').innerHTML=['free','paid','oil','repair','accident','tyre','check'].map(k=>`<option value="${k}">${esc(t('svc')[k])}</option>`).join('');if(sv)$('sType').value=sv;
  };
  const q=new URLSearchParams(location.search).get('model');

  $('fRide').addEventListener('submit',e=>{e.preventDefault();
    const p=check($('rName').value,$('rPhone').value,$('rErr'));if(!p)return;
    const ty=document.querySelector('input[name=rType]:checked').value;
    sendWa(wa(`*${W[ty]}* – ${S.name} ${S.city}\nName: ${$('rName').value.trim()}\nPhone: ${p}\nModel: ${$('rModel').value}`+($('rDate').value?`\nPreferred date: ${$('rDate').value}`:'')+($('rMsg').value.trim()?`\nMessage: ${$('rMsg').value.trim()}`:'')),$('rDone'))});
  $('fSvc').addEventListener('submit',e=>{e.preventDefault();
    const p=check($('sName').value,$('sPhone').value,$('sErr'),$('sDate').value);if(!p)return;
    sendWa(wa(`*Service booking* – ${S.name} ${S.city}\nName: ${$('sName').value.trim()}\nPhone: ${p}\nModel: ${$('sModel').value}`+($('sReg').value.trim()?`\nReg. no: ${$('sReg').value.trim().toUpperCase()}`:'')+`\nService: ${T.en.svc[$('sType').value]}\nPreferred date: ${$('sDate').value}`+($('sKm').value.trim()?`\nOdometer: ${$('sKm').value.trim()} km`:'')+($('sMsg').value.trim()?`\nProblem: ${$('sMsg').value.trim()}`:'')),$('sDone'))});

  // EMI
  const emi=()=>{
    const price=Math.max(0,+$('ePrice').value||0);$('eDown').max=Math.max(0,Math.floor(price*.9/1000)*1000);
    const down=Math.min(+$('eDown').value,+$('eDown').max),n=+$('eTen').value,P=Math.max(0,price-down),e=emiCalc(P,+$('eRate').value,n);
    $('oDown').textContent=inr(down);$('oRate').textContent=(+$('eRate').value).toFixed(2)+'%';$('oTen').textContent=n+' '+t('months');
    $('oEmi').textContent=inr(e);$('oLoan').textContent=inr(P);$('oInt').textContent=inr(e*n-P);$('oTot').textContent=inr(e*n+down);
    const name=$('eModel').selectedOptions[0]?.textContent||'';
    $('eAsk').href=wa(`Hi ${S.name}, I'm interested in the ${name}. Down payment about ${inr(down)}, ${n} months. Please share current offers and EMI options.`);
  };
  $('eModel').addEventListener('change',()=>{$('ePrice').value=$('eModel').value;emi()});
  ['ePrice','eDown','eRate','eTen'].forEach(id=>$(id).addEventListener('input',emi));
  $('rDate').min=today();$('sDate').min=today();

  document.addEventListener('langchange',()=>{draw();tiles();selects();emi()});
  selects();$('eModel').value='77777';$('ePrice').value=77777;$('eDown').value=15000;$('eRate').value=9.5;$('eTen').value=36;
  if(q){const m=M.find(x=>x.slug===q);if(m){selects();$('rModel').value=m.name}}
}

/* ---------- MODEL PAGE ---------- */
function model(){
  const m=M.find(x=>x.slug===document.body.dataset.model);if(!m)return;
  const n=Math.max(m.photos.length,3), slides=$('slides'), thumbs=$('thumbs');
  const build=()=>{
    slides.innerHTML=Array.from({length:n},(_,i)=>`<figure class="slide" id="s${i}">${media(m,i,`${m.name} photo ${i+1}`)}${m.photos.length?'':`<figcaption>${esc(t('illus'))}</figcaption>`}</figure>`).join('');
    thumbs.innerHTML=Array.from({length:n},(_,i)=>`<button aria-label="Photo ${i+1}" data-i="${''}" data-k="${i}">${media(m,i)}</button>`).join('').replace(/ data-i=""/g,'');
  };
  build();
  let cur=0;const set=i=>{cur=(i+n)%n;slides.scrollTo({left:slides.clientWidth*cur,behavior:'smooth'})};
  const mark=()=>{cur=Math.round(slides.scrollLeft/slides.clientWidth);$('count').textContent=`${cur+1} / ${n}`;thumbs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',i===cur))};
  slides.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});
  $('gPrev').onclick=()=>set(cur-1);$('gNext').onclick=()=>set(cur+1);
  thumbs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)set(+b.dataset.k)});
  document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight')set(cur+1);if(e.key==='ArrowLeft')set(cur-1)});
  mark();
  const fill=()=>{
    $('mPriceV').textContent=m.price?inr(m.price):t('ask');
    $('fEngine').textContent=m.cc+' cc';$('fType').textContent=m.type==='bike'?t('bikeT'):t('scootT');$('fBox').textContent=m.type==='bike'?t('manual'):t('auto');$('fSeg').textContent=m.seg;
    if(m.price){$('emiBox').hidden=false;$('mEmiV').textContent=inr(emiCalc(m.price*.8,9.5,36))}
    $('aRide').href=wa(`*Test ride request* – ${S.name} ${S.city}\nModel: ${m.name}\nPlease share a convenient time.`);
    $('aPrice').href=wa(`*On-road price enquiry* – ${S.name} ${S.city}\nModel: ${m.name}\nPlease share the on-road price in Bhadrak and available colours.`);
    rail($('others'),M.filter(x=>x.slug!==m.slug&&x.type===m.type).concat(M.filter(x=>x.type!==m.type)).slice(0,8));
    if(!m.photos.length)build(),mark();
  };
  railArrows($('others'),$('oPrev'),$('oNext'));
  document.addEventListener('langchange',fill);fill();
}

/* ---------- boot ---------- */
common();
if(document.body.dataset.page==='home')home();
if(document.body.dataset.page==='model')model();
let saved='en';try{saved=localStorage.getItem('sh-lang')||'en'}catch(e){}
applyLang(saved);
})();
