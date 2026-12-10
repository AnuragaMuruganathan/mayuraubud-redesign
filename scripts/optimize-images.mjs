// Builds public/img from assets-original (kept out of git). WebP, sized variants only.
import sharp from 'sharp';
import fs from 'node:fs';
const SRC = 'assets-original', OUT = 'public/img';
fs.mkdirSync(OUT, { recursive: true });
// name -> widths  (never upscale past the original)
const plan = {
  'hero-1': [960, 1600, 2400], 'hero-3': [960, 1600, 2400], 'gallery-1': [960, 1600, 2400],
  'sanctuary-main': [800, 1400], 'sanctuary-detail': [700, 1200],
  'villa-1': [960, 1600], 'villa-2': [960, 1600],
  'offer-room-only': [640, 1000], 'offer-breakfast': [640, 1000], 'package-yoga': [640, 1000],
  'experience-meditation': [700, 1084], 'wellness-spa': [700, 1400],
  'experience-floating-breakfast': [600, 1000, 1400], 'experience-canang': [600], 'experience-dance': [600],
  'experience-trekking': [600], 'experience-cycling': [600],
  'dining-bumi': [960, 1600], 'gallery-4': [500, 707],
  'gallery-3': [960, 1600], 'gallery-5': [960, 1600], 'gallery-2': [960, 1500],
  'journal-1': [800, 1400], 'journal-2': [600, 1000], 'journal-3': [300],
  'final-booking': [960, 1600],
};
const manifest = {};
for (const [name, widths] of Object.entries(plan)) {
  const input = `${SRC}/${name}.jpg`;
  const meta = await sharp(input).metadata();
  manifest[name] = { w: meta.width, h: meta.height, widths: [] };
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    await sharp(input).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality: width > 1700 ? 68 : 74, effort: 6 }).toFile(`${OUT}/${name}-${width}.webp`);
    manifest[name].widths.push(width);
  }
}
fs.writeFileSync('lib/images.json', JSON.stringify(manifest, null, 1));
console.log('done', Object.keys(manifest).length);
