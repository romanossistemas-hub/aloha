import { clean, deliverLead, isValidEmail, json, looksLikeBot } from '../../shared/leads.js';

/** Sem este handler, um GET cairia no 404 de arquivo estatico. */
export const onRequest = () => json({ error: 'method-not-allowed' }, 405);

export async function onRequestPost({ request, env }) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return json({ error: 'invalid-json' }, 400);
  }

  // Responde 200 para o robo nao perceber o filtro, sem encaminhar nada.
  if (looksLikeBot(payload)) {
    return json({ ok: true });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 160);

  if (!name || !isValidEmail(email)) {
    return json({ error: 'missing-fields' }, 422);
  }

  try {
    await deliverLead({
      env,
      subject: `Contato pelo site — ${clean(payload.interest, 80) || 'assunto não informado'}`,
      fields: {
        Nome: name,
        'E-mail': email,
        Telefone: clean(payload.phone, 40),
        Interesse: clean(payload.interest, 80),
        Pessoas: clean(payload.people, 10),
        Datas: clean(payload.dates, 120),
        'Como conheceu': clean(payload.source, 120),
        Mensagem: clean(payload.message, 4000),
        Idioma: clean(payload.locale, 5),
      },
    });

    return json({ ok: true });
  } catch (error) {
    console.error('[contato] falha ao entregar mensagem', error);
    return json({ error: 'delivery-failed' }, 502);
  }
}
