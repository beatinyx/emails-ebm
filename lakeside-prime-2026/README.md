# LKS-0003-26 · Régua de e-mail Alcaenge Prime · Lakeside

4 e-mails do lançamento Lakeside (acesso antecipado Alcaenge Prime, 14 a 20/12). Redação: `LKS-0003-26 - RÉGUA DE EMAIL MKT PRIME.pdf`.

| Arquivo | Assunto | Pré-header |
|---|---|---|
| `email-01-convite.html` | [NOME], conheça o Lakeside antes de todo mundo. | O novo lançamento da Alcaenge, com acesso antecipado para clientes Alcaenge Prime. |
| `email-02-oportunidade.html` | Lakeside: uma oportunidade reservada a você. | Até 20/12, clientes Alcaenge Prime têm prioridade na escolha da unidade. |
| `email-03-atendimento.html` | Lakeside: o privilégio de escolher antes de todos. | Neste fim de semana, uma experiência de atendimento reservada aos clientes Alcaenge Prime. |
| `email-04-ultimo-dia.html` | Últimas horas para aproveitar sua exclusividade Alcaenge Prime. | Amanhã, 21/12, as reservas do Lakeside serão abertas ao público. |

## Subir no RD Station Marketing

1. Faça o merge na `main`: as imagens só ficam no ar (jsDelivr) depois disso. O cache pode levar até 12h para atualizar se uma imagem mudar (ou troque o nome do arquivo).
2. No RD: novo e-mail, importar HTML (colar o código do arquivo).
3. **Assunto e pré-header** são campos do RD (não vêm do HTML). Copie da tabela acima e troque `[NOME]` pela variável de primeiro nome do RD (inserir pelo botão de variável do campo de assunto).
4. O rodapé de descadastro é adicionado pelo RD automaticamente; não há link de descadastro no HTML.
5. Os botões abrem o WhatsApp da central (48 99148-4492) com mensagem pré-preenchida por e-mail; o rodapé leva ao WhatsApp e a alcaenge.com.br. Para outro destino em todos os botões: `CTA_URL=https://... npm run build:lakeside-prime`.

## Estrutura

- Template único em `_src/emails.mjs`; textos, botões, selo, rodapé e legal são HTML (Montserrat, fallback Arial). Botão com VML para Outlook.
- Imagens em `images/`: heroes (foto + logos/aréola), textura de água, logos, ícones. Cada imagem tem também uma cópia com o hash no nome (`hero-03.1a2b3c4d.jpg`): o HTML aponta para ela, assim o RD e o CDN nunca reaproveitam uma versão antiga. Originais pesados ficam em `_src/assets/src-*` (fora do git).
- Mobile: breakpoint 599px.

## Gerar de novo

```bash
npm install
npm run build:lakeside-prime                      # URLs absolutas (jsDelivr)
IMG_BASE=images/ npm run build:lakeside-prime     # pré-visualização local
```

Variáveis: `IMG_BASE`, `CTA_URL`, `SKIP_IMAGES=1` (só regenera os HTMLs).
