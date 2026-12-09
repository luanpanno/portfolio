// Generates the social preview images and the site icons in public/.
// Run it by hand after changing the name, job title, lead or photo:
//   node scripts/generate-images.mjs
// Text comes from public/locales/*/common.json, so it stays in sync.
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const colors = {
  background: '#121212',
  surface: '#1b1b1b',
  text: '#ededeb',
  muted: '#a3a3a0',
  accent: '#93a8ff',
};
const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Greedy word wrap; SVG text has no automatic line breaks.
const wrap = (text, maxChars) =>
  text.split(' ').reduce((lines, word) => {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= maxChars) {
      lines[lines.length - 1] = `${last} ${word}`;
    } else {
      lines.push(word);
    }
    return lines;
  }, []);

const photo = await sharp('public/images/profile-pic.webp')
  .resize(168, 168)
  .composite([
    {
      input: Buffer.from(
        '<svg width="168" height="168"><circle cx="84" cy="84" r="84"/></svg>',
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

for (const locale of ['en', 'pt']) {
  const t = JSON.parse(readFileSync(`public/locales/${locale}/common.json`));
  const lead = wrap(t.homeLead, 34)
    .map(
      (line, index) =>
        `<tspan x="80" dy="${index === 0 ? 0 : 64}">${escape(line)}</tspan>`,
    )
    .join('');

  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${colors.background}"/>
  <rect x="0" y="0" width="1200" height="8" fill="${colors.accent}"/>
  <text x="276" y="132" font-family="${font}" font-size="44" font-weight="600" fill="${colors.text}">Luan Panno</text>
  <text x="276" y="184" font-family="${font}" font-size="30" fill="${colors.muted}">${escape(t.homeJob)}</text>
  <text x="80" y="320" font-family="${font}" font-size="54" font-weight="500" letter-spacing="-1" fill="${colors.text}">${lead}</text>
  <text x="80" y="566" font-family="${font}" font-size="28" fill="${colors.accent}">luanpanno.dev</text>
</svg>`;

  await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: 80, top: 64 }])
    .png({ compressionLevel: 9 })
    .toFile(`public/images/og-${locale}.png`);
}

// Monogram icon: "LP" on the dark background.
const icon = (size, radius) =>
  Buffer.from(`<svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="${radius}" fill="${colors.background}"/>
  <text x="256" y="330" text-anchor="middle" font-family="${font}" font-size="230" font-weight="600" letter-spacing="-8" fill="${colors.text}">LP</text>
  <rect x="166" y="380" width="180" height="16" rx="8" fill="${colors.accent}"/>
</svg>`);

writeFileSync('public/icon.svg', icon(512, 112));

const png = (size, radius = 112) =>
  sharp(icon(size, radius)).resize(size, size).png().toBuffer();

writeFileSync('public/apple-touch-icon.png', await png(180, 0));
writeFileSync('public/icon-192.png', await png(192));
writeFileSync('public/icon-512.png', await png(512));
writeFileSync('public/icon-maskable-512.png', await png(512, 0));

// favicon.ico with PNG images inside (supported by every current browser).
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => png(size, 96)));
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, index) => {
  const entry = 6 + index * 16;
  header.writeUInt8(size, entry);
  header.writeUInt8(size, entry + 1);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[index].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[index].length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...images]));

console.log('Generated og-en.png, og-pt.png and icons in public/');
