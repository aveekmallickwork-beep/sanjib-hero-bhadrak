/* ============================================================
   SANJIB HERO BHADRAK — site data
   Edit this file to change prices, specs, colours, photos or contact info.
   ============================================================ */
window.SITE = {
  name: 'Sanjib Hero',
  city: 'Bhadrak',
  phone: '919289922608',          // WhatsApp + call, with country code, no +
  phoneDisplay: '092899 22608',
  email: '',                      // add showroom email here to show it on the site
  address: '3GM8+5J8 Baral Pokhari, Charampa, Bhadrak, Odisha 756101',
  hours: '10:00 AM – 8:00 PM',
  mapsQuery: '3GM8+5J8 Baral Pokhari Charampa Bhadrak Odisha 756101',
  // Home banner (full-width background). A photo of your own showroom or an official Hero banner works best.
  // Put the file in images/hero/ and use e.g. 'images/hero/banner.jpg'. A video can go in heroVideo.
  // Official banners: put image files (1920x900 works well) in images/hero/ and list them here,
  // e.g. banners: ['images/hero/banner-1.jpg','images/hero/banner-2.jpg']. They then fill the banner as a slider.
  banners: []
};

/* Photo helpers. Your own photos: put them in images/models/<slug>/ and add {src:'1.jpg'} (local files need no credit).
   Photos from Wikimedia Commons must keep their credit (by, license, page). */
const BYSA = 'CC BY-SA 4.0';
const C = (file, by, caption) => ({ src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/' + file + '/1280px-' + file.split('/').pop(), by, license: BYSA,
  page: 'https://commons.wikimedia.org/wiki/File:' + file.split('/').pop(), caption });

/* tint: background colour of the model's photo stage (defaults to Hero red).
   Models. price: starting ex-showroom = lowest of versions (0 = "Call for price").
   versions: [name, ex-showroom price at Sanjib Hero] — edit these to change prices.
   specs are manufacturer-claimed figures; they vary slightly by variant. */
window.MODELS = [
  {slug:'hf-deluxe', name:'HF Deluxe', type:'bike', seg:'Commuter', cc:97.2, price:68147,
   versions:[['HF Deluxe E',68147],['HF Deluxe Black',69695],['HF Deluxe i3S',70031],['HF Deluxe Pro',72595]],
   specs:{power:'7.91 bhp @ 8000 rpm', torque:'8.05 Nm @ 6000 rpm', gearbox:'4-speed manual', mileage:'70 kmpl', tank:'9.6 L', weight:'112 kg', engine:'Air-cooled, single cylinder, fuel injection'},
   colours:[['Canvas Black','#1b1b1b'],['Black Grey Stripe','#3d3f43'],['Candy Blazing Red','#c8141c'],['Black Nexus Blue','#1d3f8f'],['Sports Red Black','#d0262a']],
   photos:[{src:'side.webp',caption:'Hero HF Deluxe'}]},
  {slug:'splendor-plus', name:'Splendor+', type:'bike', seg:'Commuter', cc:97.2, price:79554,
   versions:[['Splendor+',79554],['Splendor+ i3S (Black / Magenta)',79865],['Splendor+ i3S',80096],['Splendor+ (Grey / Red)',81816],['Splendor+ Flex',84095]],
   specs:{power:'7.91 bhp @ 8000 rpm', torque:'8.05 Nm @ 6000 rpm', gearbox:'4-speed manual', mileage:'70 kmpl', tank:'9.8 L', weight:'112 kg', engine:'Air-cooled, single cylinder, i3S idle stop-start'},
   colours:[['Black And Accent','#141414'],['Sports Red Black','#d0262a'],['Blue Black','#1d3f8f'],['Black Grey Stripe','#3d3f43'],['Force Silver','#b8bcc2'],['Matt Grey','#6c6f73'],['Black Red Purple','#5a2a6a']],
   photos:[{src:'side.webp',caption:'Hero Splendor+'}]},
  {slug:'splendor-plus-xtec', name:'Splendor+ XTEC', type:'bike', seg:'Commuter', cc:97.2, price:82543,
   versions:[['Splendor+ XTEC',82543],['Splendor+ XTEC 2.0',84573],['Splendor+ XTEC Disc',85585]],
   specs:{power:'7.9 bhp @ 8000 rpm', torque:'8.05 Nm @ 6000 rpm', gearbox:'4-speed manual', mileage:'73 kmpl', tank:'9.8 L', weight:'112 kg', engine:'Air-cooled, single cylinder; digital console with Bluetooth'},
   colours:[['Black Sparking Blue','#1f4fb8'],['Black Tornado Grey','#4a4d52'],['Red Black','#c8141c'],['Pearl Fadeless White','#eeeeea']], photos:[{src:'side.webp',caption:'Hero Splendor+ XTEC'}]},
  {slug:'passion-plus', name:'Passion+', type:'bike', seg:'Commuter', cc:97.2, price:81464,
   versions:[['Passion+',81464],['Passion+ Disc',85264]],
   specs:{power:'7.91 bhp @ 8000 rpm', torque:'8.05 Nm @ 6000 rpm', gearbox:'4-speed manual', mileage:'70 kmpl', tank:'11 L', weight:'115 kg', engine:'Air-cooled, single cylinder, i3S idle stop-start'},
   colours:[['Black Grey Stripe','#3d3f43'],['Sports Red','#d0262a'],['Black Nexus Blue','#1d3f8f'],['Black Heavy Grey','#55585c']], photos:[{src:'side.webp',caption:'Hero Passion+'}]},
  {slug:'super-splendor-xtec', name:'Super Splendor XTEC', type:'bike', seg:'125cc commuter', cc:124.7, price:87139,
   versions:[['Super Splendor XTEC',87139],['Super Splendor XTEC 2.0 Drum',89000],['Super Splendor XTEC 2.0 Disc',92500]],
   specs:{power:'10.72 bhp @ 7500 rpm', torque:'10.6 Nm @ 6000 rpm', gearbox:'5-speed manual', mileage:'68 kmpl', tank:'12 L', weight:'122 kg', engine:'Air-cooled, single cylinder; digital console with Bluetooth'},
   colours:[['Black','#141414'],['Candy Blazing Red','#c8141c'],['Matt Grey','#6c6f73'],['Matt Nexus Blue','#2c4f8a']], photos:[{src:'side.webp',caption:'Hero Super Splendor XTEC'}]},
  {slug:'glamour', name:'Glamour', type:'bike', seg:'125cc commuter', cc:124.7, price:88353,
   versions:[['Glamour Drum',88353],['Glamour Disc',92040]],
   specs:{power:'10.39 bhp @ 7500 rpm', torque:'10.4 Nm @ 6000 rpm', gearbox:'5-speed manual', mileage:'65 kmpl', tank:'10 L', weight:'121 kg (drum) / 122 kg (disc)', engine:'Air-cooled, single cylinder, fuel injection; i3S idle stop-start'},
   colours:[], photos:[{src:'side.webp',caption:'Hero Glamour'}]},
  {slug:'glamour-x-125', name:'Glamour X 125', type:'bike', seg:'125cc premium commuter', cc:124.7, price:90985,
   versions:[['Glamour X 125 Drum',90985],['Glamour X 125 Disc',97460],['Glamour X 125 ABS',99900]],
   specs:{power:'11.4 bhp @ 8250 rpm', torque:'10.5 Nm @ 6500 rpm', gearbox:'5-speed manual', mileage:'65 kmpl', tank:'10 L', weight:'125.5 kg (drum) / 127 kg (disc)', engine:'Air-cooled, single cylinder; ride-by-wire with Eco/Road/Power modes; cruise control and panic brake alert on disc variant; colour LCD with Bluetooth'},
   colours:[['Black Pearl Red','#a3121b'],['Black Teal Blue','#1f5f6b'],['Candy Blazing Red','#c8141c'],['Matt Metallic Silver','#a9adb2'],['Metallic Nexus Blue','#1d3f8f']], photos:[{src:'side.webp',caption:'Hero Glamour X 125'}]},
  {slug:'xtreme-125r', name:'Xtreme 125R', type:'bike', seg:'Sporty', cc:124.7, price:99327,
   versions:[['Xtreme 125R ABS (Flat seat)',99327],['Xtreme 125R DC LCD',112177],['Xtreme 125R TFT',116250]],
   specs:{power:'11.4 bhp @ 8250 rpm', torque:'10.5 Nm @ 6500 rpm', gearbox:'5-speed manual', mileage:'66 kmpl', tank:'10 L', weight:'136 kg', engine:'Air-cooled, single cylinder; ABS on top variants'},
   colours:[['Stallion Black','#141414'],['Cobalt Blue','#1f4fb8'],['Firestorm Red','#d0262a']], photos:[{src:'side.webp',caption:'Hero Xtreme 125R'}]},
  {slug:'xtreme-160r', name:'Xtreme 160R', type:'bike', seg:'160cc sports', cc:163.2, price:113952,
   versions:[['Xtreme 160R 2V Single Disc',113952],['Xtreme 160R 2V Double Disc',120469],['Xtreme 160R 4V',131566],['Xtreme 160R 4V Pro',136384],['Xtreme 160R 4V (New) Mid',137000],['Xtreme 160R 4V (Shadow Grey / Brown)',138307],['Xtreme 160R 4V (New) Top',141000]],
   specs:{power:'16.6 bhp @ 8500 rpm (4V)', torque:'14.6 Nm @ 6500 rpm (4V)', gearbox:'5-speed manual', mileage:'48 kmpl (4V)', tank:'12 L', weight:'144–146 kg (4V)', engine:'Air-oil cooled, 4-valve single cylinder (4V versions); 2V versions also in stock; ABS'},
   colours:[], photos:[{src:'side.webp',caption:'Hero Xtreme 160R'}]},
  {slug:'xtreme-200s', name:'Xtreme 200S 4V', type:'bike', seg:'200cc sports tourer', cc:199.6, price:136424,
   versions:[['Xtreme 200S 4V',136424]],
   specs:{power:'18.8 bhp @ 8500 rpm', torque:'17.35 Nm @ 6500 rpm', gearbox:'5-speed manual', mileage:'40 kmpl', tank:'12.8 L', weight:'155 kg', engine:'Oil-cooled, 4-valve single cylinder; single-channel ABS; LED headlamp'},
   colours:[['Panther Black','#141414'],['Moon Yellow','#e8c21a'],['Matt Grey','#6c6f73']], photos:[{src:'side.webp',caption:'Hero Xtreme 200S 4V'}]},
  {slug:'mavrick-440', name:'Mavrick 440', type:'bike', seg:'Premium roadster', cc:440, price:239924,
   versions:[['Mavrick 440 Top',239924]],
   specs:{power:'27 bhp @ 6000 rpm', torque:'36 Nm @ 4000 rpm', gearbox:'6-speed manual', mileage:'about 32 kmpl', tank:'13.5 L', weight:'187–191 kg', engine:'Air-oil cooled, single cylinder; slip-and-assist clutch'},
   colours:[['Arctic White','#efefec'],['Phantom Black','#141414'],['Enigma Black','#26262a']], photos:[{src:'side.webp',caption:'Hero Mavrick 440'}]},
  {slug:'pleasure-plus', name:'Pleasure+', type:'scooter', seg:'Scooter', cc:110.9, price:74505,
   versions:[['Pleasure+ VX (Red / Black)',74505],['Pleasure+ XTEC',79797]],
   specs:{power:'8 bhp @ 7000 rpm', torque:'8.7 Nm @ 5500 rpm', gearbox:'CVT automatic', mileage:'50 kmpl', tank:'4.8 L', weight:'104 kg', engine:'Air-cooled, single cylinder'},
   colours:[['Sport Red','#d0262a'],['Polestar Blue','#2a63c9'],['Pearl Silver White','#e6e7e8']], tint:'#6e4a3a', photos:[{src:'side.webp',caption:'Hero Pleasure+'}]},
  {slug:'destini-110', name:'Destini 110', type:'scooter', seg:'Family scooter', cc:110.9, price:81002,
   versions:[['Destini 110 VX',81002],['Destini 110 ZX',88827]],
   specs:{power:'8.04 bhp @ 7250 rpm', torque:'8.7 Nm @ 5750 rpm', gearbox:'CVT automatic', mileage:'56.2 kmpl', tank:'5.3 L', weight:'114 kg', engine:'Air-cooled, single cylinder; metal body, 12-inch wheels'},
   colours:[['Nexus Blue','#1d3f8f'],['Eternal White','#efefec'],['Matt Steel Grey','#7a7d80'],['Groovy Red','#c8141c'],['Aqua Grey','#7d9196']], tint:'#7fa898', photos:[{src:'side.webp',caption:'Hero Destini 110'}]},
  {slug:'xoom-110', name:'Xoom 110', type:'scooter', seg:'Sporty scooter', cc:110.9, price:86578,
   versions:[['Xoom 110 Disc',86578]],
   specs:{power:'8.05 bhp @ 7250 rpm', torque:'8.7 Nm @ 5750 rpm', gearbox:'CVT automatic', mileage:'53.4 kmpl', tank:'5.2 L', weight:'108 kg', engine:'Air-cooled, single cylinder; LED projector headlamp'},
   colours:[['Polestar Blue','#2a63c9'],['Sports Red','#d0262a'],['Black','#141414'],['Matte Abrax Orange','#e0702a']], tint:'#858c96', photos:[{src:'side.webp',caption:'Hero Xoom 110'}]},
  {slug:'destini-125', name:'Destini 125', type:'scooter', seg:'Family scooter', cc:124.6, price:80137,
   versions:[['Destini 125 Prime',80137],['Destini 125 VX',85524],['Destini 125 XTEC ZX',95532],['Destini 125 XTEC ZX+',96054]],
   specs:{power:'9 bhp @ 7000 rpm', torque:'10.4 Nm @ 5500 rpm', gearbox:'CVT automatic', mileage:'59 kmpl', tank:'5 L', weight:'114 kg', engine:'Air-cooled, single cylinder, i3S idle stop-start'},
   colours:[['Groovy Red','#c8141c'],['Eternal White','#efefec'],['Regal Black','#141414'],['Mystique Magenta','#8a2a62'],['Cosmic Blue','#22408c'],['Gun Metal Grey','#4b4f55']], tint:'#2b4f8a', photos:[{src:'side.webp',caption:'Hero Destini 125'}]},
  {slug:'xoom-125', name:'Xoom 125', type:'scooter', seg:'Sporty scooter', cc:124.6, price:90594,
   versions:[['Xoom 125 VX',90594],['Xoom 125 ZX Disc',97560]],
   specs:{power:'9.8 bhp @ 7250 rpm', torque:'10.4 Nm @ 6000 rpm', gearbox:'CVT automatic', mileage:'52.8 kmpl', tank:'5 L', weight:'120 kg', engine:'Air-cooled, single cylinder, fuel injection'},
   colours:[['Matte Neon Lime','#a6c83a'],['Metallic Turbo Blue','#1f5fd1'],['Matt Storm Grey','#5d6166'],['Inferno Red','#c8141c']], tint:'#f0b400', photos:[{src:'side.webp',caption:'Hero Xoom 125'}]},
  {slug:'xoom-160', name:'Xoom 160', type:'scooter', seg:'Maxi scooter', cc:156, price:148337,
   versions:[['Xoom 160',148337]],
   specs:{power:'14.6 bhp @ 8000 rpm', torque:'14 Nm @ 6250 rpm', gearbox:'CVT automatic', mileage:'40 kmpl', tank:'7 L', weight:'142 kg', engine:'Liquid-cooled, 4-valve SOHC; single-channel ABS, 14-inch wheels'},
   colours:[['Matte Rainforest Green','#4f5f45'],['Canyon Red','#a8322a'],['Summit White','#efefec'],['Matte Volcanic Grey','#55575a']], tint:'#5f6b45', photos:[{src:'side.webp',caption:'Hero Xoom 160'}]},
  // VIDA electric (Hero MotoCorp). Prices vary with subsidy and battery plan; confirm at the showroom.
  {slug:'vida-vx2-go', name:'VIDA VX2 Go', type:'ev', seg:'Electric scooter', cc:0, price:99490,
   specs:{power:'6 kW peak motor', torque:'—', gearbox:'Automatic (single speed)', mileage:'93–146 km IDC range', tank:'2.2 or 3.4 kWh removable battery', weight:'Ask showroom', engine:'Removable battery; top speed 70 km/h', battery:'2.2 / 3.4 kWh', top:'70 km/h'},
   colours:[], tint:'#f2c200', photos:[{src:'side.webp',caption:'VIDA VX2 Go'}]},
  {slug:'vida-vx2-plus', name:'VIDA VX2 Plus', type:'ev', seg:'Electric scooter', cc:0, price:131000,
   specs:{power:'6 kW peak motor', torque:'—', gearbox:'Automatic (single speed)', mileage:'up to 187 km IDC range (4.4 kWh)', tank:'3.4 or 4.4 kWh removable battery', weight:'Ask showroom', engine:'Removable battery; top speed 80–90 km/h', battery:'3.4 / 4.4 kWh', top:'80–90 km/h'},
   colours:[], tint:'#3d5bb5', photos:[{src:'side.webp',caption:'VIDA VX2 Plus'}]},
  {slug:'vida-v2-plus', name:'VIDA V2 Plus', type:'ev', seg:'Electric scooter', cc:0, price:105000,
   specs:{power:'6 kW peak, 3.9 kW continuous', torque:'25 Nm', gearbox:'Automatic (single speed)', mileage:'143 km IDC range', tank:'3.44 kWh (two removable packs)', weight:'Ask showroom', engine:'Top speed 80 km/h; 0–80% charge in about 5 h 15 min (home charger)', battery:'3.44 kWh', top:'80 km/h'},
   colours:[], tint:'#8d949b', photos:[{src:'side.webp',caption:'VIDA V2 Plus'}]},
  {slug:'vida-v2-pro', name:'VIDA V2 Pro', type:'ev', seg:'Electric scooter', cc:0, price:110000,
   specs:{power:'6 kW peak, 3.9 kW continuous', torque:'25 Nm', gearbox:'Automatic (single speed)', mileage:'165 km IDC range', tank:'3.94 kWh (two removable packs)', weight:'Ask showroom', engine:'Top speed 90 km/h; 0–80% charge in about 5 h 55 min (home charger); DC fast charging', battery:'3.94 kWh', top:'90 km/h'},
   colours:[], tint:'#2fb4dd', photos:[{src:'side.webp',caption:'VIDA V2 Pro'}]}
];
