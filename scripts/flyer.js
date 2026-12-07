const sharp = require('sharp');
const fs = require('fs');
(async () => {
  let q = 80, out;
  do {
    out = await sharp(process.argv[2]).resize({ width: 1100 }).jpeg({ quality: q, mozjpeg: true, progressive: true }).toBuffer();
    q -= 6;
  } while (out.length > 170000 && q > 40);
  fs.writeFileSync(process.argv[3], out);
  console.log('Saved', process.argv[3], Math.round(out.length / 1024) + ' KB');
})().catch(e => { console.error('Failed:', e.message); process.exit(1); });
