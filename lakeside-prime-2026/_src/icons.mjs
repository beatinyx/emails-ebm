// Gera rodape-logo.png (logo branco), ico-whatsapp.png e ico-site.png (brancos) a partir dos arquivos do rodapé
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage } from '@napi-rs/canvas';
const A = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets');
// ícones: recorta do rodapé colorido e converte a tinta escura em branco com transparência
const src = await loadImage(fs.readFileSync(path.join(A, 'rodape-cor.png')));
function icon(name, x, y, w, h) {
  const c = createCanvas(w, h), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  g.drawImage(src, x, y, w, h, 0, 0, w, h);
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const lum = (d[i] + d[i + 1] + d[i + 2]) / 3; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = (255 - lum) < 60 ? 0 : Math.min(255, (255 - lum) * 1.5); }
  g.putImageData(im, 0, 0);
  fs.writeFileSync(path.join(A, name), c.toBuffer('image/png'));
}
icon('ico-whatsapp.png', 315, 40, 30, 30);
icon('ico-site.png', 588, 40, 36, 36);
