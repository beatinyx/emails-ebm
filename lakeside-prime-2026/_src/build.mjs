// Build dos e-mails Alcaenge Prime | Lakeside
//   npm run build:lakeside-prime            -> imagens + HTMLs (caminhos relativos)
//   IMG_BASE=https://.../ npm run build:lakeside-prime -> URLs absolutas
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { serve } from '../../vsm-black-2026/_src/lib.mjs';
import puppeteer from 'puppeteer-core';
const launch = () => puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars','--no-sandbox'] });
import { emails, renderEmail } from './emails.mjs';
const SRC = path.dirname(fileURLToPath(import.meta.url)), OUT = path.resolve(SRC, '..'), IMG = path.join(OUT, 'images');
fs.mkdirSync(IMG, { recursive: true });
if (!process.env.SKIP_IMAGES) {
  await import('./resize.mjs');
  { // textura de água escurecida com o azul Alcaenge (#0A3449)
    const im = await loadImage(fs.readFileSync(path.join(SRC, 'assets/web-agua.jpg')));
    const W = 800, H = 2400, r = Math.max(W / im.width, H / im.height);
    const c = createCanvas(W, H), g = c.getContext('2d');
    g.drawImage(im, (W - im.width * r) / 2, 0, im.width * r, im.height * r);
    g.fillStyle = 'rgba(10,52,73,.80)'; g.fillRect(0, 0, W, H);
    const fd = g.createLinearGradient(0, 0, 0, 220); fd.addColorStop(0, 'rgba(10,52,73,1)'); fd.addColorStop(1, 'rgba(10,52,73,0)'); g.fillStyle = fd; g.fillRect(0, 0, W, 220); // topo da textura nasce do azul escuro
    fs.writeFileSync(path.join(IMG, 'fundo-agua.jpg'), c.toBuffer('image/jpeg', 72));
    fs.copyFileSync(path.join(IMG, 'fundo-agua.jpg'), path.join(SRC, 'assets/fundo-agua.jpg'));
  }
  const { server, url } = await serve(SRC); const browser = await launch(); const page = await browser.newPage();
  await page.setViewport({ width: 600, height: 800, deviceScaleFactor: 2 });
  for (const e of emails) {
    await page.goto(`${url}/slices.html?img=${e.hero.img}${e.hero.lg?"&lg=1":""}&pos=${encodeURIComponent(e.hero.pos)}`, { waitUntil: 'networkidle0' });
    await (await page.$('#hero')).screenshot({ path: path.join(IMG, e.hero.file), type: 'jpeg', quality: 84 });
  }
  await browser.close(); server.close();
  fs.copyFileSync(path.join(SRC, 'assets/logo-prime.png'), path.join(IMG, 'logo-prime.png'));
  await import('./icons.mjs');
  { // fundo dos boxes: recorte do degradê azul, levemente escurecido
    const bi = await loadImage(fs.readFileSync(path.join(SRC, 'assets/src-gradiente.webp'))); const bc = createCanvas(1040, 520), bg = bc.getContext('2d');
    bg.drawImage(bi, 800, 250, 1000, 500, 0, 0, 1040, 520); bg.fillStyle = 'rgba(10,52,73,.28)'; bg.fillRect(0, 0, 1040, 520);
    const bj = bc.toBuffer('image/jpeg', 84); fs.writeFileSync(path.join(IMG, 'box-bg.jpg'), bj); fs.writeFileSync(path.join(SRC, 'assets/box-bg.jpg'), bj);
  }
  { // fundo claro (tipologias): zona mais clara do degradê azul
    const bi = await loadImage(fs.readFileSync(path.join(SRC, 'assets/src-gradiente.webp'))); const bc = createCanvas(520, 260), bg = bc.getContext('2d');
    bg.drawImage(bi, 100, 640, 900, 450, 0, 0, 520, 260); bg.fillStyle = 'rgba(10,52,73,.14)'; bg.fillRect(0, 0, 520, 260);
    const bj = bc.toBuffer('image/jpeg', 84); fs.writeFileSync(path.join(IMG, 'box-claro.jpg'), bj);
  }
  { // aréola: arte final + fade forte para baixo
    const gi = await loadImage(fs.readFileSync(path.join(SRC, 'assets/grafismo.png'))); const gc = createCanvas(gi.width, gi.height), gg = gc.getContext('2d');
    gg.drawImage(gi, 0, 0); gg.globalCompositeOperation = 'destination-in';
    const mk = gg.createLinearGradient(0, 0, 0, gi.height); mk.addColorStop(0, 'rgba(0,0,0,1)'); mk.addColorStop(0.4, 'rgba(0,0,0,.65)'); mk.addColorStop(0.75, 'rgba(0,0,0,.12)'); mk.addColorStop(1, 'rgba(0,0,0,0)');
    gg.fillStyle = mk; gg.fillRect(0, 0, gi.width, gi.height);
    fs.writeFileSync(path.join(IMG, 'grafismo.png'), gc.toBuffer('image/png'));
  }
  fs.copyFileSync(path.join(SRC, 'assets/rodape-branco.png'), path.join(IMG, 'logo-alcaenge-branco.png'));
  for (const n of ['ico-whatsapp.png', 'ico-site.png']) fs.copyFileSync(path.join(SRC, 'assets', n), path.join(IMG, n));
  fs.copyFileSync(path.join(SRC, 'assets/logo-lakeside.png'), path.join(IMG, 'logo-lakeside.png'));
}
const sizes = {};
for (const f of fs.readdirSync(IMG)) {
  const im = await loadImage(fs.readFileSync(path.join(IMG, f)));
  const k = f === 'logo-prime.png' ? 0.5 : 1; // logo: exibida a 50% do tamanho original
  sizes[f] = f === 'logo-lakeside.png' ? { w: 120, h: Math.round(120 * im.height / im.width) } : f === 'logo-prime.png' ? { w: 160, h: Math.round(160 * im.height / im.width) } : { w: Math.round(im.width / 2), h: Math.round(im.height / 2) };
}
// RD Station precisa de URLs absolutas: por padrão, jsDelivr servindo a pasta images/ da main (só funciona após o merge).
// Para pré-visualizar localmente: IMG_BASE=images/ npm run build:lakeside-prime
const base = process.env.IMG_BASE || 'https://cdn.jsdelivr.net/gh/beatinyx/emails-ebm@main/lakeside-prime-2026/images/';
// cache-busting: ?v=<hash do arquivo> em cada imagem, para navegador/RD/CDN nunca servirem versão antiga
import crypto from 'node:crypto';
const ver = f => crypto.createHash('md5').update(fs.readFileSync(path.join(IMG, f))).digest('hex').slice(0, 8);
for (const e of emails) {
  let html = renderEmail(e, { base, sizes });
  for (const f of fs.readdirSync(IMG)) html = html.split(base + f).join(base + f + '?v=' + ver(f));
  fs.writeFileSync(path.join(OUT, e.file), html); console.log('html', e.file);
}
