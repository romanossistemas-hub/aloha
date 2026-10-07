/**
 * Terapeutas da casa. A ordem aqui e a ordem no site e no agendamento.
 *
 * - `id`: usado no endereco (/terapeutas/renato) e na variavel da agenda
 *   (CALENDAR_ID_RENATO, CALENDAR_ID_MYRIAN).
 * - `aliases`: grafias do nome nos depoimentos do Google, para mostrar na
 *   pagina de cada terapeuta os depoimentos que falam dele.
 * - `photo`: caminho em /public/images/terapeutas/. Sem foto, aparece um
 *   monograma no lugar, para nunca usar imagem de banco.
 * - `workPhoto`: opcional, foto em atendimento sobreposta ao retrato.
 * - `instagram`: sem URL, o link nao aparece.
 * - `depositUrl`: link de pagamento do sinal (Mercado Pago, InfinitePay,
 *   Stripe...). Sem URL, usa siteConfig.booking.depositUrl.
 *
 * Bios e tecnicas abaixo sao provisorias ate os terapeutas enviarem o texto final.
 */

export const therapists = [
  {
    id: 'renato',
    name: 'Renato Pires',
    aliases: ['Renato'],
    photo: '/images/terapeutas/renato.jpg',
    workPhoto: '/images/terapeutas/renato-atendimento.jpg',
    instagram: '',
    instagramHandle: '',
    depositUrl: '',
    role: {
      pt: 'Massoterapeuta e fundador',
      en: 'Massage therapist and founder',
    },
    bio: {
      pt: [
        'Conduz o trabalho de massagem desde o Aloha Sabai Spa e a Mana House, as duas casas que deram origem a este endereço.',
        'O atendimento começa pela leitura do corpo e só depois vem o toque. A técnica é escolhida conforme o que o corpo pede no dia.',
      ],
      en: [
        'He has led the massage work since Aloha Sabai Spa and Mana House, the two houses that led to this address.',
        'Each session starts with a reading of the body and only then comes the touch. The technique is chosen according to what the body asks for that day.',
      ],
    },
    techniques: {
      pt: ['Thai', 'Deep Tissue', 'Lomi Lomi', 'Pedras quentes', 'Ventosas'],
      en: ['Thai', 'Deep tissue', 'Lomi Lomi', 'Hot stones', 'Cupping'],
    },
  },
  {
    id: 'myrian',
    name: 'Myrian Lemos',
    aliases: ['Myrian', 'Miriam', 'Myriam', 'Mirian'],
    photo: '/images/terapeutas/myrian.jpg',
    workPhoto: '/images/terapeutas/myrian-atendimento.jpg',
    instagram: '',
    instagramHandle: '',
    depositUrl: '',
    role: {
      pt: 'Massoterapeuta desde 2003',
      en: 'Massage therapist since 2003',
    },
    bio: {
      pt: [
        'Myrian trabalha com uma abordagem acolhedora e cuidadosa, unindo técnicas relaxantes e terapêuticas com pressão de leve a moderada.',
        'Ao longo de mais de 20 anos de experiência, especializou-se em Shiatsu, Deep Tissue e Thai Massage, aprofundando seu trabalho com profissionais como Sebastian Valla e Renato Pires.',
        'Também atuou em clínica de reprodução humana, levando a massagem como forma de relaxamento e acolhimento em momentos de maior sensibilidade.',
        'Para Myrian, o toque é uma forma de cuidado. Seu trabalho busca proporcionar mais leveza, relaxamento e bem-estar ao corpo.',
        'Fora da sala de massagem, gosta de pedalar e estar próxima à natureza e às montanhas do Alto da Boa Vista.',
      ],
      en: [
        'Myrian works with a warm, attentive approach, combining relaxing and therapeutic techniques with light to moderate pressure.',
        'Over more than 20 years of experience, she has specialised in Shiatsu, Deep Tissue and Thai Massage, deepening her work with practitioners such as Sebastian Valla and Renato Pires.',
        'She has also worked at a fertility clinic, bringing massage as a source of relaxation and comfort at especially sensitive moments.',
        'For Myrian, touch is a form of care. Her work aims to bring more lightness, relaxation and wellbeing to the body.',
        'Outside the massage room, she enjoys cycling and being close to nature and the mountains of Alto da Boa Vista.',
      ],
    },
    techniques: {
      pt: ['Shiatsu', 'Deep Tissue', 'Thai Massage'],
      en: ['Shiatsu', 'Deep tissue', 'Thai massage'],
    },
  },
];

export const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
