// reduz os originais (src-*.jpg) para versões leves usadas nas fatias
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage } from '@napi-rs/canvas';
const A = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets');
for (const f of fs.readdirSync(A).filter(f => f.startsWith('src-'))) {
  const out = path.join(A, f.replace('src-', 'web-').replace(/\.\w+$/, '.jpg'));
  if (fs.existsSync(out)) continue;
  const im = await loadImage(fs.readFileSync(path.join(A, f)));
  const w = Math.min(1600, im.width), h = Math.round(im.height * w / im.width);
  const c = createCanvas(w, h); c.getContext('2d').drawImage(im, 0, 0, w, h);
  fs.writeFileSync(out, c.toBuffer('image/jpeg', 85)); console.log(out, w, h);
}
