const sharp = require('sharp');
(async () => {
  const m = await sharp(process.argv[2]).metadata();
  const h = Math.round(m.width * 0.78);
  const top = Math.round(m.height * 0.02);
  console.log('Photo size:', m.width, 'x', m.height, '-> crop height', h);
  await sharp(process.argv[2])
    .extract({ left: 0, top: top, width: m.width, height: Math.min(h, m.height - top) })
    .resize({ width: 1200 })
    .jpeg({ quality: 88 })
    .toFile(process.argv[3]);
  console.log('Saved', process.argv[3]);
})().catch(e => { console.error('Failed:', e.message); process.exit(1); });
