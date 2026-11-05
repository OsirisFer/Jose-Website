/**
 * Usage: node scripts/generate-og-image.mjs
 * Generates public/og-image.png (1200x630) by compositing the existing
 * layered logo assets (same geometry as AnimatedLogo in "centered" mode)
 * next to the practice name — no new artwork, no invented photos.
 */
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '../public');
const logoDir = path.join(publicDir, 'logo');

const WIDTH = 1200;
const HEIGHT = 630;

const SOFT_BEIGE = '#f2e8df';
const SALMON_DARK = '#a05d46';
const LOGO_GRAY = '#8a847f';
const WING_SALMON = '#c49a82';

// Mirrors AnimatedLogo.module.css geometry (container aspect-ratio 1610/1666,
// "centeredMode" offsets — used when hideText is true, same as the Hero logo).
const MARK_W = 420;
const MARK_H = Math.round((MARK_W * 1666) / 1610);

const pct = (v, base) => Math.round((v / 100) * base);

const layers = [
  { file: 'beige_bg.webp', left: 35.217, top: 18.367, width: 28.261, height: 67.707 },
  { file: 'left_wing.webp', left: 19.876, top: 23, width: 32.298, height: 67.887 },
  { file: 'right_wing.webp', left: 47.267, top: 23, width: 31.242, height: 67.827 },
  { file: 'jdot.webp', left: 42.422, top: 39, width: 9.876, height: 34.154 },
];

async function buildMark() {
  const composites = [];
  for (const layer of layers) {
    const w = pct(layer.width, MARK_W);
    const h = pct(layer.height, MARK_H);
    const buf = await sharp(path.join(logoDir, layer.file))
      .resize({ width: w, height: h, fit: 'fill' })
      .toBuffer();
    composites.push({
      input: buf,
      left: pct(layer.left, MARK_W),
      top: pct(layer.top, MARK_H),
    });
  }

  return sharp({
    create: {
      width: MARK_W,
      height: MARK_H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(composites)
    .png()
    .toBuffer();
}

async function main() {
  const mark = await buildMark();
  const markTop = Math.round((HEIGHT - MARK_H) / 2);
  const markLeft = 90;

  const textSvg = `
    <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${SOFT_BEIGE}" />
      <text x="600" y="270" font-family="Georgia, 'PT Serif', serif" font-size="54" fill="${LOGO_GRAY}">
        Psicóloga
      </text>
      <text x="600" y="340" font-family="Georgia, 'PT Serif', serif" font-size="54" fill="${SALMON_DARK}">
        Josefina García da Rosa
      </text>
      <text x="600" y="398" font-family="Georgia, 'PT Serif', serif" font-size="28" fill="${WING_SALMON}" letter-spacing="1">
        Psicología Clínica Integral
      </text>
      <text x="600" y="452" font-family="Arial, sans-serif" font-size="25" fill="${LOGO_GRAY}" letter-spacing="0.5">
        Maldonado · Punta del Este · San Carlos
      </text>
    </svg>
  `;

  await sharp(Buffer.from(textSvg))
    .composite([{ input: mark, left: markLeft, top: markTop }])
    .png()
    .toFile(path.join(publicDir, 'og-image.png'));

  console.log('Generated public/og-image.png');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
