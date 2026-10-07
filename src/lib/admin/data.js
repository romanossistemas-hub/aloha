export const BOOKING_SELECT =
  '*, client:clients(id, name, email, phone, plan), therapist:therapists(id, name, slug, deposit_url, deposit_amount, session_minutes)';

const messages = {
  '23P01': 'Esse horário se sobrepõe a outro agendamento ativo deste terapeuta.',
  '23505': 'Já existe um cadastro com esse valor (e-mail ou endereço da página).',
  '23503': 'Não dá para excluir: há agendamentos ligados a este cadastro. Cancele ou desative em vez de excluir.',
  '23514': 'Algum campo está fora do formato esperado.',
  '42501': 'Seu usuário não tem permissão para esta ação.',
  PGRST301: 'Sua sessão expirou. Entre novamente.',
};

export function friendlyError(error) {
  if (!error) return '';
  return messages[error.code] || error.message || 'Algo deu errado. Tente de novo.';
}

export const slugify = (value) =>
  (value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
