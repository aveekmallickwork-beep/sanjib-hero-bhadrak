/* ============================================================
   SANJIB HERO BHADRAK — site data
   Edit this file to change prices, add photos or update contact info.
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
  // Optional banner media for the top of the home page. Put files in images/hero/ and set the paths:
  heroVideo: '',                  // e.g. 'images/hero/banner.mp4'
  heroImage: ''                   // e.g. 'images/hero/banner.jpg' (also used as the video poster)
};

/* Models. To add real photos: copy them into images/models/<slug>/ and list the file names in `photos`,
   e.g. photos: ['1.jpg','2.jpg','3.jpg']. The first photo is used on the home page card.
   Leave photos empty and the site shows a drawn illustration instead.
   price: indicative starting ex-showroom price in rupees (0 = "Call for price"). */
window.MODELS = [
  {slug:'hf-deluxe',         name:'HF Deluxe',          type:'bike',    art:'commuter', seg:'Commuter',          cc:97,  price:59839,  photos:[]},
  {slug:'splendor-plus',     name:'Splendor+',          type:'bike',    art:'commuter', seg:'Commuter',          cc:97,  price:77777,  photos:[]},
  {slug:'splendor-plus-xtec',name:'Splendor+ XTEC',     type:'bike',    art:'commuter', seg:'Commuter',          cc:97,  price:81283,  photos:[]},
  {slug:'passion-plus',      name:'Passion+',           type:'bike',    art:'commuter', seg:'Commuter',          cc:97,  price:80328,  photos:[]},
  {slug:'super-splendor-xtec',name:'Super Splendor XTEC',type:'bike',   art:'commuter', seg:'125cc commuter',    cc:125, price:0,      photos:[]},
  {slug:'glamour',           name:'Glamour',            type:'bike',    art:'commuter', seg:'125cc commuter',    cc:125, price:84463,  photos:[]},
  {slug:'xtreme-125r',       name:'Xtreme 125R',        type:'bike',    art:'sporty',   seg:'Sporty',            cc:125, price:89000,  photos:[]},
  {slug:'xtreme-250r',       name:'Xtreme 250R',        type:'bike',    art:'sporty',   seg:'Sporty',            cc:249, price:166000, photos:[]},
  {slug:'mavrick-440',       name:'Mavrick 440',        type:'bike',    art:'premium',  seg:'Premium roadster',  cc:440, price:0,      photos:[]},
  {slug:'pleasure-plus',     name:'Pleasure+',          type:'scooter', art:'scooter',  seg:'Scooter',           cc:110, price:69766,  photos:[]},
  {slug:'destini-110',       name:'Destini 110',        type:'scooter', art:'scooter',  seg:'Family scooter',    cc:110, price:73900,  photos:[]},
  {slug:'xoom-110',          name:'Xoom 110',           type:'scooter', art:'scooter',  seg:'Sporty scooter',    cc:110, price:74321,  photos:[]},
  {slug:'destini-125',       name:'Destini 125',        type:'scooter', art:'scooter',  seg:'Family scooter',    cc:125, price:79388,  photos:[]},
  {slug:'xoom-125',          name:'Xoom 125',           type:'scooter', art:'scooter',  seg:'Sporty scooter',    cc:125, price:83394,  photos:[]},
  {slug:'xoom-160',          name:'Xoom 160',           type:'scooter', art:'maxi',     seg:'Maxi scooter',      cc:160, price:149000, photos:[]}
];
