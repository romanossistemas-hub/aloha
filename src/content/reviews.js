/**
 * Depoimentos do Google Maps (ficha do Aloha Sabai Spa).
 *
 * Com GOOGLE_PLACES_API_KEY e GOOGLE_PLACE_ID definidos no build, o site busca
 * as avaliacoes direto da ficha do Google a cada deploy (a API devolve ate 5).
 * Sem essas variaveis, usa a lista abaixo, transcrita da ficha.
 *
 * Textos longos terminam em "…" onde o Google corta o comentario.
 * Sem `en`, a versao em ingles mostra o texto original.
 */

export const googleMapsUrl =
  'https://www.google.com/maps/place/Aloha+Sabai+Spa/data=!4m8!3m7!1s0x9bd500330d55fb:0xd1406cac06742ccf!9m1!1b1';

export const staticReviews = [
  {
    author: 'Bruce Donnelly',
    rating: 5,
    when: 'Google',
    text: {
      pt: 'O Renato é incrível, não apenas um massagista, mas um curador. Ele realmente entende o seu corpo e traz uma energia muito boa para a sessão. Estou visitando o Rio por apenas algumas semanas, mas com certeza voltarei. Recomendo muito!',
    },
  },
  {
    author: 'Mayra Pereira',
    rating: 5,
    when: 'Google',
    text: {
      pt: 'Fiz a massagem com a Miriam e foi uma das melhores que já fiz. Além de proporcionar um relaxamento profundo, ela trabalha com muito cuidado nos pontos de tensão e ainda compartilha dicas para evitar desconfortos no dia a dia. Sai encantada e super recomendo!',
    },
  },
  {
    author: 'Giscele Pinho',
    rating: 5,
    when: 'Google',
    text: {
      pt: 'Quero te agradecer de coração pela experiência incrível. O ambiente é extremamente aconchegante, acolhedor e passa muita paz. Dá pra sentir o quanto você é um excelente profissional, seguro do que faz, com uma sensibilidade impressionante…',
    },
  },
  {
    author: 'Daniel Favaretto',
    rating: 5,
    when: 'Google',
    text: {
      pt: 'Massagem maravilhosa e ambiente muito aconchegante! Fiz o atendimento com a Myrian e aconselho muito.',
    },
  },
  {
    author: 'Josi Flores',
    rating: 5,
    when: 'Google',
    text: {
      pt: 'Fiquei extremamente impressionada com o profissionalismo e a atenção ao cliente do Aloha Sabai Spa. Após uma experiência inicial que não me agradou completamente, o proprietário, Renato, demonstrou uma postura exemplar. Ele me ouviu com…',
    },
  },
  {
    author: 'Marcus Vinicius Mendonça de Oliveira',
    rating: 5,
    when: 'Google',
    text: {
      pt: 'Experiência maravilhosa no Aloha Sabai Spa! Ambiente extremamente agradável, acolhedor e relaxante, perfeito para desconectar da rotina. Os profissionais são excelentes, muito atenciosos e qualificados em especial a Miriam, que foi…',
    },
  },
  {
    author: 'Muriel Souza',
    rating: 5,
    when: 'Google',
    text: {
      pt: 'Melhor massagem da vida. Já cheguei com as expectativas altas, mas elas foram superadas. Por conta dos esportes, eu gosto e preciso bastante de massagem com pressão, mas tinha dificuldade de encontrar uma boa. Sem contar que tenho DTM e a Lidiane fez uma massagem específica para isso. Amei demais!',
    },
  },
];
