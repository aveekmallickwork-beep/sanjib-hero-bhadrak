# Images

## Model galleries
Each model has a folder in `images/models/<model-slug>/`. To show real photos:
1. Copy photos into the model's folder (JPG or WebP, about 1600 px wide, landscape works best).
2. List the file names in `js/data.js` under that model's `photos`, e.g. `photos:['1.jpg','2.jpg','3.jpg']`.
The first photo is used on the home page card. Until photos are added, a drawn illustration is shown.

Use only photos you have the right to use: your own showroom photos, or the official assets Hero MotoCorp provides to dealers.

## Home banner
Put a banner video (`banner.mp4`, under ~8 MB) and/or image (`banner.jpg`) in `images/hero/` and set `heroVideo` / `heroImage` in `js/data.js`.
