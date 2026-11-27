/**
 * Terapeutas da casa. A ordem aqui e a ordem no site e no agendamento.
 *
 * Conteudo do Renato extraido dos flyers oficiais (PT/EN), incluindo
 * sessões com ele, planos dele, sessões avulsas da equipe e planos da equipe.
 */

export const therapists = [
  {
    id: 'renato',
    name: 'Renato Pires',
    aliases: ['Renato'],
    photo: '/images/terapeutas/renato.jpg',
    workPhoto: '/images/terapeutas/renato-atendimento.jpg',
    instagram: 'https://instagram.com/renatomassagem',
    instagramHandle: '@renatomassagem',
    depositUrl: '',
    role: {
      pt: 'Massoterapeuta e fundador',
      en: 'Massage therapist and founder',
    },
    // Flyer "Sobre mim": primeiro bloco + "Meu trabalho".
    bioIntro: {
      pt: 'Sou carioca, tenho 37 anos e sou massoterapeuta em Ipanema.',
      en: 'I am from Rio, I am 37 years old and I am a massage therapist in Ipanema.',
    },
    bioWorkTitle: {
      pt: 'Meu trabalho',
      en: 'My work',
    },
    bio: {
      pt: [
        'Criei meu próprio método de massagem unindo Lomi Lomi, Deep Tissue e Thai Massage. Depois, passei a ensinar esse método em cursos.',
        'Fiz diversas formações internacionais em massagem na Tailândia. Também participei de competições internacionais de massagem e subi ao pódio duas vezes.',
        'Mesmo depois de mais de 10 mil horas de prática, todas as minhas sessões começam da mesma forma: escutando você.',
      ],
      en: [
        'I created my own massage method combining Lomi Lomi, Deep Tissue and Thai Massage. Later, I began teaching this method in courses.',
        'I completed several international massage training programs in Thailand. I also participated in international massage competitions and reached the podium twice.',
        'Even after more than 10,000 hours of practice, all my sessions start the same way: listening to you.',
      ],
    },
    techniques: {
      pt: [
        'Lomi Malie Reset',
        'Aloha Sabai Experience',
        'Therapeutic Power Flow',
        'Deep Tissue Massage',
        'Thai Massage Traditional',
      ],
      en: [
        'Lomi Malie Reset',
        'Aloha Sabai Experience',
        'Therapeutic Power Flow',
        'Deep Tissue Massage',
        'Traditional Thai Massage',
      ],
    },
    services: [
      {
        id: 'lomi-malie-reset',
        name: { pt: 'Lomi Malie Reset', en: 'Lomi Malie Reset' },
        subtitle: {
          pt: 'Minha massagem relaxante de inspiração havaiana',
          en: 'My Hawaiian-inspired relaxation massage',
        },
        hook: {
          pt: 'Pra quem quer desacelerar',
          en: 'For days when you want to slow down',
        },
        pressure: {
          pt: 'Pressão de leve a moderada',
          en: 'Light to moderate pressure',
        },
        body: {
          pt: [
            'Sabe quando o dia já acabou, mas você ainda tá no ritmo dele? A Lomi Malie Reset é perfeita pra esses dias. Um convite pra soltar o peso do dia e aproveitar o prazer de desligar a mente enquanto recebe uma excelente massagem.',
            'O toque acompanha o que é confortável pra você. Se hoje você quer uma massagem bem suave, essa leveza pode durar a sessão inteira.',
          ],
          en: [
            'You know those days when work is over but your mind is still racing? Lomi Malie Reset is made for days like that. Let the weight of the day slip away and enjoy the simple pleasure of switching off during a wonderful massage.',
            'I follow your lead on what feels comfortable. If you’d like a gentle touch today, we can keep it that way for the whole session.',
          ],
        },
      },
      {
        id: 'aloha-sabai-experience',
        name: { pt: 'Aloha Sabai Experience', en: 'Aloha Sabai Experience' },
        subtitle: {
          pt: 'Meu mix de massagem',
          en: 'My signature massage blend',
        },
        hook: {
          pt: 'O ritmo da sessão muda com você.',
          en: 'A rhythm that adapts to you',
        },
        pressure: {
          pt: 'Pressão de moderada a forte',
          en: 'Moderate to firm pressure',
        },
        body: {
          pt: [
            'Combino os movimentos longos do Lomi Lomi, o toque firme e lento do Deep Tissue e os alongamentos da Thai Massage. Posso trabalhar com mais precisão onde a tensão se concentra e depois retomar os movimentos amplos pelo corpo.',
            'Ajusto a pressão em cada região, de acordo com o que você gosta e com a resposta do seu corpo. Contraiu, eu alivio na hora.',
          ],
          en: [
            'I combine the long strokes of Lomi Lomi, the slow, firm touch of deep tissue and the stretches of Thai massage. I can spend time working precisely where you feel tension, then return to broad, flowing strokes.',
            'I adjust the pressure in each area to suit your preferences and how your body responds. If your muscles tense up, I ease off straight away.',
          ],
        },
      },
      {
        id: 'therapeutic-power-flow',
        name: { pt: 'Therapeutic Power Flow', en: 'Therapeutic Power Flow' },
        subtitle: {
          pt: 'Força • Fluidez • Vitalidade',
          en: 'Strength • Flow • Vitality',
        },
        hook: {
          pt: 'Meu mix terapêutico e desportivo',
          en: 'My blend of therapeutic and sports massage',
        },
        pressure: {
          pt: 'Pressão de média a superforte',
          en: 'Medium to very firm pressure',
        },
        body: {
          pt: [
            'Combino Lomi Lomi, Deep Tissue e Thai Massage para trabalhar tensões, nós e contraturas. No esporte, adapto a sessão à sua fase de treino, da preparação pré-competição à recuperação depois da prova.',
            'A minha massagem não é tortura. A musculatura precisa continuar relaxada. Contraiu, eu alivio na hora.',
            'Se eu avaliar que mais pressão é adequada pra você naquele dia, eu aumento se você quiser e fizer sentido pra você.',
          ],
          en: [
            'I combine Lomi Lomi, deep tissue and Thai massage to work on tension, knots and persistent muscle tightness. For athletes, I tailor the session to your training, from pre-event preparation to recovery after competition.',
            'My massage should never feel like torture. Your muscles should stay relaxed. If they tense up, I ease off straight away.',
            'If I feel more pressure is right for you that day, I’ll only increase it if you want it and it feels right to you.',
          ],
        },
      },
    ],
    // Flyer: Sessões com Renato Pires / Sessions with Renato Pires
    sessionRates: {
      eyebrow: {
        pt: 'Sessões com Renato Pires',
        en: 'Sessions with Renato Pires',
      },
      title: {
        pt: 'Valores',
        en: 'Rates',
      },
      window: {
        pt: 'Das 10h às 19h. Às 14h, você tem R$ 50 de desconto na sessão.',
        en: '10 am to 7 pm. Save R$50 when your session starts at 2 pm.',
      },
      columns: {
        duration: { pt: 'Duração', en: 'Length' },
        standard: { pt: 'Valor padrão', en: 'Standard rate' },
        at14: { pt: 'Às 14h', en: 'At 2 pm' },
      },
      rows: [
        { duration: { pt: '1h', en: '60 min' }, standard: 450, at14: 400 },
        { duration: { pt: '1h30', en: '90 min' }, standard: 600, at14: 550 },
        { duration: { pt: '2h', en: '120 min' }, standard: 800, at14: 750 },
      ],
      afterHours: {
        pt: 'Antes das 10h ou depois das 19h: R$ 500 por hora',
        en: 'Before 10 am or after 7 pm: R$ 500 per hour',
      },
      note: {
        pt: 'Vale o horário de início da sessão.',
        en: 'Your rate is based on your session’s start time.',
      },
    },
    // Flyer: Planos mensais · Sessões com Renato Pires
    monthlyPlans: {
      eyebrow: {
        pt: 'Planos mensais',
        en: 'Monthly Plans',
      },
      title: {
        pt: 'Sessões com Renato Pires',
        en: 'Sessions with Renato Pires',
      },
      joiningFee: 300,
      plans: [
        { id: 'essencial', name: { pt: 'Essencial', en: 'Essential' }, hours: 4, fee: 1400, hourly: 350 },
        { id: 'equilibrio', name: { pt: 'Equilíbrio', en: 'Balance' }, hours: 6, fee: 2000, hourly: 333.33 },
        { id: 'refugio', name: { pt: 'Refúgio', en: 'Retreat' }, hours: 8, fee: 2400, hourly: 300 },
      ],
      howItWorks: {
        pt: [
          'As horas são cumulativas enquanto o plano estiver ativo. Você pode compartilhar suas horas ou presentear alguém com elas.',
          'A mensalidade vence até o dia 5 de cada mês.',
          'As sessões duram no mínimo 1 hora. Os horários dependem da disponibilidade da agenda. Para remarcar, avise com pelo menos 24 horas de antecedência.',
        ],
        en: [
          'Unused hours roll over as long as your plan stays active. You can share your hours or give them as a gift.',
          'Payment is due by the 5th of each month.',
          'Sessions last at least one hour and are subject to availability. Please give at least 24 hours’ notice to reschedule.',
        ],
      },
    },
    // Flyer: Sessões avulsas · Equipe Aloha Sabai
    teamSessionRates: {
      eyebrow: {
        pt: 'Sessões avulsas',
        en: 'Individual Sessions',
      },
      title: {
        pt: 'Equipe Aloha Sabai',
        en: 'Aloha Sabai Team',
      },
      columns: {
        massage: { pt: 'Massagem', en: 'Massage' },
        h60: { pt: '1h', en: '60 min' },
        h90: { pt: '1h30', en: '90 min' },
        h120: { pt: '2h', en: '120 min' },
      },
      rows: [
        {
          name: { pt: 'Lomi Malie Reset', en: 'Lomi Malie Reset' },
          serviceId: 'lomi-malie-reset',
          prices: [275, 375, 475],
        },
        {
          name: { pt: 'Aloha Sabai Experience', en: 'Aloha Sabai Experience' },
          serviceId: 'aloha-sabai-experience',
          prices: [300, 400, 500],
        },
        {
          name: { pt: 'Therapeutic Power Flow', en: 'Therapeutic Power Flow' },
          serviceId: 'therapeutic-power-flow',
          prices: [300, 400, 500],
        },
        {
          name: { pt: 'Deep Tissue Massage', en: 'Deep Tissue Massage' },
          prices: [300, 400, 500],
        },
        {
          name: { pt: 'Thai Massage Traditional', en: 'Traditional Thai Massage' },
          prices: [300, 400, 500],
        },
      ],
    },
    // Flyer: Planos mensais · Equipe Aloha Sabai
    teamMonthlyPlans: {
      eyebrow: {
        pt: 'Planos mensais',
        en: 'Monthly Plans',
      },
      title: {
        pt: 'Equipe Aloha Sabai',
        en: 'Aloha Sabai Team',
      },
      joiningFee: 300,
      plans: [
        { id: 'team-essencial', name: { pt: 'Essencial', en: 'Essential' }, hours: 4, fee: 950, hourly: 237.5 },
        { id: 'team-equilibrio', name: { pt: 'Equilíbrio', en: 'Balance' }, hours: 6, fee: 1300, hourly: 216.67 },
        { id: 'team-refugio', name: { pt: 'Refúgio', en: 'Retreat' }, hours: 8, fee: 1800, hourly: 225 },
      ],
      howItWorks: {
        pt: [
          'As horas são cumulativas enquanto o plano estiver ativo. Você pode compartilhar suas horas ou presentear alguém com elas.',
          'A mensalidade vence até o dia 5 de cada mês.',
          'As sessões duram no mínimo 1 hora e os horários dependem da disponibilidade da equipe. Para remarcar, avise com pelo menos 24 horas de antecedência.',
        ],
        en: [
          'Unused hours roll over as long as your plan stays active. You can share your hours or give them as a gift.',
          'Payment is due by the 5th of each month.',
          'Sessions last at least one hour and are subject to availability. Please give at least 24 hours’ notice to reschedule.',
        ],
      },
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
