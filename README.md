# Site — casa de retiro e recovery em São Conrado

Etapa 1 do site descrito no briefing de 27/08/2026: presença no ar antes da casa abrir, com marca, método, serviços, planos, captação de contato e lista de avisos, em português e inglês.

Stack: **Next.js 14 (App Router) + React 18 + Tailwind CSS**, em JavaScript. Todas as páginas são geradas estaticamente.

---

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm start       # serve o build
```

A raiz `/` redireciona para `/pt` ou `/en` conforme o idioma do navegador.

---

## Onde mexer em cada coisa

| O que você quer mudar | Arquivo |
| --- | --- |
| Nome da marca, contatos, WhatsApp, Instagram, domínio | `src/content/site.config.js` |
| Ligar ou desligar seções por fase | `src/content/site.config.js` → `phases` |
| Todo o texto em português | `src/i18n/dictionaries/pt.json` |
| Todo o texto em inglês | `src/i18n/dictionaries/en.json` |
| Cores, tipografia e espaçamentos | `tailwind.config.js` |
| Estilos base e componentes de CSS | `src/app/globals.css` |
| Destino dos formulários | `src/lib/leads.js` + variáveis de ambiente |

Nenhum texto está escrito dentro de componente. Trocar uma frase é editar o JSON do idioma, sem tocar em código.

---

## Entrega faseada

O briefing pede que a Etapa 1 vá ao ar sabendo para onde o site cresce. As seções das etapas seguintes já existem no código e são ligadas por flag, sem refazer rota, menu ou estrutura:

```js
phases: {
  contactForm: true,       // Etapa 1
  whatsapp: true,          // Etapa 1
  newsletter: true,        // Etapa 1
  onlineBooking: false,    // Etapa 2 — agendamento conectado à agenda
  lodgingBooking: false,   // Etapa 2 — reserva de hospedagem
  recurringPayment: false, // Etapa 2 — cobrança dos planos
  googleMaps: false,       // Etapa 2 — mapa e ficha do Google
  photoGallery: false,     // Etapa 2 — ensaio fotográfico
  blog: false,             // Etapa 2 — CMS de conteúdo
}
```

Enquanto `lodgingBooking` é `false`, a seção de retiros mostra o aviso de abertura e manda para a lista de espera. Virando `true`, o mesmo bloco passa a oferecer o pedido de reserva. Mesma lógica para o mapa, a galeria e o aviso de cobrança recorrente nos planos.

---

## Bilíngue

Estrutura de rotas `/{locale}/...`, com dicionário por idioma carregado sob demanda. Para acrescentar um terceiro idioma: adicionar o código em `src/i18n/config.js`, criar o JSON correspondente e registrá-lo em `src/i18n/getDictionary.js`. Rotas, menus e componentes não mudam.

As URLs das páginas legais usam slug em português nos dois idiomas. Se quiser slug traduzido depois, entra por `rewrites` no `next.config.mjs`, sem mover arquivo.

---

## Formulários

Duas rotas de API: `POST /api/contato` e `POST /api/newsletter`. Ambas validam os dados, têm campo isca contra robô e entregam pela mesma função em `src/lib/leads.js`.

Sem variáveis de ambiente configuradas, a mensagem fica no log do servidor e o visitante recebe a confirmação normalmente — útil em desenvolvimento. Para enviar e-mail de verdade, copie `.env.example` para `.env.local` e preencha:

```
RESEND_API_KEY=...
LEADS_TO_EMAIL=destino@dominio.com.br
LEADS_FROM_EMAIL=site@dominio.com.br
```

Trocar de provedor (SMTP, Mailchimp, Brevo) é reescrever só a função `deliverLead`.

O formulário de contato faz a triagem pedida no briefing — data, número de pessoas e como conheceu a casa — mas os campos de data e de quantidade só aparecem quando o assunto é hospedagem, grupo ou curso, para não virar interrogatório logo na primeira tela.

---

## Decisões que vieram do briefing

- **Sem endereço publicado.** O site fala em "São Conrado, ao pé da Pedra da Gávea" e informa que o endereço completo vai na confirmação. O mapa e a ficha do Google entram na fase 2.
- **Sem estética de clínica.** Paleta de verde de Mata Atlântica, pedra, madeira e água sobre neutros quentes; nada de azul claro de spa.
- **Sem banco de imagens.** A primeira tela é desenhada em SVG e gradiente, não em foto de pedra empilhada. Os espaços do ensaio fotográfico estão marcados e ligam pela flag `photoGallery`.
- **Nada que sugira tratamento ou cura.** O texto fala de descanso, cuidado e reeducação de hábitos. O acolhimento por encaminhamento não aparece em nenhum lugar do site, nem como palavra-chave.
- **Silêncio como premissa.** Animações lentas, muito espaço em branco, texto curto, nenhuma contagem regressiva e nenhuma chamada de urgência.
- **Política de cancelamento publicada**: 24h para serviços, 4 dias para hospedagem, em página própria e no FAQ.
- **Preparado para performance em conexão ruim**: páginas estáticas, sem biblioteca de animação, sem fonte pesada, ~98 kB de JavaScript na home.

---

## Pendências que dependem do cliente

Estes pontos estão marcados como "a definir" no briefing e ficaram com valor provisório no código:

1. **Nome da marca** — o site usa `Aloha Malie` (candidata principal). Trocar em `siteConfig.brandNameParts`.
2. **Logo** — o cabeçalho usa a marca tipográfica. Substituir por arquivo quando existir.
3. **Paleta final em HEX** — a atual segue a direção descrita, mas não veio código de cor fechado.
4. **Fotos** — 180 registros de vistoria a garimpar e ensaio a produzir.
5. **Depoimentos** — os três atuais são exemplos de estrutura; substituir pelos reais autorizados.
6. **E-mail de destino dos formulários, WhatsApp e @ do Instagram** — hoje com valores provisórios em `site.config.js`.
7. **Domínio** — `siteConfig.url` aponta para um endereço provisório.
8. **Valor do plano padrão de 4h** — o briefing traz R$ 1.600 em um ponto e a faixa de R$ 1.200 a R$ 1.800 em outro. O site publica a faixa.

---

## Publicação

O projeto é Next.js padrão, sem nada proprietário: roda em Vercel, Netlify, Railway, Docker ou qualquer VPS com Node 18+. O código é portátil e os acessos ficam em nome do cliente, como pedido no briefing.
