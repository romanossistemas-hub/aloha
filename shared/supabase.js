/**
 * Acesso ao Supabase pelo Worker, via REST (PostgREST), com a chave
 * service_role. Essa chave ignora as regras de acesso do banco, entao so
 * existe no Worker (SUPABASE_SERVICE_ROLE_KEY), nunca no navegador.
 */

export const hasSupabase = (env) => Boolean(env?.SUPABASE_URL && env?.SUPABASE_SERVICE_ROLE_KEY);

export class SupabaseError extends Error {
  constructor(status, body) {
    super(`supabase responded ${status}: ${body}`);
    this.status = status;
  }
}

// Chaves novas (sb_secret_/sb_publishable_) vao so no `apikey`; as antigas
// (JWT, comecam com "eyJ") tambem precisam do Authorization.
export const keyHeaders = (key) => ({
  apikey: key,
  ...(key.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
});

export async function sb(env, path, { method = 'GET', body, prefer } = {}) {
  const response = await fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: {
      ...keyHeaders(env.SUPABASE_SERVICE_ROLE_KEY),
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  if (!response.ok) throw new SupabaseError(response.status, text);
  return text ? JSON.parse(text) : null;
}

export async function findTherapist(env, slug) {
  const rows = await sb(
    env,
    `therapists?slug=eq.${encodeURIComponent(slug)}&select=id,name,active,calendar_id,session_minutes,working_hours,deposit_amount`
  );
  return rows?.[0] || null;
}

/** Reservas do site que venceram sem sinal liberam o horario. */
export const expireHolds = (env) =>
  sb(env, `bookings?status=eq.pending_deposit&hold_expires_at=lt.${new Date().toISOString()}`, {
    method: 'PATCH',
    body: { status: 'expired' },
  });

export async function activeBookings(env, therapistId, timeMin, timeMax) {
  const rows = await sb(
    env,
    `bookings?therapist_id=eq.${therapistId}&status=in.(pending_deposit,confirmed)` +
      `&starts_at=lt.${timeMax.toISOString()}&ends_at=gt.${timeMin.toISOString()}&select=starts_at,ends_at`
  );
  return (rows || []).map((row) => ({ start: row.starts_at, end: row.ends_at }));
}

export async function upsertClient(env, { name, email, phone, locale }) {
  const rows = await sb(env, 'clients?on_conflict=email', {
    method: 'POST',
    prefer: 'resolution=merge-duplicates,return=representation',
    body: { name, email: email.toLowerCase(), phone: phone || null, locale: locale || 'pt' },
  });
  return rows[0];
}

export async function insertBooking(env, booking) {
  const rows = await sb(env, 'bookings', {
    method: 'POST',
    prefer: 'return=representation',
    body: booking,
  });
  return rows[0];
}
