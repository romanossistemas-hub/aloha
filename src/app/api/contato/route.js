import { NextResponse } from 'next/server';
import { clean, deliverLead, isValidEmail, looksLikeBot } from '@/lib/leads';

export const runtime = 'nodejs';

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid-json' }, { status: 400 });
  }

  // Responde 200 para o robo nao perceber o filtro, sem encaminhar nada.
  if (looksLikeBot(payload)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 160);

  if (!name || !isValidEmail(email)) {
    return NextResponse.json({ error: 'missing-fields' }, { status: 422 });
  }

  try {
    await deliverLead({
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

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[contato] falha ao entregar mensagem', error);
    return NextResponse.json({ error: 'delivery-failed' }, { status: 502 });
  }
}
