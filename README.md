# Site — casa de retiro e recovery em São Conrado

Etapa 1 do site descrito no briefing de 27/08/2026: presença no ar antes da casa abrir, com marca, método, serviços, planos, captação de contato e lista de avisos, em português e inglês.

Stack: **Next.js 14 (App Router) + React 18 + Tailwind CSS**, em JavaScript. O site é exportado como HTML estático e publicado no **Cloudflare Workers** (assets + um Worker só para idioma e formulários).

---

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000 — desenvolvimento do Next
npm run build    # gera o site estático em out/
npm run preview  # http://localhost:8788 — roda no runtime do Cloudflare
npm run deploy   # publica no Cloudflare
```

Use `npm run dev` no dia a dia. Use `npm run preview` sempre que mexer nos formulários, porque só ele executa o Worker.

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
| Rotas dos formulários e redirecionamento de idioma | `worker.js` |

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

Duas rotas no Worker: `POST /api/contato` e `POST /api/newsletter`. Ambas validam os dados, têm campo isca contra robô e entregam pela mesma função em `shared/leads.js`.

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

## Painel de agendamentos (`/admin`)

Painel da equipe com banco Postgres no Supabase:

- **Visão geral**: pedidos para aprovar, reservas aguardando sinal, atendimentos de hoje e dos próximos 7 dias.
- **Agendamentos**: aprovar pedido de horário, marcar sinal recebido, remarcar, marcar como realizado ou falta, cancelar, criar agendamento manual e abrir o WhatsApp do cliente com a mensagem pronta (com o link do sinal).
- **Clientes**: busca, ficha, plano avulso/mensal, histórico de atendimentos.
- **Terapeutas**: perfil do site (bio, técnicas, fotos, Instagram), horários por dia da semana, duração da sessão, agenda do Google e sinal.
- **Equipe**: libera o acesso de quem foi convidado.

Quem é **administrador** vê e edita tudo. Quem é **terapeuta** vê e atualiza só os próprios agendamentos e os clientes que agendaram com ela/ele.

### Como o agendamento do site usa o banco

- Os horários oferecidos no site respeitam o expediente cadastrado no painel e descontam os agendamentos ativos (e a agenda do Google, se houver).
- Horário escolhido no site vira **Aguardando sinal** e fica reservado por 12 horas (`holdHours` em `shared/booking.js`). Sem o sinal, um cron do Worker (a cada 15 minutos) marca como **Expirado** e o horário volta a aparecer. Quando a equipe mexe no agendamento pelo painel, o prazo deixa de valer.
- Pedido de outro horário vira **Aguardando aprovação**. A equipe define data e hora no painel e aprova.
- O banco recusa dois agendamentos ativos no mesmo horário do mesmo terapeuta, mesmo que dois clientes cliquem ao mesmo tempo.
- O e-mail de aviso continua saindo como antes.

### Configuração (uma vez)

1. Crie o projeto em [supabase.com](https://supabase.com) (região São Paulo).
2. Em **SQL Editor**, rode `supabase/migrations/0001_painel.sql`. Ele cria as tabelas, as regras de acesso, o bucket de fotos e os cadastros de Renato e Myrian.
3. Em **Authentication → URL Configuration**, ponha o domínio do site em *Site URL* e acrescente `https://SEU-DOMINIO/admin/login/` (e `http://localhost:3000/admin/login/`) em *Redirect URLs*.
4. Em **Authentication → Users → Add user**, crie o seu usuário e, no SQL Editor, promova a administrador:
   ```sql
   update public.profiles set role = 'admin' where email = 'seu@email.com';
   ```
   Os demais entram por **Invite user** e são liberados na tela **Equipe**.
5. Em **Project Settings → API**, copie a URL e as chaves:
   - Variáveis de **build** (Cloudflare → *Settings → Build → Variables* e `.env.local`): `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - **Secrets** do Worker (Cloudflare → *Settings → Variables and Secrets* e `.dev.vars`): `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`. A service role ignora as regras de acesso. Nunca a coloque com prefixo `NEXT_PUBLIC_`.
6. Refaça o deploy.

Sem essas variáveis, o site continua funcionando como antes: os terapeutas vêm de `src/content/therapists.js` e o `/admin` mostra um aviso de configuração.

O perfil público dos terapeutas é lido do banco **no build**. Ao editar a bio ou as fotos, refaça o deploy para o site mostrar a mudança. Horários, duração e sinal valem na hora, porque o Worker lê do banco a cada consulta.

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

## Publicação no Cloudflare

O painel está conectado ao GitHub e dispara `npx wrangler deploy` a cada `push` na `main`. O `wrangler.toml` já manda o Wrangler rodar `npm run build` antes de publicar, gera o HTML em `out/` e sobe o Worker junto com os arquivos estáticos.

Não mude o comando de implantação para `wrangler pages deploy`: este projeto é um Worker com assets, que é o formato que o painel está usando.

Variáveis dos formulários: *Settings → Variables and Secrets*, com os nomes do `.env.example`. Depois, refaça o deploy.

O site fica em `aloha.<sua-conta>.workers.dev` (ou no domínio customizado em *Settings → Domains & Routes*). Se o domínio já estiver no Cloudflare, o DNS é configurado sozinho.

### Por que estático em vez do Next.js como servidor

O Cloudflare descontinuou o `next-on-pages`; o substituto (`vinext`) exige Next.js 16 e o adaptador OpenNext deixou de suportar o Next.js 14. Como este site é quase todo conteúdo fixo, exportá-lo como HTML sai mais rápido e mais barato do que emular o Next inteiro: as páginas vêm da CDN e só a raiz e os formulários executam código.

Duas peças do Next foram substituídas pelo Worker em `worker.js`, sem perda de comportamento:

- o middleware de idioma, que lê o `Accept-Language` e redireciona a raiz;
- as rotas de API `/api/contato` e `/api/newsletter`.

O código continua portátil: nada aqui é proprietário e o mesmo repositório roda em Vercel ou Netlify se um dia for preciso, bastando reverter o Worker.
