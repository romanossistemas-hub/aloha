# Site — casa de retiro e recovery em São Conrado

Etapa 1 do site descrito no briefing de 27/08/2026: presença no ar antes da casa abrir, com marca, método, serviços, planos, captação de contato e lista de avisos, em português e inglês.

Stack: **Next.js 14 (App Router) + React 18 + Tailwind CSS**, em JavaScript. O site é exportado como HTML estático e publicado no **Cloudflare Pages**; os dois formulários rodam como **Pages Functions**.

---

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000 — desenvolvimento do Next
npm run build    # gera o site estático em out/
npm run preview  # http://localhost:8788 — roda no runtime do Cloudflare
npm run deploy   # publica no Cloudflare Pages
```

Use `npm run dev` no dia a dia. Use `npm run preview` sempre que mexer nos formulários, porque só ele executa as Pages Functions.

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
| Destino dos formulários | `shared/leads.js` + variáveis de ambiente |
| Rotas dos formulários | `functions/api/` |
| Redirecionamento de idioma na raiz | `functions/index.js` |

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

Duas Pages Functions: `POST /api/contato` e `POST /api/newsletter`. Ambas validam os dados, têm campo isca contra robô e entregam pela mesma função em `shared/leads.js`.

Sem variáveis de ambiente configuradas, a mensagem fica no log do Worker e o visitante recebe a confirmação normalmente — útil em desenvolvimento. Para enviar e-mail de verdade, defina as três variáveis no painel do Cloudflare (**Settings → Variables and Secrets**), com os mesmos nomes do `.env.example`:

```
RESEND_API_KEY=...
LEADS_TO_EMAIL=destino@dominio.com.br
LEADS_FROM_EMAIL=site@dominio.com.br
```

Marque `RESEND_API_KEY` como *Secret*. Localmente, o `npm run preview` lê essas variáveis de um arquivo `.dev.vars` na raiz (mesmo formato, não versionado).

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

## Publicação no Cloudflare Pages

O deploy é automático a partir do GitHub: cada `push` na branch `main` gera uma nova versão.

**Configuração inicial**, uma vez só, no painel do Cloudflare em *Workers & Pages → Create → Pages → Connect to Git*:

| Campo | Valor |
| --- | --- |
| Repositório | `romanossistemas-hub/aloha` |
| Branch de produção | `main` |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |

Depois de conectar, defina as variáveis dos formulários em *Settings → Variables and Secrets* e refaça o deploy para que elas passem a valer.

O site fica disponível em `aloha.pages.dev`. Para usar domínio próprio, vá em *Custom domains → Set up a domain*: se o domínio já estiver no Cloudflare, o DNS é configurado sozinho; se estiver em outro registrador, o painel mostra o `CNAME` a apontar. O certificado SSL é emitido automaticamente.

Também dá para publicar direto da máquina com `npm run deploy`, sem passar pelo GitHub — útil para testar antes de commitar.

### Por que estático em vez do Next.js como servidor

O Cloudflare descontinuou o `next-on-pages`; o substituto (`vinext`) exige Next.js 16 e o adaptador OpenNext deixou de suportar o Next.js 14. Como este site é quase todo conteúdo fixo, exportá-lo como HTML sai mais rápido e mais barato do que emular o Next inteiro num Worker: as páginas vêm da CDN e só os formulários executam código.

Duas peças do Next foram substituídas por equivalentes do Cloudflare, sem perda de comportamento:

- o middleware de idioma virou `functions/index.js`, que lê o `Accept-Language` e redireciona a raiz;
- as rotas de API viraram Pages Functions em `functions/api/`.

O código continua portátil: nada aqui é proprietário e o mesmo repositório roda em Vercel ou Netlify se um dia for preciso, bastando reverter essas duas peças.
