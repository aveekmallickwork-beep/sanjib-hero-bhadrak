/* Sanjib Hero Bhadrak — shared site script (home + model pages) */
(function(){
'use strict';
const S=window.SITE, M=window.MODELS;
const T={en:{f1:'LED headlamp',f2:'Cruise control*',f3:'Colour LCD + Bluetooth',f4:'3 ride modes',fnote:'*Cruise control on disc variant',aH1:'Step into the',aEm:'spotlight',aP:'The new Glamour X 125 is here — with cruise control and ride modes. Test ride it today at Baral Pokhari, Charampa.',priceLbl:'Glamour X 125 · from',kick:'Authorised Hero showroom · Bhadrak',lpA:'Every',lpB:'One showroom.',lpP:'Motorcycles, scooters and VIDA electric — test ride any of them today, with easy EMI and genuine service.',navModels:'Models',navRide:'Test ride',navService:'Service',navEmi:'EMI',navContact:'Contact',navCta:'Book test ride',
hl:'Ride home a Hero you can trust',hlp:'New bikes and scooters, test rides, easy EMI and genuine service — at Baral Pokhari, Charampa.',hExplore:'Explore models',hr:'Sales & Service',hrp:"Bhadrak's authorised Hero showroom. Choose it, test ride it, finance it and keep it running — with one team you know.",
s2:'Open',s3:'Book on',s4:'Call us',hcT:'Your partner in every ride',hcP:'Free and paid services, oil change and repairs. Book your slot in under a minute.',
catT:'Explore the range',catP:'Swipe through the line-up. Open any model for its gallery, price and a test ride.',tabBikes:'Motorcycles',tabScoot:'Scooters',tabEv:'VIDA Electric',electric:'Electric',sBattery:'Battery',sRange:'Range',sTop:'Top speed',sMotor:'Motor',sNotes:'Notes',askColours:'Ask us on WhatsApp for the colours in stock.',
from:'Starting ex-showroom',ask:'Call for price',view:'View model →',manual:'Manual',auto:'Automatic',priceNote:"Starting ex-showroom prices at Sanjib Hero, Bhadrak. Open any model to see all its versions and prices. For the on-road price, colours and stock, call or WhatsApp us.",
rideT:'Book a test ride',rideP:'Your details go straight to our sales team on WhatsApp.',fName:'Your name',fPhone:'Phone number',fModel:'Model',optRide:'Test ride',optPrice:'On-road price',optEmi:'Finance / EMI',optExch:'Exchange old bike',fDate:'Preferred date',fMsg:'Message (optional)',send:'Send on WhatsApp',doneTxt:"Your message is ready. If WhatsApp didn't open, tap here:",openWa:'Open WhatsApp',
svcHead:'Service that keeps you riding',svcIntro:'Book any of these in a minute. Our workshop team confirms your slot on WhatsApp.',
svcT:'Book a service',svcP:'Pick a service type and date — we will confirm on WhatsApp.',fReg:'Registration number',fSvcType:'Service type',fKm:'Odometer (km, optional)',fIssue:'Any problem we should know about?',
svc:{free:'Free service',paid:'Paid / periodic service',oil:'Engine oil change',repair:'General repair',accident:'Accident repair',tyre:'Tyre / brake work',check:'General check-up'},
svcD:{free:'Your scheduled free services, on time.',paid:'Periodic service to keep the engine healthy.',oil:'Quick oil change while you wait.',repair:'Noises, starting trouble, electricals.',accident:'Body and frame repair after a fall.',tyre:'Tyres, tubes, brake pads and shoes.'},
errName:'Please enter your name.',errPhone:'Please enter a 10-digit mobile number.',errDate:'Please choose a date.',
emiT:'Plan your EMI',emiP:"Pick a model, set your down payment and see your monthly EMI. Ask us about this month's offers and exchange bonus.",ePrice:'Bike price (₹)',eDown:'Down payment',eRate:'Interest rate (yearly)',eTen:'Tenure',months:'months',eMonthly:'Monthly EMI',eLoan:'Loan amount',eInt:'Total interest',eTotal:'Total payable',eAskBtn:'Ask about offers on WhatsApp',eNote:'Estimate only. Actual rate, processing fee and approval depend on the finance partner.',
conT:'Visit us in Bhadrak',addr:'Address',dir:'Get directions',callT:'Call or WhatsApp',callBtn:'Call now',hrsT:'Opening hours',hrsSub:'Sales and service desk',foot:'Sanjib Hero, Bhadrak · Authorised Hero MotoCorp sales & service',
home:'Home',models:'Models',engine:'Engine',body:'Type',gearbox:'Gearbox',segment:'Segment',mPriceNote:'Starting ex-showroom price at our showroom. See every version and its price below.',verT:'Versions & prices',verCol:'Version',exCol:'Ex-showroom',enq:'Enquire',nVer:'versions',verNote:'Ex-showroom prices at Sanjib Hero, Bhadrak. On-road price adds RTO and insurance — ask us for the final figure.',
mRide:'Book a test ride',mPrice:'Get on-road price',mCall:'Call showroom',mEmi:'EMI from',perMonth:'/month*',mEmiNote:'*36 months, 20% down, 9.5% yearly — estimate only.',others:'More models',soon:'Real showroom photos coming soon.',soonShort:'Photo coming soon',askPhotos:'Ask us for photos on WhatsApp →',fMileage:'Mileage',fPowerL:'Power',specsT:'Specifications',coloursT:'Colour options',sEngine:'Engine',sPower:'Max power',sTorque:'Max torque',sGear:'Gearbox',sMileage:'Mileage',sTank:'Fuel tank',sWeight:'Kerb weight',claimed:'(claimed)',specNote:'Manufacturer-claimed figures; they can differ slightly by variant. Colours depend on variant and stock.',official:'Full specifications on heromotocorp.com ↗',bikeT:'Motorcycle',scootT:'Scooter'},
or:{f1:'LED ହେଡଲ୍ୟାମ୍ପ',f2:'କ୍ରୁଜ୍ କଣ୍ଟ୍ରୋଲ୍*',f3:'କଲର LCD + ବ୍ଲୁଟୁଥ୍',f4:'୩ଟି ରାଇଡ୍ ମୋଡ୍',fnote:'*କ୍ରୁଜ୍ କଣ୍ଟ୍ରୋଲ୍ ଡିସ୍କ ଭାରିଆଣ୍ଟରେ',aH1:'ଲାଇମଲାଇଟ୍‌କୁ',aEm:'ଆସନ୍ତୁ',aP:'ନୂଆ Glamour X 125 ଆସିଗଲା — କ୍ରୁଜ୍ କଣ୍ଟ୍ରୋଲ୍ ଓ ରାଇଡ୍ ମୋଡ୍ ସହ। ଆଜି ହିଁ ବରାଳ ପୋଖରୀ, ଚରମ୍ପାରେ ଟେଷ୍ଟ ରାଇଡ୍ କରନ୍ତୁ।',priceLbl:'Glamour X 125 · ଆରମ୍ଭ',kick:'ଅନୁମୋଦିତ ହିରୋ ସୋରୁମ୍ · ଭଦ୍ରକ',lpA:'ପ୍ରତ୍ୟେକ',lpB:'ଗୋଟିଏ ସୋରୁମ୍।',lpP:'ମୋଟରସାଇକେଲ୍, ସ୍କୁଟର ଓ VIDA ଇଲେକ୍ଟ୍ରିକ୍ — ଆଜି ହିଁ ଯେକୌଣସିର ଟେଷ୍ଟ ରାଇଡ୍ ନିଅନ୍ତୁ, ସହଜ EMI ଓ ଅସଲି ସର୍ଭିସ ସହ।',navModels:'ମଡେଲ୍',navRide:'ଟେଷ୍ଟ ରାଇଡ୍',navService:'ସର୍ଭିସ',navEmi:'EMI',navContact:'ଯୋଗାଯୋଗ',navCta:'ଟେଷ୍ଟ ରାଇଡ୍ ବୁକ୍',
hl:'ଭରସାର ହିରୋ ନେଇ ଘରକୁ ଫେରନ୍ତୁ',hlp:'ନୂଆ ବାଇକ୍ ଓ ସ୍କୁଟର, ଟେଷ୍ଟ ରାଇଡ୍, ସହଜ EMI ଓ ଅସଲି ସର୍ଭିସ — ବରାଳ ପୋଖରୀ, ଚରମ୍ପାରେ।',hExplore:'ମଡେଲ୍ ଦେଖନ୍ତୁ',hr:'ବିକ୍ରି ଓ ସର୍ଭିସ',hrp:'ଭଦ୍ରକର ଅନୁମୋଦିତ ହିରୋ ସୋରୁମ୍। ଗାଡ଼ି ବାଛନ୍ତୁ, ଟେଷ୍ଟ ରାଇଡ୍ କରନ୍ତୁ, ଫାଇନାନ୍ସ କରନ୍ତୁ ଓ ଚଳାଉଥାନ୍ତୁ — ଏକ ପରିଚିତ ଟିମ୍ ସହ।',
s2:'ଖୋଲା ସମୟ',s3:'ବୁକିଂ',s4:'କଲ୍ କରନ୍ତୁ',hcT:'ପ୍ରତି ଯାତ୍ରାରେ ଆପଣଙ୍କ ସାଥୀ',hcP:'ମାଗଣା ଓ ପେଡ୍ ସର୍ଭିସ, ଅଏଲ୍ ବଦଳ ଓ ମରାମତି। ଏକ ମିନିଟରେ ସ୍ଲଟ୍ ବୁକ୍ କରନ୍ତୁ।',
catT:'ସମସ୍ତ ମଡେଲ୍ ଦେଖନ୍ତୁ',catP:'ସ୍ୱାଇପ୍ କରି ମଡେଲ୍ ଦେଖନ୍ତୁ। ଫଟୋ, ମୂଲ୍ୟ ଓ ଟେଷ୍ଟ ରାଇଡ୍ ପାଇଁ ଯେକୌଣସି ମଡେଲ୍ ଖୋଲନ୍ତୁ।',tabBikes:'ମୋଟରସାଇକେଲ୍',tabScoot:'ସ୍କୁଟର',tabEv:'VIDA ଇଲେକ୍ଟ୍ରିକ୍',electric:'ଇଲେକ୍ଟ୍ରିକ୍',sBattery:'ବ୍ୟାଟେରୀ',sRange:'ରେଞ୍ଜ',sTop:'ସର୍ବାଧିକ ଗତି',sMotor:'ମୋଟର',sNotes:'ଟିପ୍ପଣୀ',askColours:'ଷ୍ଟକ୍‌ରେ ଥିବା ରଙ୍ଗ ପାଇଁ ହ୍ୱାଟସଆପ୍‌ରେ ପଚାରନ୍ତୁ।',
from:'ଆରମ୍ଭ ଏକ୍ସ-ସୋରୁମ୍ ମୂଲ୍ୟ',ask:'ମୂଲ୍ୟ ପାଇଁ କଲ୍ କରନ୍ତୁ',view:'ମଡେଲ୍ ଦେଖନ୍ତୁ →',manual:'ମାନୁଆଲ୍',auto:'ଅଟୋମାଟିକ୍',priceNote:'ସଞ୍ଜିବ ହିରୋ, ଭଦ୍ରକର ଆରମ୍ଭ ଏକ୍ସ-ସୋରୁମ୍ ମୂଲ୍ୟ। ସବୁ ଭାରିଆଣ୍ଟ ଓ ମୂଲ୍ୟ ପାଇଁ ଯେକୌଣସି ମଡେଲ୍ ଖୋଲନ୍ତୁ। ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟ, ରଙ୍ଗ ଓ ଷ୍ଟକ୍ ପାଇଁ ଆମକୁ କଲ୍ ବା ହ୍ୱାଟସଆପ୍ କରନ୍ତୁ।',
rideT:'ଟେଷ୍ଟ ରାଇଡ୍ ବୁକ୍ କରନ୍ତୁ',rideP:'ଆପଣଙ୍କ ବିବରଣୀ ସିଧା ହ୍ୱାଟସଆପ୍‌ରେ ଆମ ସେଲ୍ସ ଟିମ୍ ପାଖରେ ପହଞ୍ଚିବ।',fName:'ଆପଣଙ୍କ ନାମ',fPhone:'ଫୋନ୍ ନମ୍ବର',fModel:'ମଡେଲ୍',optRide:'ଟେଷ୍ଟ ରାଇଡ୍',optPrice:'ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟ',optEmi:'ଫାଇନାନ୍ସ / EMI',optExch:'ପୁରୁଣା ଗାଡ଼ି ବଦଳ',fDate:'ପସନ୍ଦର ତାରିଖ',fMsg:'ବାର୍ତ୍ତା (ଇଚ୍ଛାଧୀନ)',send:'ହ୍ୱାଟସଆପ୍‌ରେ ପଠାନ୍ତୁ',doneTxt:'ଆପଣଙ୍କ ବାର୍ତ୍ତା ପ୍ରସ୍ତୁତ। ହ୍ୱାଟସଆପ୍ ନ ଖୋଲିଲେ ଏଠାରେ ଦବାନ୍ତୁ:',openWa:'ହ୍ୱାଟସଆପ୍ ଖୋଲନ୍ତୁ',
svcHead:'ଆପଣଙ୍କ ଗାଡ଼ି ସଦା ଚାଲୁ ରଖିବା ସର୍ଭିସ',svcIntro:'ଏଥିରୁ ଯେକୌଣସି ଏକ ମିନିଟରେ ବୁକ୍ କରନ୍ତୁ। ଆମ ୱର୍କସପ୍ ଟିମ୍ ହ୍ୱାଟସଆପ୍‌ରେ ସ୍ଲଟ୍ ନିଶ୍ଚିତ କରିବ।',
svcT:'ସର୍ଭିସ ବୁକ୍ କରନ୍ତୁ',svcP:'ସର୍ଭିସ ପ୍ରକାର ଓ ତାରିଖ ବାଛନ୍ତୁ — ଆମେ ହ୍ୱାଟସଆପ୍‌ରେ ନିଶ୍ଚିତ କରିବୁ।',fReg:'ରେଜିଷ୍ଟ୍ରେସନ୍ ନମ୍ବର',fSvcType:'ସର୍ଭିସ ପ୍ରକାର',fKm:'ଓଡୋମିଟର (କି.ମି., ଇଚ୍ଛାଧୀନ)',fIssue:'କିଛି ସମସ୍ୟା ଅଛି କି?',
svc:{free:'ମାଗଣା ସର୍ଭିସ',paid:'ପେଡ୍ / ନିୟମିତ ସର୍ଭିସ',oil:'ଇଞ୍ଜିନ୍ ଅଏଲ୍ ବଦଳ',repair:'ସାଧାରଣ ମରାମତି',accident:'ଦୁର୍ଘଟଣା ମରାମତି',tyre:'ଟାୟାର / ବ୍ରେକ୍ କାମ',check:'ସାଧାରଣ ଯାଞ୍ଚ'},
svcD:{free:'ଆପଣଙ୍କ ମାଗଣା ସର୍ଭିସ, ଠିକ୍ ସମୟରେ।',paid:'ଇଞ୍ଜିନ୍ ସୁସ୍ଥ ରଖିବା ପାଇଁ ନିୟମିତ ସର୍ଭିସ।',oil:'ଅପେକ୍ଷା କରୁ କରୁ ଅଏଲ୍ ବଦଳ।',repair:'ଶବ୍ଦ, ଷ୍ଟାର୍ଟ ସମସ୍ୟା, ଇଲେକ୍ଟ୍ରିକାଲ୍।',accident:'ଦୁର୍ଘଟଣା ପରେ ବଡି ଓ ଫ୍ରେମ୍ ମରାମତି।',tyre:'ଟାୟାର, ଟ୍ୟୁବ୍, ବ୍ରେକ୍ ପ୍ୟାଡ୍।'},
errName:'ଦୟାକରି ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ।',errPhone:'ଦୟାକରି ୧୦ ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।',errDate:'ଦୟାକରି ଏକ ତାରିଖ ବାଛନ୍ତୁ।',
emiT:'ଆପଣଙ୍କ EMI ଯୋଜନା',emiP:'ମଡେଲ୍ ବାଛନ୍ତୁ, ଡାଉନ୍ ପେମେଣ୍ଟ ସେଟ୍ କରନ୍ତୁ ଓ ମାସିକ EMI ଦେଖନ୍ତୁ। ଏହି ମାସର ଅଫର୍ ଓ ଏକ୍ସଚେଞ୍ଜ ବୋନସ୍ ବିଷୟରେ ପଚାରନ୍ତୁ।',ePrice:'ଗାଡ଼ି ମୂଲ୍ୟ (₹)',eDown:'ଡାଉନ୍ ପେମେଣ୍ଟ',eRate:'ସୁଧ ହାର (ବାର୍ଷିକ)',eTen:'ଅବଧି',months:'ମାସ',eMonthly:'ମାସିକ EMI',eLoan:'ଋଣ ପରିମାଣ',eInt:'ମୋଟ ସୁଧ',eTotal:'ମୋଟ ପରିଶୋଧ',eAskBtn:'ହ୍ୱାଟସଆପ୍‌ରେ ଅଫର୍ ପଚାରନ୍ତୁ',eNote:'ଏହା କେବଳ ଆକଳନ। ପ୍ରକୃତ ସୁଧ ହାର, ପ୍ରୋସେସିଂ ଫି ଓ ଅନୁମୋଦନ ଫାଇନାନ୍ସ ସଂସ୍ଥା ଉପରେ ନିର୍ଭର କରେ।',
conT:'ଭଦ୍ରକରେ ଆମ ପାଖକୁ ଆସନ୍ତୁ',addr:'ଠିକଣା',dir:'ରାସ୍ତା ଦେଖନ୍ତୁ',callT:'କଲ୍ ବା ହ୍ୱାଟସଆପ୍',callBtn:'ବର୍ତ୍ତମାନ କଲ୍ କରନ୍ତୁ',hrsT:'ଖୋଲା ସମୟ',hrsSub:'ସେଲ୍ସ ଓ ସର୍ଭିସ ଡେସ୍କ',foot:'ସଞ୍ଜିବ ହିରୋ, ଭଦ୍ରକ · ଅନୁମୋଦିତ ହିରୋ ମୋଟୋକର୍ପ ବିକ୍ରି ଓ ସର୍ଭିସ',
home:'ମୂଳ ପୃଷ୍ଠା',models:'ମଡେଲ୍',engine:'ଇଞ୍ଜିନ୍',body:'ପ୍ରକାର',gearbox:'ଗିଅରବକ୍ସ',segment:'ଶ୍ରେଣୀ',mPriceNote:'ଆମ ସୋରୁମ୍‌ର ଆରମ୍ଭ ଏକ୍ସ-ସୋରୁମ୍ ମୂଲ୍ୟ। ତଳେ ସବୁ ଭାରିଆଣ୍ଟ ଓ ମୂଲ୍ୟ ଦେଖନ୍ତୁ।',verT:'ଭାରିଆଣ୍ଟ ଓ ମୂଲ୍ୟ',verCol:'ଭାରିଆଣ୍ଟ',exCol:'ଏକ୍ସ-ସୋରୁମ୍',enq:'ପଚାରନ୍ତୁ',nVer:'ଟି ଭାରିଆଣ୍ଟ',verNote:'ସଞ୍ଜିବ ହିରୋ, ଭଦ୍ରକର ଏକ୍ସ-ସୋରୁମ୍ ମୂଲ୍ୟ। ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟରେ RTO ଓ ଇନସୁରାନ୍ସ ଯୋଗ ହୁଏ — ଚୂଡ଼ାନ୍ତ ମୂଲ୍ୟ ପାଇଁ ଆମକୁ ପଚାରନ୍ତୁ।',
mRide:'ଟେଷ୍ଟ ରାଇଡ୍ ବୁକ୍ କରନ୍ତୁ',mPrice:'ଅନ୍-ରୋଡ୍ ମୂଲ୍ୟ ଜାଣନ୍ତୁ',mCall:'ସୋରୁମ୍‌କୁ କଲ୍',mEmi:'EMI ଆରମ୍ଭ',perMonth:'/ମାସ*',mEmiNote:'*୩୬ ମାସ, ୨୦% ଡାଉନ୍, ୯.୫% ବାର୍ଷିକ — କେବଳ ଆକଳନ।',others:'ଅନ୍ୟ ମଡେଲ୍',soon:'ସୋରୁମ୍‌ର ପ୍ରକୃତ ଫଟୋ ଶୀଘ୍ର ଆସୁଛି।',soonShort:'ଫଟୋ ଶୀଘ୍ର ଆସୁଛି',askPhotos:'ହ୍ୱାଟସଆପ୍‌ରେ ଫଟୋ ମାଗନ୍ତୁ →',fMileage:'ମାଇଲେଜ୍',fPowerL:'ପାୱାର',specsT:'ବିଶେଷ ବିବରଣୀ',coloursT:'ରଙ୍ଗ ବିକଳ୍ପ',sEngine:'ଇଞ୍ଜିନ୍',sPower:'ସର୍ବାଧିକ ପାୱାର',sTorque:'ସର୍ବାଧିକ ଟର୍କ',sGear:'ଗିଅରବକ୍ସ',sMileage:'ମାଇଲେଜ୍',sTank:'ଇନ୍ଧନ ଟ୍ୟାଙ୍କ',sWeight:'ଓଜନ',claimed:'(ଦାବି କରାଯାଇଥିବା)',specNote:'ନିର୍ମାତାଙ୍କ ଦାବି କରାଯାଇଥିବା ତଥ୍ୟ; ଭାରିଆଣ୍ଟ ଅନୁସାରେ ସାମାନ୍ୟ ଭିନ୍ନ ହୋଇପାରେ। ରଙ୍ଗ ଭାରିଆଣ୍ଟ ଓ ଷ୍ଟକ୍ ଉପରେ ନିର୍ଭର କରେ।',official:'ସମ୍ପୂର୍ଣ୍ଣ ବିବରଣୀ heromotocorp.com ରେ ↗',bikeT:'ମୋଟରସାଇକେଲ୍',scootT:'ସ୍କୁଟର'},
hi:{f1:'LED हेडलैंप',f2:'क्रूज़ कंट्रोल*',f3:'कलर LCD + ब्लूटूथ',f4:'3 राइड मोड',fnote:'*क्रूज़ कंट्रोल डिस्क वेरिएंट में',aH1:'स्पॉटलाइट में',aEm:'कदम रखें',aP:'नई Glamour X 125 आ गई है — क्रूज़ कंट्रोल और राइड मोड्स के साथ। आज ही बराल पोखरी, चरम्पा में टेस्ट राइड लें।',priceLbl:'Glamour X 125 · शुरुआत',kick:'अधिकृत हीरो शोरूम · भद्रक',lpA:'हर',lpB:'एक शोरूम।',lpP:'मोटरसाइकिल, स्कूटर और VIDA इलेक्ट्रिक — आज ही किसी की भी टेस्ट राइड लें, आसान EMI और असली सर्विस के साथ।',navModels:'मॉडल',navRide:'टेस्ट राइड',navService:'सर्विस',navEmi:'EMI',navContact:'संपर्क',navCta:'टेस्ट राइड बुक करें',
hl:'भरोसेमंद हीरो के साथ घर लौटें',hlp:'नई बाइक और स्कूटर, टेस्ट राइड, आसान EMI और असली सर्विस — बराल पोखरी, चरम्पा में।',hExplore:'मॉडल देखें',hr:'सेल्स और सर्विस',hrp:'भद्रक का अधिकृत हीरो शोरूम। गाड़ी चुनें, टेस्ट राइड लें, फाइनेंस कराएं और चलाते रहें — एक भरोसेमंद टीम के साथ।',
s2:'खुला समय',s3:'बुकिंग',s4:'कॉल करें',hcT:'हर सफ़र में आपका साथी',hcP:'फ्री और पेड सर्विस, ऑयल चेंज और रिपेयर। एक मिनट में अपना स्लॉट बुक करें।',
catT:'पूरी रेंज देखें',catP:'स्वाइप करके मॉडल देखें। फोटो, कीमत और टेस्ट राइड के लिए कोई भी मॉडल खोलें।',tabBikes:'मोटरसाइकिल',tabScoot:'स्कूटर',tabEv:'VIDA इलेक्ट्रिक',electric:'इलेक्ट्रिक',sBattery:'बैटरी',sRange:'रेंज',sTop:'टॉप स्पीड',sMotor:'मोटर',sNotes:'नोट्स',askColours:'स्टॉक में उपलब्ध रंगों के लिए WhatsApp पर पूछें।',
from:'शुरुआती एक्स-शोरूम कीमत',ask:'कीमत के लिए कॉल करें',view:'मॉडल देखें →',manual:'मैनुअल',auto:'ऑटोमैटिक',priceNote:'संजीब हीरो, भद्रक की शुरुआती एक्स-शोरूम कीमतें। सभी वेरिएंट और कीमतें देखने के लिए कोई भी मॉडल खोलें। ऑन-रोड कीमत, रंग और स्टॉक के लिए हमें कॉल या WhatsApp करें।',
rideT:'टेस्ट राइड बुक करें',rideP:'आपकी जानकारी सीधे WhatsApp पर हमारी सेल्स टीम तक पहुंचेगी।',fName:'आपका नाम',fPhone:'फोन नंबर',fModel:'मॉडल',optRide:'टेस्ट राइड',optPrice:'ऑन-रोड कीमत',optEmi:'फाइनेंस / EMI',optExch:'पुरानी गाड़ी एक्सचेंज',fDate:'पसंदीदा तारीख',fMsg:'संदेश (वैकल्पिक)',send:'WhatsApp पर भेजें',doneTxt:'आपका संदेश तैयार है। अगर WhatsApp नहीं खुला, तो यहां टैप करें:',openWa:'WhatsApp खोलें',
svcHead:'सर्विस जो आपको चलाती रहे',svcIntro:'इनमें से कोई भी सर्विस एक मिनट में बुक करें। हमारी वर्कशॉप टीम WhatsApp पर आपका स्लॉट पक्का करेगी।',
svcT:'सर्विस बुक करें',svcP:'सर्विस का प्रकार और तारीख चुनें — हम WhatsApp पर पुष्टि करेंगे।',fReg:'रजिस्ट्रेशन नंबर',fSvcType:'सर्विस का प्रकार',fKm:'ओडोमीटर (किमी, वैकल्पिक)',fIssue:'कोई समस्या जो हमें पता होनी चाहिए?',
svc:{free:'फ्री सर्विस',paid:'पेड / नियमित सर्विस',oil:'इंजन ऑयल बदलना',repair:'सामान्य रिपेयर',accident:'दुर्घटना रिपेयर',tyre:'टायर / ब्रेक का काम',check:'सामान्य जांच'},
svcD:{free:'आपकी तय फ्री सर्विस, समय पर।',paid:'इंजन को स्वस्थ रखने के लिए नियमित सर्विस।',oil:'इंतज़ार करते-करते ऑयल चेंज।',repair:'आवाज़, स्टार्टिंग की दिक्कत, इलेक्ट्रिकल।',accident:'गिरने के बाद बॉडी और फ्रेम रिपेयर।',tyre:'टायर, ट्यूब, ब्रेक पैड और शू।'},
errName:'कृपया अपना नाम लिखें।',errPhone:'कृपया 10 अंकों का मोबाइल नंबर दें।',errDate:'कृपया एक तारीख चुनें।',
emiT:'अपनी EMI प्लान करें',emiP:'मॉडल चुनें, डाउन पेमेंट तय करें और मासिक EMI देखें। इस महीने के ऑफर और एक्सचेंज बोनस के बारे में पूछें।',ePrice:'गाड़ी की कीमत (₹)',eDown:'डाउन पेमेंट',eRate:'ब्याज दर (सालाना)',eTen:'अवधि',months:'महीने',eMonthly:'मासिक EMI',eLoan:'लोन राशि',eInt:'कुल ब्याज',eTotal:'कुल भुगतान',eAskBtn:'WhatsApp पर ऑफर पूछें',eNote:'केवल अनुमान। असली ब्याज दर, प्रोसेसिंग फीस और मंज़ूरी फाइनेंस कंपनी पर निर्भर है।',
conT:'भद्रक में हमसे मिलें',addr:'पता',dir:'रास्ता देखें',callT:'कॉल या WhatsApp',callBtn:'अभी कॉल करें',hrsT:'खुलने का समय',hrsSub:'सेल्स और सर्विस डेस्क',foot:'संजीब हीरो, भद्रक · अधिकृत हीरो मोटोकॉर्प सेल्स और सर्विस',
home:'होम',models:'मॉडल',engine:'इंजन',body:'प्रकार',gearbox:'गियरबॉक्स',segment:'श्रेणी',mPriceNote:'हमारे शोरूम की शुरुआती एक्स-शोरूम कीमत। नीचे हर वेरिएंट और उसकी कीमत देखें।',verT:'वेरिएंट और कीमतें',verCol:'वेरिएंट',exCol:'एक्स-शोरूम',enq:'पूछें',nVer:'वेरिएंट',verNote:'संजीब हीरो, भद्रक की एक्स-शोरूम कीमतें। ऑन-रोड कीमत में RTO और बीमा जुड़ता है — अंतिम कीमत के लिए हमसे पूछें।',
mRide:'टेस्ट राइड बुक करें',mPrice:'ऑन-रोड कीमत जानें',mCall:'शोरूम को कॉल करें',mEmi:'EMI शुरू',perMonth:'/महीना*',mEmiNote:'*36 महीने, 20% डाउन, 9.5% सालाना — केवल अनुमान।',others:'और मॉडल',soon:'शोरूम की असली फोटो जल्द आ रही हैं।',soonShort:'फोटो जल्द आ रही है',askPhotos:'WhatsApp पर फोटो मांगें →',
fMileage:'माइलेज',fPowerL:'पावर',specsT:'स्पेसिफिकेशन',coloursT:'रंग विकल्प',sEngine:'इंजन',sPower:'अधिकतम पावर',sTorque:'अधिकतम टॉर्क',sGear:'गियरबॉक्स',sMileage:'माइलेज',sTank:'फ्यूल टैंक',sWeight:'वज़न',claimed:'(कंपनी का दावा)',specNote:'कंपनी द्वारा बताए गए आंकड़े; वेरिएंट के अनुसार थोड़ा अलग हो सकते हैं। रंग वेरिएंट और स्टॉक पर निर्भर हैं।',official:'पूरी जानकारी heromotocorp.com पर ↗',bikeT:'मोटरसाइकिल',scootT:'स्कूटर'}};
const W={ride:'Test ride request',price:'On-road price enquiry',emi:'Finance / EMI enquiry',exch:'Exchange enquiry'};
let L='en';
const $=id=>document.getElementById(id), t=k=>T[L][k]??T.en[k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ROOT=document.body.dataset.root||'';
const wa=text=>'https://wa.me/'+S.phone+'?text='+encodeURIComponent(text);
const vers=m=>(m.versions||[]).slice().sort((a,b)=>a[1]-b[1]),vc=m=>(m.versions||[]).length;
const emiCalc=(P,ratePct,n)=>{const r=ratePct/1200;return P<=0?0:(r===0?P/n:P*r*(1+r)**n/((1+r)**n-1))};

/* ---------- photos ---------- */
const eng=m=>m.type==='ev'?m.specs.battery:m.cc+' cc';
const isEv=m=>m.type==='ev';
const AV=document.body.dataset.v||'';
const photoSrc=p=>/^https?:/.test(p.src)?p.src:`${ROOT}images/models/${p.slug||''}${p.slug?'/':''}${p.src}${AV?'?v='+AV:''}`;
window.__imgRetry=function(img){if(!img.dataset.r){img.dataset.r='1';img.src=img.src.split('?')[0]+'?r='+Date.now()}else{img.remove()}};
const credit=p=>p.by?`<a href="${esc(p.page)}" target="_blank" rel="noopener">Photo: ${esc(p.by)} · ${esc(p.license)}</a>`:'';
function photoOf(m,i){const p=m.photos[i];return p?Object.assign({slug:/^https?:/.test(p.src)?'':m.slug},p):null}
function tile(m){ // shown when a model has no photo yet
  return `<div class="tilecard"><span class="tc-seg">${esc(m.seg)}</span><span class="tc-cc">${esc(eng(m))}</span><span class="dots">${m.colours.map(c=>`<i style="background:${c[1]}" title="${esc(c[0])}"></i>`).join('')}</span><span class="tc-soon">${esc(t('soonShort'))}</span></div>`;
}
// dealer-style stage: red-to-white gradient, faded model name behind, bike in front
function media(m,i,eager){
  const p=photoOf(m,i);
  const ghost=`<svg class="ghost" viewBox="0 0 1000 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><text x="500" y="150" text-anchor="middle" textLength="${Math.min(960,m.name.length*92)}" lengthAdjust="spacingAndGlyphs">${esc(m.name.toUpperCase())}</text></svg>`;
  return `<div class="dstage">${ghost}${p?`<img class="bikeimg" src="${esc(photoSrc(p))}" alt="${esc(p.caption||m.name)}" ${eager?'loading="eager" fetchpriority="high"':'loading="lazy"'} decoding="async" onload="this.classList.add('ok')" onerror="__imgRetry(this)">`:tile(m)}</div>`;
}

/* ---------- language ---------- */
function applyLang(l,fire){
  const changed=l!==L;L=l;document.documentElement.lang=l;document.body.classList.toggle('or',l==='or');document.body.classList.toggle('hi',l==='hi');
  $('lEn')?.setAttribute('aria-pressed',l==='en');$('lOr')?.setAttribute('aria-pressed',l==='or');$('lHi')?.setAttribute('aria-pressed',l==='hi');
  document.querySelectorAll('[data-i]').forEach(e=>{const v=t(e.dataset.i);if(typeof v==='string')e.textContent=v});
  try{localStorage.setItem('sh-lang',l)}catch(e){}
  if(fire!==false&&changed)document.dispatchEvent(new Event('langchange'));
}

/* ---------- shared bits: nav, fab, contact, reveal ---------- */
function common(){
  const top=$('top');
  addEventListener('scroll',()=>top&&top.classList.toggle('solid',scrollY>40),{passive:true});
  $('lEn')&&($('lEn').onclick=()=>applyLang('en'));$('lOr')&&($('lOr').onclick=()=>applyLang('or'));$('lHi')&&($('lHi').onclick=()=>applyLang('hi'));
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
function cardHTML(m,idx){
  return `<a class="mcard glass" href="${ROOT}models/${m.slug}.html"><div class="ph"${m.tint?` style="--tint:${m.tint}"`:''}>${media(m,0,idx<4)}</div><div class="bd"><span class="seg">${esc(m.seg)}${vc(m)>1?` · ${vc(m)} ${esc(t('nVer'))}`:''}</span><h3>${esc(m.name)}</h3>
  <div class="price">${m.price?inr(m.price):esc(t('ask'))}${m.price?`<small>${esc(t('from'))}</small>`:''}</div>
  <div class="spec"><span><b>${esc(eng(m))}</b></span><span><b>${esc(isEv(m)?m.specs.mileage.replace(/ IDC range.*/,''):m.specs.mileage)}</b></span><span>${esc(m.type==='bike'?t('manual'):isEv(m)?t('electric'):t('auto'))}</span></div><span class="dots sm">${m.colours.map(c=>`<i style="background:${c[1]}" title="${esc(c[0])}"></i>`).join('')}</span><span class="more">${esc(t('view'))}</span></div></a>`;
}
function rail(el,list){el.innerHTML=list.map((m,i)=>cardHTML(m,i)).join('')}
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
  const hero=$('home');
  // banner: official banner images (if listed in data.js) as a slider, else the designed banner
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, giant=document.querySelector('.giant'), sweep=document.querySelector('.sweep');
  if(S.banners&&S.banners.length){
    const box=document.createElement('div');box.className='hslides';box.innerHTML=S.banners.map((u,i)=>`<img src="${esc(u)}" alt="${esc(S.name)} banner ${i+1}" ${i?'loading="lazy"':'fetchpriority="high"'}>`).join('');
    hero.append(box);hero.classList.add('has-banners');
    if(S.banners.length>1){const dots=document.createElement('div');dots.className='hdots';dots.innerHTML=S.banners.map((_,i)=>`<button aria-label="Banner ${i+1}"></button>`).join('');hero.append(dots);
      let k=0;const go=i=>{k=(i+S.banners.length)%S.banners.length;box.scrollTo({left:box.clientWidth*k,behavior:'smooth'});dots.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',j===k))};
      dots.onclick=e=>{const b=e.target.closest('button');if(b)go([...dots.children].indexOf(b))};go(0);if(!reduce)setInterval(()=>go(k+1),5000)}
  }
  let tick=false;
  const onScroll=()=>{const y=scrollY;if(!reduce&&y<1200){giant&&giant.style.setProperty('--gy',y*.25+'px');sweep&&sweep.style.setProperty('--sy',y*.15+'px')}tick=false};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});

  {const g=M.find(x=>x.slug==='glamour-x-125'),pe=$('naPrice');if(g&&pe&&g.price)pe.textContent=inr(g.price)+'*'}
  // showroom rail
  let tab='bike';const r=$('rail');
  const draw=()=>rail(r,M.filter(m=>m.type===tab));
  const setTab=x=>{tab=x;$('tB').setAttribute('aria-selected',x==='bike');$('tS').setAttribute('aria-selected',x==='scooter');$('tE').setAttribute('aria-selected',x==='ev');draw();r.scrollTo({left:0})};
  $('tB').onclick=()=>setTab('bike');$('tS').onclick=()=>setTab('scooter');$('tE').onclick=()=>setTab('ev');
  railArrows(r,$('rPrev'),$('rNext'));

  // service tiles
  const icons={free:'M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z',paid:'M4 7h16M4 12h16M4 17h10',oil:'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z',repair:'M14 6l4 4-8 8H6v-4z M16 4l4 4',accident:'M12 3l9 16H3z M12 9v4 M12 16v1',tyre:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z'};
  const tiles=()=>{$('tiles').innerHTML=Object.keys(icons).map(k=>`<div class="tile glass"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg><b>${esc(t('svc')[k])}</b><span>${esc(t('svcD')[k])}</span></div>`).join('')};

  // selects
  const selects=()=>{
    for(const id of ['rModel','sModel']){const v=$(id).value;$(id).innerHTML=modelOptions()+(id==='sModel'?'<option>Other Hero model</option>':'');if(v)$(id).value=v}
    const ev=$('eModel').value;$('eModel').innerHTML=M.filter(m=>m.price).map(m=>vers(m).length>1?`<optgroup label="${esc(m.name)}">${vers(m).map(v=>`<option value="${v[1]}">${esc(v[0])}</option>`).join('')}</optgroup>`:`<option value="${m.price}">${esc(vers(m)[0]?vers(m)[0][0]:m.name)}</option>`).join('');if(ev)$('eModel').value=ev;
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
  draw();tiles();
  selects();{const sp=M.find(x=>x.slug==='splendor-plus');$('eModel').value=String(sp.price);$('ePrice').value=sp.price}$('eDown').value=15000;$('eRate').value=9.5;$('eTen').value=36;
  emi();
  if(q){const m=M.find(x=>x.slug===q);if(m){selects();$('rModel').value=m.name}}
}

/* ---------- MODEL PAGE ---------- */
function model(){
  const m=M.find(x=>x.slug===document.body.dataset.model);if(!m)return;
  const n=Math.max(m.photos.length,1), slides=$('slides'), thumbs=$('thumbs');
  if(m.tint){slides.style.setProperty('--tint',m.tint);thumbs.style.setProperty('--tint',m.tint)}
  const build=()=>{
    slides.innerHTML=Array.from({length:n},(_,i)=>{const p=photoOf(m,i);return `<figure class="slide${p?'':' empty'}" id="s${i}">${media(m,i,i===0)}${p?`<figcaption>${[p.caption?esc(p.caption):'',credit(p)].filter(Boolean).join(' · ')}</figcaption>`:`<figcaption class="soon"><span class="st">${esc(t('soon'))}</span> <a data-wa-photo target="_blank" rel="noopener">${esc(t('askPhotos'))}</a></figcaption>`}</figure>`}).join('');
    thumbs.innerHTML=n>1?Array.from({length:n},(_,i)=>`<button aria-label="Photo ${i+1}" data-k="${i}">${media(m,i)}</button>`).join(''):'';
    slides.querySelectorAll('[data-wa-photo]').forEach(a=>a.href=wa(`Hi ${S.name}, please send me real photos of the ${m.name} in all colours.`));
    $('gPrev').hidden=$('gNext').hidden=$('count').hidden=n<2;
  };
  let cur=0;const set=i=>{cur=(i+n)%n;slides.scrollTo({left:slides.clientWidth*cur,behavior:'smooth'})};
  const mark=()=>{cur=Math.round(slides.scrollLeft/slides.clientWidth);$('count').textContent=`${cur+1} / ${n}`;thumbs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',i===cur))};
  slides.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});
  $('gPrev').onclick=()=>set(cur-1);$('gNext').onclick=()=>set(cur+1);
  thumbs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)set(+b.dataset.k)});
  document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight')set(cur+1);if(e.key==='ArrowLeft')set(cur-1)});
  const fill=()=>{
    $('mPriceV').textContent=m.price?inr(m.price):t('ask');
    const s=m.specs;
    $('fEngine').textContent=eng(m);$('fMileage').textContent=isEv(m)?s.mileage.replace(/ IDC range.*/,''):s.mileage;$('fBox').textContent=s.gearbox;$('fPower').textContent=s.power.split(' @')[0];
    const rows=isEv(m)?[['sBattery',s.tank],['sRange',s.mileage+' '+t('claimed')],['sTop',s.top],['sMotor',s.power],['sTorque',s.torque],['sNotes',s.engine],['segment',m.seg]]:[['sEngine',`${m.cc} cc · ${s.engine}`],['sPower',s.power],['sTorque',s.torque],['sGear',s.gearbox],['sMileage',s.mileage+' '+t('claimed')],['sTank',s.tank],['sWeight',s.weight],['segment',m.seg]];
    $('specT').innerHTML=rows.map(r=>`<tr><th scope="row">${esc(t(r[0]))}</th><td>${esc(r[1])}</td></tr>`).join('');
    $('cols').innerHTML=m.colours.length?m.colours.map(c=>`<li><i style="background:${c[1]}"></i>${esc(c[0])}</li>`).join(''):`<li>${esc(t('askColours'))}</li>`;
    const vs=vers(m);$('verWrap').hidden=!vs.length;
    $('verB').innerHTML=vs.map(v=>`<tr><th scope="row">${esc(v[0])}</th><td>${inr(v[1])}</td><td><a class="venq" target="_blank" rel="noopener" href="${wa(`*Price enquiry* – ${S.name} ${S.city}\nVersion: ${v[0]}\nEx-showroom: ${inr(v[1])}\nPlease share the on-road price and colours in stock.`)}">${esc(t('enq'))} →</a></td></tr>`).join('');
    if(m.price){$('emiBox').hidden=false;$('mEmiV').textContent=inr(emiCalc(m.price*.8,9.5,36))}
    $('aRide').href=wa(`*Test ride request* – ${S.name} ${S.city}\nModel: ${m.name}\nPlease share a convenient time.`);
    $('aPrice').href=wa(`*On-road price enquiry* – ${S.name} ${S.city}\nModel: ${m.name}\nPlease share the on-road price in Bhadrak and available colours.`);
    rail($('others'),M.filter(x=>x.slug!==m.slug&&x.type===m.type).concat(M.filter(x=>x.type!==m.type)).slice(0,10));
    build();mark();
  };
  railArrows($('others'),$('oPrev'),$('oNext'));
  document.addEventListener('langchange',fill);fill();
}

/* ---------- freshness check: if this page is an old saved copy, load the latest once ---------- */
(function(){
  if(!AV||!window.fetch)return;
  fetch(`${ROOT}version.json?t=${Date.now()}`,{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{
    if(!j||!j.v||j.v===AV)return;
    let k='sh-reload-'+j.v;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){}
    const u=new URL(location.href);u.searchParams.set('v',j.v);location.replace(u.toString());
  }).catch(()=>{});
})();

/* ---------- boot ---------- */
{let saved='en';try{saved=localStorage.getItem('sh-lang')||'en'}catch(e){}L=['en','or','hi'].includes(saved)?saved:'en';}
applyLang(L,false);
common();
if(document.body.dataset.page==='home')home();
if(document.body.dataset.page==='model')model();
})();
