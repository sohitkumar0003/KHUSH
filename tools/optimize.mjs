import sharp from 'sharp';
import fs from 'node:fs';
const RAW = '../khush-web-assets-raw';
for (let i = 1; i <= 18; i++) {
  const src = `${RAW}/p${i}.png`;
  await sharp(src).resize(1100, 1100, { fit: 'cover' }).webp({ quality: 78 }).toFile(`public/img/p${i}.webp`);
  await sharp(src).resize(560, 560, { fit: 'cover' }).webp({ quality: 74 }).toFile(`public/img/p${i}-sm.webp`);
}
for (const n of ['app-home', 'app-product']) await sharp(`${RAW}/${n}.png`).resize({ width: 640 }).webp({ quality: 82 }).toFile(`public/img/${n}.webp`);
let svg = fs.readFileSync(`${RAW}/logo.svg`, 'utf8');
svg = svg.replace(/fill="(?!none)[^"]+"/g, 'fill="currentColor"').replace(/stroke="(?!none)[^"]+"/g, 'stroke="currentColor"').replace(/ style="[^"]*"/, '').replace(/preserveAspectRatio="none"/, '');
fs.writeFileSync('src/assets/logo.svg', svg);
console.log('done');
