/**
 * Entrega dos formularios, compartilhada pelas Pages Functions.
 *
 * Sem provedor configurado, a mensagem apenas fica no log do Worker e o
 * visitante recebe confirmacao. Definindo RESEND_API_KEY, LEADS_TO_EMAIL e
 * LEADS_FROM_EMAIL nas variaveis do projeto no Cloudflare, a mesma funcao
 * passa a enviar e-mail de verdade, sem alterar componentes nem rotas.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (value) => typeof value === 'string' && EMAIL_RE.test(value.trim());

export const clean = (value, maxLength = 2000) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

/** O campo isca `company` so e preenchido por robo. */
export const looksLikeBot = (payload) => Boolean(clean(payload?.company, 80));

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

export async function deliverLead({ subject, fields, env }) {
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');

  const apiKey = env?.RESEND_API_KEY;
  const to = env?.LEADS_TO_EMAIL;
  const from = env?.LEADS_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.info(`[lead] ${subject}\n${body}`);
    return { delivered: false, reason: 'provider-not-configured' };
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: to.split(',').map((address) => address.trim()),
      subject,
      text: body,
      reply_to: fields['E-mail'] || undefined,
    }),
  });

  if (!response.ok) {
    throw new Error(`email provider responded ${response.status}`);
  }

  return { delivered: true };
}
