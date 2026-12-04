// Publishes the CV from assets/cv (the single place you keep it) to the site.
// Runs automatically before `npm run dev` and `npm run build` (including on Vercel).
// To update your CV: replace the PDF in assets/cv — nothing else to change.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// Match the folder name case-insensitively (assets/cv, assets/CV…): Vercel's Linux is case-sensitive.
const cvFolder = fs.readdirSync(path.resolve('assets')).find((d) => d.toLowerCase() === 'cv') ?? 'cv';
const SRC_DIR = path.resolve('assets', cvFolder);
const OUT_DIR = path.resolve('public/cv');
const OUT_NAME = 'Timothy-Miyenseigha-CV.pdf';
const META = path.resolve('data/cv.generated.json');

const pdf = fs.existsSync(SRC_DIR) && fs.readdirSync(SRC_DIR).find((f) => f.toLowerCase().endsWith('.pdf'));

fs.rmSync(OUT_DIR, { recursive: true, force: true });
if (!pdf) {
  fs.writeFileSync(META, JSON.stringify({ url: null }, null, 2));
  console.log('copy-cv: no PDF in assets/cv — the Grab my CV button is hidden');
} else {
  const buf = fs.readFileSync(path.join(SRC_DIR, pdf));
  const hash = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, OUT_NAME), buf);
  // The ?v= fingerprint changes whenever the PDF changes, so browsers never reuse an old copy.
  fs.writeFileSync(META, JSON.stringify({ url: `/cv/${OUT_NAME}?v=${hash}`, source: `assets/${cvFolder}/${pdf}` }, null, 2));
  console.log(`copy-cv: published assets/${cvFolder}/${pdf} (v=${hash})`);
}
