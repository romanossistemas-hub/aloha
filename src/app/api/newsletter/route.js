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

  if (looksLikeBot(payload)) {
    return NextResponse.json({ ok: true });
  }

  const email = clean(payload.email, 160);

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'invalid-email' }, { status: 422 });
  }

  try {
    await deliverLead({
      subject: 'Nova inscrição na lista de avisos',
      fields: {
        Nome: clean(payload.name, 120),
        'E-mail': email,
        Idioma: clean(payload.locale, 5),
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[newsletter] falha ao registrar inscrição', error);
    return NextResponse.json({ error: 'delivery-failed' }, { status: 502 });
  }
}
