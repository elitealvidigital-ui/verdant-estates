// Downloads every photograph used by the site, converts each to two WebP sizes
// (name.webp, max 1920 px wide, and name-sm.webp for phones) in public/images/,
// verifies them, and writes src/data/mediaManifest.json (pixel widths for srcset).
// Source: Unsplash (free licence). Each id was picked by eye from Unsplash search.
//
//   npm run fetch:media            download everything (overwrites)
//   npm run fetch:media -- --if-missing   only what is not on disk yet
//   npm run verify:media           check the files on disk, download nothing
// Each line of MEDIA is [name, Unsplash id, slot size]; output files are name.webp + name-sm.webp.
//
// The footer watercolor (footer-watercolor.png) is painted locally from one of
// the photographs with a median/blur/pastel filter (see makeWatercolor).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'images');
const args = new Set(process.argv.slice(2));
const IF_MISSING = args.has('--if-missing');
const VERIFY_ONLY = args.has('--verify');
const WATERCOLOR_SRC = process.env.WATERCOLOR_SRC; // optional local photo, for testing

const L = [2400, 1350]; // 16:9 full-bleed
const CARD = [1200, 900]; // 4:3
const PORT = [900, 1200]; // 3:4
const RES = [1120, 1400]; // 4:5
const PANEL = [760, 1040];
const COVER = [1280, 800]; // 16:10
const GAL = [1600, 1100];

// [file, unsplash photo id, [w, h], what it shows]
export const MEDIA = [
  ['hero-exterior.jpg', 'photo-1748063578185-3d68121b11ff', L, 'Modern house exterior glowing at dusk'],
  ['hero-balcony.jpg', 'photo-1781978775940-cc2c9f2198ba', L, 'Lit glass balconies at twilight'],
  ['hero-interior.jpg', 'photo-1758448755778-90ebf4d0f1e7', L, 'Chandelier-lit beige living room'],
  ['intro-living.jpg', 'photo-1750639258774-9a714379a093', [2400, 924], 'Bright living room, beige sofa'],
  ['lux-1.jpg', 'photo-1606744837616-56c9a5c6a6eb', PORT, 'Warm entry foyer'],
  ['lux-2.jpg', 'photo-1564078516393-cf04bd966897', PORT, 'Double-height living lounge'],
  ['lux-3.jpg', 'photo-1581783458534-001a466b5487', PORT, 'Minimal stone kitchen'],
  ['retreat-ora.jpg', 'photo-1789687433997-c3cfb65e3387', CARD, 'Coastal villa, palms and pool'],
  ['retreat-ora-hero.jpg', 'photo-1789687433997-c3cfb65e3387', L, 'Coastal villa, palms and pool'],
  ['retreat-lakeshore.jpg', 'photo-1658526549042-c283ccda90cd', CARD, 'Lakefront estate at dusk'],
  ['retreat-lakeshore-hero.jpg', 'photo-1658526549042-c283ccda90cd', L, 'Lakefront estate at dusk'],
  ['retreat-mistral.jpg', 'photo-1633325609628-ad5c6295ee5d', CARD, 'A-frame cabin in pine forest'],
  ['retreat-mistral-hero.jpg', 'photo-1633325609628-ad5c6295ee5d', L, 'A-frame cabin in pine forest'],
  ['retreat-ridgewood.jpg', 'photo-1783060780655-0ab39039cc57', CARD, 'Lit hillside cottages at twilight'],
  ['retreat-ridgewood-hero.jpg', 'photo-1783060780655-0ab39039cc57', L, 'Lit hillside cottages at twilight'],
  ['corridor-night.jpg', 'photo-1780318982108-4091e2bd217d', [2400, 1100], 'Night aerial of a highway interchange'],
  ['res-v3.jpg', 'photo-1757359056339-22968344cce6', RES, 'Residence exterior at dusk'],
  ['res-v3-hero.jpg', 'photo-1757359056339-22968344cce6', L, 'Residence exterior at dusk'],
  ['res-v7.jpg', 'photo-1757356657991-c3fd6e2e812e', RES, 'Residence with pools at dusk'],
  ['res-v7-hero.jpg', 'photo-1757356657991-c3fd6e2e812e', L, 'Residence with pools at dusk'],
  ['res-v12.jpg', 'photo-1706164971302-e30c0640cc3b', RES, 'Modern house with pool at dusk'],
  ['res-v12-hero.jpg', 'photo-1706164971302-e30c0640cc3b', L, 'Modern house with pool at dusk'],
  ['res-va06.jpg', 'photo-1758193431355-54df41421657', RES, 'Glass-fronted multi-level building'],
  ['res-va06-hero.jpg', 'photo-1758193431355-54df41421657', L, 'Glass-fronted multi-level building'],
  ['value-dark.jpg', 'photo-1648881806148-e5c51179c826', L, 'Dim living room with fluted panelling'],
  ['custom-1.jpg', 'photo-1785535573662-417e82193598', PANEL, 'Marble wall and accent chair'],
  ['custom-2.jpg', 'photo-1688647063090-36f36f692d95', PANEL, 'Panelled living room'],
  ['custom-3.jpg', 'photo-1594873604892-b599f847e859', PANEL, 'Designer chairs, sheer curtains'],
  ['custom-4.jpg', 'photo-1600210491892-03d54c0aaf87', PANEL, 'Timber-ceiling lounge'],
  ['custom-5.jpg', 'photo-1576698483491-8c43f0862543', PANEL, 'Marble bathroom'],
  ['insight-1.jpg', 'photo-1541194577687-8c63bf9e7ee3', COVER, 'Dark living room'],
  ['insight-2.jpg', 'photo-1774551351897-c64cd76a7c22', COVER, 'Dark lounge'],
  ['insight-3.jpg', 'photo-1704040686370-52238a5dab05', COVER, 'Moody sitting room'],
  ['insight-4.jpg', 'photo-1778731525602-dc44818f0e5e', COVER, 'Dark dining room'],
  ['insight-5.jpg', 'photo-1671966550483-bed07f4c93b4', COVER, 'Dark green lounge'],
  ['insight-6.jpg', 'photo-1777041097323-2f2ab6734a82', COVER, 'Dim dining with warm lights'],
  ['insight-7.jpg', 'photo-1759774310455-80dba1348cbd', COVER, 'Warm dark interior'],
  ['int-01.jpg', 'photo-1705326701287-346fc37a2c86', GAL, 'Living room'],
  ['int-02.jpg', 'photo-1745429523617-0d837856ca35', GAL, 'Living room'],
  ['int-03.jpg', 'photo-1696413542101-2479dd479982', GAL, 'Living room'],
  ['int-04.jpg', 'photo-1776186243326-1d467b258232', GAL, 'Double-height living room'],
  ['int-05.jpg', 'photo-1768144092684-c1a5dd6c7aad', GAL, 'Lounge'],
  ['int-06.jpg', 'photo-1757924461488-ef9ad0670978', GAL, 'Lounge'],
  ['int-07.jpg', 'photo-1782718979482-9cbcee31d3cc', GAL, 'Living room'],
  ['int-08.jpg', 'photo-1778731525357-25c95792c27c', GAL, 'Living room'],
  ['int-09.jpg', 'photo-1682662046457-74fd5b199b92', GAL, 'Living room'],
  ['int-10.jpg', 'photo-1682662046610-fbdb3db4bd74', GAL, 'Living room'],
  ['int-11.jpg', 'photo-1771577067936-680c2f795e5f', GAL, 'Living room'],
  ['int-12.jpg', 'photo-1782105000528-ae78f29fb41e', GAL, 'Living room'],
  ['about-hero.jpg', 'photo-1646987916641-1f3c8992daa2', L, 'Designer living room'],
  ['about-story.jpg', 'photo-1706164971309-fb4785fe6ceb', [1600, 1200], 'Modern house and walkway'],
  ['director-hero.jpg', 'photo-1759774310455-80dba1348cbd', L, 'Dark study with armchairs'],
  ['director-portrait.jpg', 'photo-1599696848652-f0ff23bc911f', [1000, 1250], 'Dark panelled sitting room'],
  ['careers-hero.jpg', 'photo-1763647972062-5e9cd48fb282', L, 'Bright lounge'],
  ['contact-hero.jpg', 'photo-1768511731493-d3c2aa483bb5', L, 'Living room'],
  ['projects-hero.jpg', 'photo-1707189856923-46dd41ea2bdc', L, 'House with pool at dusk'],
  ['upcoming-hero.jpg', 'photo-1774017092224-54c07e928a39', L, 'Mountain valley at blue hour'],
  ['og-image.jpg', 'photo-1748063578185-3d68121b11ff', [1200, 630], 'Modern house exterior glowing at dusk'],
];
const WATERCOLOR = { file: 'footer-watercolor.webp', id: 'photo-1748063578185-3d68121b11ff', size: [2400, 540] };

const url = (id, [w, h]) => `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&crop=entropy&q=80&fm=jpg`;
const exists = (p) => fs.access(p).then(() => true, () => false);
const kb = (n) => `${(n / 1024).toFixed(0)} KB`.padStart(8);

const MAX_W = 1920;
const webpName = (file, small) => file.replace(/\.(jpg|png)$/, small ? '-sm.webp' : '.webp');
const targetW = (w) => Math.min(w, MAX_W);
const smallW = (w) => Math.max(640, Math.round(targetW(w) / 2));

async function check(file, size) {
  const p = path.join(OUT, file);
  if (!(await exists(p))) return { ok: false, why: 'missing' };
  const buf = await fs.readFile(p);
  const isWebp = buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP';
  if (!isWebp) return { ok: false, why: 'not a WebP image (HTML/error response?)' };
  if (buf.length < 3 * 1024) return { ok: false, why: `too small (${kb(buf.length).trim()})` };
  const meta = await sharp(buf).metadata();
  if (size && meta.width < size[0] * 0.9) return { ok: false, why: `low resolution ${meta.width}x${meta.height}` };
  return { ok: true, bytes: buf.length, dim: `${meta.width}x${meta.height}`, width: meta.width };
}

/** Writes name.webp and name-sm.webp from an image buffer. */
export async function writeWebp(buf, file, [w]) {
  await sharp(buf).resize({ width: targetW(w), withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(path.join(OUT, webpName(file)));
  await sharp(buf).resize({ width: smallW(w), withoutEnlargement: true }).webp({ quality: 68, effort: 5 }).toFile(path.join(OUT, webpName(file, true)));
}

async function download(id, size) {
  const res = await fetch(url(id, size), { redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get('content-type') || '';
  if (!type.startsWith('image/')) throw new Error(`unexpected content-type ${type}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Paints a soft pastel watercolor from a photograph: cream sky at the top, footer green at the bottom. */
export async function makeWatercolor(srcBuf, [w, h]) {
  const cream = { r: 244, g: 238, b: 223 };
  const base = await sharp(srcBuf).resize(w, h, { fit: 'cover', position: 'centre' }).median(13).blur(1.2).modulate({ saturation: 1.4, brightness: 1.15 }).linear(0.78, 62).toBuffer();
  // pigment edges: a darker, slightly sharper pass multiplied in softly
  const edges = await sharp(srcBuf).resize(w, h, { fit: 'cover', position: 'centre' }).median(5).greyscale().normalise().blur(0.6).linear(0.3, 182).toBuffer();
  // paper grain
  const grain = Buffer.alloc(w * h);
  for (let i = 0; i < grain.length; i += 1) grain[i] = 232 + Math.floor(Math.random() * 23);
  const paper = await sharp(grain, { raw: { width: w, height: h, channels: 1 } }).blur(0.8).png().toBuffer();
  const wash = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" stop-color="#F4EEDF" stop-opacity="1"/><stop offset=".3" stop-color="#F4EEDF" stop-opacity=".55"/>` +
      `<stop offset=".62" stop-color="#F4EEDF" stop-opacity=".12"/><stop offset=".8" stop-color="#072E1E" stop-opacity=".45"/>` +
      `<stop offset="1" stop-color="#072E1E" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
  );
  return sharp(base)
    .composite([
      { input: { create: { width: w, height: h, channels: 4, background: { ...cream, alpha: 0.2 } } }, blend: 'over' },
      { input: edges, blend: 'multiply' },
      { input: paper, blend: 'multiply' },
      { input: wash, blend: 'over' },
    ])
    .png({ compressionLevel: 9, palette: false })
    .toBuffer();
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  let failed = 0;
  const rows = [];
  const manifest = {};
  for (const [file, id, size, what] of MEDIA) {
    const big = webpName(file);
    const small = webpName(file, true);
    const want = [targetW(size[0])];
    try {
      const have = (await check(big, want)).ok && (await check(small)).ok;
      if (!VERIFY_ONLY && !(IF_MISSING && have)) await writeWebp(await download(id, size), file, size);
      const c = await check(big, want);
      const c2 = await check(small);
      if (!c.ok) throw new Error(c.why);
      if (!c2.ok) throw new Error(`small variant: ${c2.why}`);
      manifest[big] = [c.width, c2.width];
      rows.push(`OK    ${big.padEnd(30)} ${kb(c.bytes)}  ${c.dim.padEnd(10)} +sm ${kb(c2.bytes)}  ${what}`);
    } catch (e) {
      failed += 1;
      rows.push(`FAIL  ${big.padEnd(30)} ${e.message}`);
    }
  }
  try {
    // The committed footer-watercolor.webp is hand-tuned (scripts/paint-watercolor.py); only repaint when it is missing.
    if (!VERIFY_ONLY && !(await check(WATERCOLOR.file)).ok) {
      const src = WATERCOLOR_SRC ? await fs.readFile(WATERCOLOR_SRC) : await download(WATERCOLOR.id, [2400, 1350]);
      await writeWebp(await makeWatercolor(src, WATERCOLOR.size), 'footer-watercolor.png', WATERCOLOR.size);
    }
    const c = await check(WATERCOLOR.file, [targetW(WATERCOLOR.size[0])]);
    const c2 = await check(webpName('footer-watercolor.png', true));
    if (!c.ok) throw new Error(c.why);
    if (!c2.ok) throw new Error(`small variant: ${c2.why}`);
    manifest[WATERCOLOR.file] = [c.width, c2.width];
    rows.push(`OK    ${WATERCOLOR.file.padEnd(30)} ${kb(c.bytes)}  ${c.dim.padEnd(10)} +sm ${kb(c2.bytes)}  Painted watercolor transition`);
  } catch (e) {
    failed += 1;
    rows.push(`FAIL  ${WATERCOLOR.file.padEnd(30)} ${e.message}`);
  }
  if (!failed) await fs.writeFile(path.join(ROOT, 'src', 'data', 'mediaManifest.json'), `${JSON.stringify(manifest, null, 1)}\n`);
  console.log(rows.join('\n'));
  console.log(`\n${rows.length - failed}/${rows.length} images verified in public/images/ (each in two WebP sizes)`);
  if (failed) {
    console.log('Some files failed. Check your connection to images.unsplash.com and run `npm run fetch:media` again.');
    process.exit(IF_MISSING ? 0 : 1); // never block dev/build on a flaky network
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
