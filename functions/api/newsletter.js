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

  if (looksLikeBot(payload)) {
    return json({ ok: true });
  }

  const email = clean(payload.email, 160);

  if (!isValidEmail(email)) {
    return json({ error: 'invalid-email' }, 422);
  }

  try {
    await deliverLead({
      env,
      subject: 'Nova inscrição na lista de avisos',
      fields: {
        Nome: clean(payload.name, 120),
        'E-mail': email,
        Idioma: clean(payload.locale, 5),
      },
    });

    return json({ ok: true });
  } catch (error) {
    console.error('[newsletter] falha ao registrar inscrição', error);
    return json({ error: 'delivery-failed' }, 502);
  }
}
