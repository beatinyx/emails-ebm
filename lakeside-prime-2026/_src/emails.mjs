// Template único + conteúdo dos 4 e-mails | Alcaenge Prime · Lakeside
// Redação: LKS-0003-26 - RÉGUA DE EMAIL MKT PRIME.pdf
// Botões levam ao WhatsApp da central (mensagem pré-preenchida por e-mail). CTA_URL=... sobrescreve todos.
const WPP = t => 'https://wa.me/5548991484492?text=' + encodeURIComponent(t);
const SITE = 'https://alcaenge.com.br';
const NAVY = '#0A3449', DEEP = '#0A3449', TEAL = '#74B5B2', AQUA = '#74B5B2', MIST = '#EEF6F6', ORANGE = '#EC642A', INK = '#0A3449', TEALD = '#4F9693';
const FONT = "'Montserrat','Segoe UI',Arial,Helvetica,sans-serif";
const LEGAL = 'Imagens meramente ilustrativas. Condição comercial exclusiva para clientes Alcaenge Prime, sujeita a disponibilidade e a alterações sem aviso prévio. Consulte um corretor.';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// **negrito** vira <strong> em aqua/branco conforme o contexto
const rich = (s, c) => esc(s).replace(/\*\*(.+?)\*\*/g, `<strong style="font-weight:700;color:${c};">$1</strong>`);

export const emails = [
  {
    file: 'email-01-convite.html', hero: { file: 'hero-01.jpg', img: 'web-membros.jpg', pos: '0% center', lg: true, overlay: true, alt: 'Dois homens se cumprimentam em um terraço ao entardecer.' },
    subject: '[NOME], conheça o Lakeside antes de todo mundo.',
    preheader: 'O novo lançamento da Alcaenge, com acesso antecipado para clientes Alcaenge Prime.',
    selo: { t: '', level: 1 },
    h1: 'Quem já faz parte\nda nossa **história**\ntem o privilégio\nde conhecer primeiro.',
    card: [
      'Você já construiu sua história com a Alcaenge. E é por isso que queremos convidar você a conhecer, em primeira mão, o nosso próximo lançamento.',
      { h: 'Lakeside. Vida que emana dentro e fora.' },
      'O Lakeside nasce no Central Park, um novo destino planejado em uma das regiões mais privilegiadas de Palhoça, conectado ao Quadrilátero Pagani, à Pedra Branca, aos Altos da Pedra e ao Passa Vinte. Sua inspiração vem do encontro entre a natureza e a vida urbana do icônico parque de Nova York.',
      'São apartamentos de 1 e 2 quartos, com opções de suíte e varanda, piscina com prainha, espaços gourmet e hall de entrada com cascata.',
      'Uma experiência de morar que se estende para além do empreendimento, pelos caminhos, áreas verdes e espaços de convivência do Central Park.',
    ],
    box: { kicker: 'Exclusividade Alcaenge Prime', date: 'De 15 a 20/12', text: 'Antes da abertura de reservas ao público, prevista para 21/12, você terá o privilégio de escolher e reservar sua unidade em primeira mão.', sub: 'Procure seu corretor ou imobiliária de confiança para conhecer as opções disponíveis e realizar sua reserva.' },
    // (sem botão: a chamada fica dentro do box, em outline)
    ctaUrl: null,
  },
  {
    file: 'email-02-oportunidade.html', hero: { file: 'hero-02.jpg', img: 'web-fachada2.jpg', pos: 'center 30%', halo: true, alt: 'Fachada do Lakeside, no Central Park, Pagani, Palhoça.' },
    subject: 'Lakeside: uma oportunidade reservada a você.',
    preheader: 'Até 20/12, clientes Alcaenge Prime têm prioridade na escolha da unidade.',
    selo: { t: '', level: 2 },
    h1big: true,
    h1: 'O privilégio de\nescolher primeiro\n**é seu.**',
    card: [
      'A partir de hoje, você pode reservar uma unidade no Lakeside, o novo empreendimento da Alcaenge no Central Park, no Pagani, em Palhoça.',
      'Seja para morar ou investir, é o momento de escolher o apartamento que melhor combina com seus planos, com a vantagem de uma condição comercial exclusiva.',
    ],
    box: { kicker: 'Exclusividade Alcaenge Prime', date: 'De 14 a 20/12', text: 'Durante esse período, as reservas são destinadas exclusivamente aos clientes Alcaenge Prime, antes da abertura ao público e às imobiliárias.' },
    cta: 'Falar com meu corretor',
    ctaUrl: WPP('Olá! Sou cliente Alcaenge Prime e quero falar com um corretor sobre o Lakeside.'),
  },
  {
    file: 'email-03-atendimento.html', hero: { file: 'hero-03.jpg', img: 'web-portaria3.jpg', pos: 'center 50%', halo: true, alt: 'Perspectiva ilustrada da portaria do Lakeside, com espelho d\'água e jardim.' },
    subject: 'Lakeside: o privilégio de escolher antes de todos.',
    preheader: 'Neste fim de semana, uma experiência de atendimento reservada aos clientes Alcaenge Prime.',
    selo: { t: '', level: 3 },
    h1: 'Novas possibilidades\npara **viver e investir.**\nA escolha é sua.',
    card: ['No Lakeside, cada tipologia oferece uma maneira diferente de viver o Central Park.'],
    tipos: [{ q: '1 quarto', m: 'De 33,76 a 34,23 m²' }, { q: '2 quartos', m: 'De 45,58 a 55,92 m²' }],
    tiposNote: 'Opções de suíte e varanda.',
    card2img: 'ambiente-sala.jpg',
    card2: ['Até 20/12, você tem a oportunidade de escolher sua unidade antes da abertura de reservas ao mercado, com uma condição comercial exclusiva.'],
    box: { date: 'Procure seu corretor e\ngaranta sua próxima conquista.', dsize: 28, softbreak: true, text: 'Você, que é Cliente Alcaenge Prime, pode conhecer todos os detalhes do Lakeside em primeira mão.', addr: 'Av. Alexandre Coelho, 501 – Pagani' },
    cta: 'Agendar minha visita',
    ctaUrl: WPP('Olá! Sou cliente Alcaenge Prime e quero agendar minha visita ao Lakeside.'),
  },
  {
    file: 'email-04-ultimo-dia.html', hero: { file: 'hero-04.jpg', img: 'web-piscina.jpg', pos: 'center 60%', halo: true, alt: 'Perspectiva ilustrada da piscina com prainha do Lakeside.' },
    subject: 'Últimas horas para aproveitar sua exclusividade Alcaenge Prime.',
    preheader: 'Amanhã, 21/12, as reservas do Lakeside serão abertas ao público.',
    selo: { t: 'Último dia', level: 4 },
    h1: 'Hoje, o privilégio de\nescolher ainda é **seu.**',
    card: [
      'Chegamos ao último dia do período exclusivo de reservas do Lakeside para clientes Alcaenge Prime.',
      'Até o fim do dia, você ainda pode escolher sua unidade no novo empreendimento da Alcaenge no Central Park e aproveitar sua condição comercial especial.',
    ],
    box: { date: 'A partir de amanhã, 21/12,\no Lakeside estará disponível\npara todo o mercado.', dsize: 28, softbreak: true, text: 'Procure seu corretor e escolha sua unidade do Lakeside com condição exclusiva já!' },
    cta: 'Quero aproveitar meu benefício Alcaenge Prime',
    ctaUrl: WPP('Olá! Sou cliente Alcaenge Prime e quero aproveitar meu benefício no Lakeside.'),
  },
];

const dots = '';

function seloHtml({ t, level }) {
  const big = level === 4;
  const pad = ['7px 16px', '8px 18px', '9px 20px', '12px 28px'][level - 1];
  const fs = [11, 12, 13, 17][level - 1];
  const bg = 'transparent';
  const col = '#FFFFFF';
  const bd = big ? ORANGE : (level === 3 ? AQUA : 'rgba(143,211,207,.55)');
  return `<span style="display:inline-block;padding:${pad};border:${level >= 3 ? 2 : 1}px solid ${bd};background-color:${bg};color:${col};font-family:${FONT};font-size:${fs}px;line-height:${fs + 4}px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">${esc(t)}</span>`;
}

const p = (t, last, dark) => `<p style="margin:0 0 ${last ? 0 : 16}px;font-family:${FONT};font-size:14.5px;line-height:24px;color:${dark ? '#EAF4F4' : INK};">${rich(t, dark ? TEAL : TEALD).replace(/(Passa) (Vinte)|(Pedra) (Branca)|(Altos) (da) (Pedra)|(Central) (Park)|(Nova) (York)/g, m => m.replace(/ /g, "&nbsp;"))}</p>`;
function cardParas(items, dark) {
  return items.map((it, i) => it.h
    ? `<p style="margin:6px 0 12px;font-family:${FONT};font-size:19px;line-height:26px;font-weight:300;color:${dark ? TEAL : TEALD};">${esc(it.h)}</p>`
    : p(it, i === items.length - 1, dark)).join('');
}
const card = (inner, dark) => `
          <tr><td class="px" style="padding:0 40px 18px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
              <td class="cardpad" style="background-color:${dark ? NAVY : MIST};${dark ? 'border:1px solid rgba(255,255,255,.22);' : ''}padding:34px 46px;">${inner}</td>
            </tr></table>
          </td></tr>`;

// tipologias: dois quadros com contorno branco, dentro do cartão azul
function tipos(e) {
  const col = t => `<td width="50%" valign="top" style="padding:0 6px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="border:1.5px solid ${AQUA};padding:20px 8px;">
    <div style="font-family:${FONT};font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#EAF4F4;">${esc(t.q)}</div>
    <div style="font-family:${FONT};font-size:19px;line-height:26px;font-weight:300;color:#FFFFFF;padding-top:6px;">${esc(t.m).replace(/^De /, 'De<br>')}</div>
  </td></tr></table></td>`;
  return `
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;"><tr>${e.tipos.map(col).join('')}</tr></table>
              <p style="margin:14px 0 0;text-align:center;font-family:${FONT};font-size:13px;line-height:20px;color:${AQUA};">${esc(e.tiposNote)}</p>`;
}

// cartão claro com foto sobreposta: a foto ocupa a coluna da direita e sai para fora do cartão (acima e abaixo)
function overlapCard(inner, img, base) {
  const bg = base + img;
  return `
          <tr><td class="ovl" style="padding:0 0 18px 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td class="ovl-sp" height="44" style="height:44px;font-size:0;line-height:0;">&nbsp;</td>
                <td class="ovl-img" rowspan="3" width="50%" background="${bg}" style="width:50%;background-color:#0A3449;background-image:url('${bg}');background-size:cover;background-position:center;">&nbsp;</td>
              </tr>
              <tr>
                <td class="cardpad" valign="middle" style="background-color:${MIST};padding:30px 24px 30px 40px;">${inner}</td>
              </tr>
              <tr>
                <td class="ovl-sp" height="44" style="height:44px;font-size:0;line-height:0;">&nbsp;</td>
              </tr>
            </table>
          </td></tr>`;
}

function box(b, level, base) {
  const dateSize = b.dsize || [30, 34, 34, 36][level - 1];
  return `
          <tr><td class="px" style="padding:6px 40px 8px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
              <td class="cardpad" align="center" background="${base}box-bg.jpg" style="background-color:#1F5F85;background-image:url(\'${base}box-bg.jpg\');background-size:cover;background-position:center;padding:30px 28px;border:1px solid rgba(255,255,255,.28);">
                ${b.kicker ? `<div style="font-family:${FONT};font-size:12px;line-height:18px;letter-spacing:2.5px;text-transform:uppercase;color:#FFFFFF;font-weight:600;">${esc(b.kicker)}</div>` : ""}
                <div class="date" style="font-family:${FONT};font-size:${dateSize}px;line-height:${dateSize + 8}px;font-weight:300;color:#FFFFFF;padding:10px 0 12px;">${esc(b.date).replace(/\n/g, b.softbreak ? ' <br class="dbr">' : "<br>")}</div>
                <div style="height:2px;width:46px;background-color:${ORANGE};margin:0 auto 14px;font-size:0;line-height:0;">&nbsp;</div>
                <div style="max-width:410px;margin:0 auto;font-family:${FONT};font-size:15px;line-height:24px;color:#F2FBFA;">${esc(b.text).replace(/ (\S+)$/, "&nbsp;$1").replace(/ (de|da|do|e|a|o|na|no|em) (?=\S)/g, " $1&nbsp;")}</div>
                ${b.sub ? `<div style="margin-top:20px;border:1.5px solid ${AQUA};padding:18px 10px;font-family:${FONT};font-size:15px;line-height:24px;font-weight:600;color:#FFFFFF;">${esc(b.sub).replace(/ (\S+) (\S+)$/, " $1&nbsp;$2")}</div>` : ''}
                ${b.addr ? `<div style="margin-top:16px;padding:12px 14px;background-color:rgba(9,24,34,.35);font-family:${FONT};font-size:14px;line-height:20px;color:#FFFFFF;font-weight:600;">&#128205; ${esc(b.addr)}</div>` : ''}
                ${b.wpp ? `<div style="margin-top:16px;padding:12px 14px;background-color:rgba(9,24,34,.35);font-family:${FONT};font-size:16px;line-height:22px;color:#FFFFFF;font-weight:700;">WhatsApp&nbsp; ${esc(b.wpp)}</div>` : ''}
              </td></tr></table>
          </td></tr>`;
}

function button(label, url) {
  return `
          <tr><td align="center" class="px" style="padding:20px 40px 40px;">
            <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${esc(url)}" style="height:${label.length > 60 ? 104 : 58}px;v-text-anchor:middle;width:552px;" arcsize="50%" stroke="f" fillcolor="${ORANGE}"><w:anchorlock/><center style="color:#FFFFFF;font-family:Arial,sans-serif;font-size:15px;font-weight:bold;">${esc(label)}</center></v:roundrect><![endif]-->
            <!--[if !mso]><!--><a href="${esc(url)}" target="_blank" class="btn" style="display:block;background-color:${ORANGE};color:#FFFFFF;font-family:${FONT};font-size:15px;line-height:20px;font-weight:700;letter-spacing:.4px;text-decoration:none;text-align:center;padding:19px 16px;border-radius:999px;box-shadow:0 8px 24px rgba(236,100,42,.35);mso-hide:all;">${esc(label)}</a><!--<![endif]-->
          </td></tr>`;
}

// abre a faixa com a textura de água (abaixo do hero)
function wrapStart(base, halo) {
  if (halo) return `<tr><td class="halobg" style="padding:0;background-color:#0A3449;background-image:url(\'${base}grafismo.png\'),url(\'${base}fundo-agua.jpg\');background-size:560px 560px,600px auto;background-position:center 4px,center top;background-repeat:no-repeat;" background="${base}fundo-agua.jpg"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">`;
  return `<tr><td style="padding:0;background-color:#0A3449;background-image:url(\'${base}fundo-agua.jpg\');background-size:600px auto;background-position:center top;background-repeat:no-repeat;" background="${base}fundo-agua.jpg"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">`;
}

function overlayHero(e, base, sizes) {
  const bg = base + e.hero.file;
  const lp = sizes['logo-prime.png'], ll = sizes['logo-lakeside.png'];
  return `
      <tr><td class="heroov" background="${bg}" width="600" height="460" valign="top" style="background-color:#0A3449;background-image:url('${bg}');background-size:600px 460px;background-repeat:no-repeat;background-position:center top;height:460px;">
        <!--[if gte mso 9]><v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:600px;height:460px;"><v:fill type="frame" src="${bg}" color="#0A3449"/><v:textbox inset="0,0,0,0"><![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td class="herotxt" width="350" valign="top" style="width:350px;padding:72px 0 0 36px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td valign="middle"><img src="${base}logo-prime.png" width="128" height="${Math.round(128*lp.h/lp.w)}" alt="Alcaenge Prime" style="display:block;border:0;color:#FFFFFF;font-family:${FONT};font-size:14px;"></td>
              <td valign="middle" style="padding:0 12px;"><div style="width:1px;height:26px;background-color:rgba(255,255,255,.4);font-size:0;line-height:0;">&nbsp;</div></td>
              <td valign="middle"><img src="${base}logo-lakeside.png" width="100" height="${Math.round(100*ll.h/ll.w)}" alt="Lakeside Residence" style="display:block;border:0;color:#FFFFFF;font-family:${FONT};font-size:14px;"></td>
            </tr></table>
            <h1 class="h1 h1hero" style="margin:34px 0 14px;font-family:${FONT};font-size:29px;line-height:36px;font-weight:300;color:#FFFFFF;">${rich(e.h1, AQUA).replace(/\n/g, "<br>")}</h1>
            <p style="margin:0;max-width:300px;font-family:${FONT};font-size:14.5px;line-height:22px;color:#EAF4F4;">${esc(e.card[0])}</p>
          </td>
          <td class="herogap" style="font-size:0;">&nbsp;</td>
        </tr></table>
        <!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
      </td></tr>`;
}

export function renderEmail(e, { base, sizes }) {
  const level = e.selo.level;
  const hs = sizes[e.hero.file];
  return `<!doctype html>
<html lang="pt-BR" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">
<!-- ASSUNTO: ${esc(e.subject)} -->
<!-- PRÉ-HEADER: ${esc(e.preheader)} -->
<title>${esc(e.subject)}</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><style>td,p,a,div{font-family:Arial,sans-serif !important;}</style><![endif]-->
<!--[if !mso]><!--><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&display=swap" rel="stylesheet"><!--<![endif]-->
<style>
  html,body{margin:0 !important;padding:0 !important;width:100% !important;background-color:#08141C;}
  *{-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;}
  table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;}
  img{-ms-interpolation-mode:bicubic;}
  a{text-decoration:none;}
  a[x-apple-data-detectors]{color:inherit !important;text-decoration:none !important;}
  @media only screen and (max-width:599px){
    .heroov{height:auto !important;background-size:100% auto !important;background-position:center bottom !important;padding-bottom:290px !important;}
    .herotxt{width:100% !important;display:block !important;padding:26px 22px 0 !important;box-sizing:border-box;}
    .herogap{display:none !important;}
    .ftc{display:block !important;width:100% !important;text-align:center !important;padding:6px 0 !important;}
    .ftdiv{display:none !important;}
    .ftc img{margin:0 auto !important;}
    .ftsite{float:none !important;margin:0 auto !important;}
    .container{width:100% !important;}
    .fluid{width:100% !important;max-width:100% !important;height:auto !important;}
    .px{padding-left:22px !important;padding-right:22px !important;}
    .cardpad{padding:26px 28px !important;}
    .ovl-sp{height:30px !important;}
    .dbr{display:none !important;}
    .ovl{padding-left:22px !important;padding-right:0 !important;}
    .ovl-img{width:38% !important;}
    .ovl .cardpad{padding:22px 14px 22px 22px !important;}
    .h1{font-size:25px !important;line-height:32px !important;}
    .halobg{background-size:93.5% auto,100% auto !important;background-position:center 4px,center top !important;}
    .h1hero{font-size:27px !important;line-height:34px !important;}
    .date{font-size:26px !important;line-height:32px !important;}
    .btn{font-size:14px !important;padding:18px 12px !important;}
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#08141C;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#08141C;opacity:0;">${esc(e.preheader)}${'&#8199;&#65279;&#847; '.repeat(40)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#08141C;"><tr><td align="center">
    <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
    <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background-color:#0A3449;"
${e.hero.overlay ? overlayHero(e, base, sizes) : `      <tr><td style="font-size:0;line-height:0;">
        <img src="${base}${e.hero.file}" width="${hs.w}" height="${hs.h}" alt="${esc(e.hero.alt)}" class="fluid" style="display:block;width:100%;max-width:${hs.w}px;height:auto;border:0;color:#FFFFFF;font-family:${FONT};font-size:14px;">
      </td></tr>
`}${wrapStart(base, e.hero.halo)}${e.hero.overlay ? "" : `${e.selo.t ? `      <tr><td align="center" class="px" style="padding:${e.hero.halo ? 100 : 6}px 40px 20px;">${seloHtml(e.selo)}</td></tr>` : ""}
      <tr><td class="px" style="padding:${e.hero.halo && !e.selo.t ? 100 : 0}px 40px 28px;text-align:center;">
        <h1 class="h1" style="margin:0;font-family:${FONT};font-size:${e.h1big ? 38 : 29}px;line-height:${e.h1big ? 46 : 37}px;font-weight:300;color:#FFFFFF;">${rich(e.h1, AQUA).replace(/\n/g, "<br>")}</h1>
      </td></tr>`}${card(cardParas(e.hero.overlay ? e.card.slice(1) : e.card, !!e.hero.halo) + (e.tipos ? tipos(e) : ''), !!e.hero.halo)}${e.card2 ? overlapCard(cardParas(e.card2, false), e.card2img, base) : ''}${box(e.box, level, base)}${e.cta ? button(e.cta, process.env.CTA_URL || e.ctaUrl) : '<tr><td style="height:40px;font-size:0;line-height:0;">&nbsp;</td></tr>'}
      <tr><td class="px" style="padding:6px 40px 6px;">
        <div style="height:1px;background-color:rgba(255,255,255,.25);font-size:0;line-height:0;margin-bottom:24px;">&nbsp;</div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td class="ftc" valign="middle" align="left" width="150"><img src="${base}logo-alcaenge-branco.png" width="140" height="${Math.round(140*sizes['logo-alcaenge-branco.png'].h/sizes['logo-alcaenge-branco.png'].w)}" alt="Alcaenge Construtora e Incorporadora" style="display:block;border:0;color:#FFFFFF;font-family:${FONT};font-size:16px;"></td>
          <td class="ftc" valign="middle" align="center"><table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
            <td valign="middle"><a href="https://wa.me/5548991484492"><img src="${base}ico-whatsapp.png" width="22" height="22" alt="WhatsApp" style="display:block;border:0;"></a></td>
            <td valign="middle" style="padding-left:10px;font-family:${FONT};font-size:15px;line-height:20px;color:#FFFFFF;font-weight:600;white-space:nowrap;"><a href="https://wa.me/5548991484492" style="color:#FFFFFF;text-decoration:none;">(48) 99148-4492</a></td>
          </tr></table></td></tr></table></td>
          <td class="ftdiv" valign="middle" align="center" width="28"><div style="width:2px;height:40px;background-color:#EC642A;margin:0 auto;font-size:0;line-height:0;">&nbsp;</div></td>
          <td class="ftc" valign="middle" align="right"><table role="presentation" cellpadding="0" cellspacing="0" border="0" align="right" class="ftsite"><tr>
            <td valign="middle"><a href="${SITE}"><img src="${base}ico-site.png" width="22" height="22" alt="Site Alcaenge" style="display:block;border:0;"></a></td>
            <td valign="middle" style="padding-left:8px;font-family:${FONT};font-size:14px;line-height:20px;color:#FFFFFF;"><a href="${SITE}" style="color:#FFFFFF;text-decoration:none;">alcaenge.com.br</a></td>
          </tr></table></td>
        </tr></table>
      </td></tr>
      <tr><td class="px" align="center" style="padding:18px 48px 36px;font-family:${FONT};font-size:11px;line-height:17px;color:#7FA3AB;">${esc(LEGAL)}</td></tr>
      </table></td></tr>
    </table>
    <!--[if mso]></td></tr></table><![endif]-->
  </td></tr></table>
</body>
</html>
`;
}
