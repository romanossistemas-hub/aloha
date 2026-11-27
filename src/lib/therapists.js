import { therapists as localTherapists } from '@/content/therapists';
import { keyHeaders } from '../../shared/supabase.js';

/**
 * Terapeutas para as paginas do site, lidos no build.
 *
 * Com NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY, vem do
 * cadastro do painel (so os ativos, so as colunas publicas). Sem essas
 * variaveis, ou se o banco falhar, vem de src/content/therapists.js.
 * Alteracoes no painel aparecem no site no proximo deploy.
 */

const columns = [
  'slug',
  'name',
  'aliases',
  'role_pt',
  'role_en',
  'bio_pt',
  'bio_en',
  'techniques_pt',
  'techniques_en',
  'photo_url',
  'work_photo_url',
  'instagram_url',
  'instagram_handle',
  'deposit_url',
].join(',');

const localById = Object.fromEntries(localTherapists.map((therapist) => [therapist.id, therapist]));

// Bio, servicos, valores e planos ricos ficam no arquivo local ate o painel
// passar a editar esses campos. O banco ainda manda foto, Instagram e sinal.
const mergeLocal = (therapist) => {
  const local = localById[therapist.id];
  if (!local) return therapist;
  return {
    ...therapist,
    bio: local.bio,
    bioIntro: local.bioIntro,
    bioWorkTitle: local.bioWorkTitle,
    role: local.role,
    techniques: local.techniques,
    instagram: local.instagram || therapist.instagram,
    instagramHandle: local.instagramHandle || therapist.instagramHandle,
    photo: therapist.photo || local.photo,
    workPhoto: therapist.workPhoto || local.workPhoto,
    services: local.services,
    sessionRates: local.sessionRates,
    monthlyPlans: local.monthlyPlans,
    teamSessionRates: local.teamSessionRates,
    teamMonthlyPlans: local.teamMonthlyPlans,
  };
};

const fromRow = (row) =>
  mergeLocal({
    id: row.slug,
    name: row.name,
    aliases: row.aliases?.length ? row.aliases : [row.name.split(' ')[0]],
    photo: row.photo_url || null,
    workPhoto: row.work_photo_url || null,
    instagram: row.instagram_url || '',
    instagramHandle: row.instagram_handle || '',
    depositUrl: row.deposit_url || '',
    role: { pt: row.role_pt, en: row.role_en || row.role_pt },
    bio: { pt: row.bio_pt || [], en: row.bio_en?.length ? row.bio_en : row.bio_pt || [] },
    techniques: {
      pt: row.techniques_pt || [],
      en: row.techniques_en?.length ? row.techniques_en : row.techniques_pt || [],
    },
  });

let cached;

async function load() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return localTherapists;

  try {
    const response = await fetch(
      `${url}/rest/v1/therapists?select=${columns}&active=eq.true&order=sort_order.asc,name.asc`,
      { headers: keyHeaders(key) }
    );
    if (!response.ok) throw new Error(`supabase responded ${response.status}`);

    const rows = await response.json();
    if (!rows.length) throw new Error('nenhum terapeuta ativo no banco');
    return rows.map(fromRow);
  } catch (error) {
    console.warn('[terapeutas] usando a lista local:', error.message);
    return localTherapists;
  }
}

export function getTherapists() {
  cached ??= load();
  return cached;
}

/** So o que a tela de agendamento (cliente) precisa. */
export const forBooking = (list) =>
  list.map(({ id, name, depositUrl }) => ({ id, name, depositUrl }));
