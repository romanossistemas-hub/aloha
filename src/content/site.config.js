/**
 * Configuracao central do site.
 *
 * As flags de `phases` existem porque o site nasce faseado: a Etapa 1 vai ao ar
 * antes da casa abrir. Ligar uma flag publica a secao correspondente sem
 * mexer em rotas, menu ou componentes.
 */

export const siteConfig = {
  // Nome ainda em definicao no briefing. Trocar aqui reflete em todo o site.
  brandName: 'Aloha Malie',
  brandNameParts: ['Aloha', 'Malie'],
  tagline: {
    pt: 'Casa de retiro e recovery em São Conrado',
    en: 'Retreat and recovery house in São Conrado',
  },
  // Endereco exato so entra quando a casa abrir e o licenciamento avancar.
  location: {
    pt: 'São Conrado, ao pé da Pedra da Gávea — Rio de Janeiro',
    en: 'São Conrado, at the foot of Pedra da Gávea — Rio de Janeiro, Brazil',
  },
  url: 'https://alohamalie.com.br',

  contact: {
    // Substituir pelos dados definitivos (pendentes no briefing).
    email: 'contato@alohamalie.com.br',
    whatsappNumber: '5521000000000',
    whatsappMessage: {
      pt: 'Olá! Vim pelo site e gostaria de saber mais sobre a casa.',
      en: 'Hi! I found you through the website and would like to know more about the house.',
    },
    instagram: 'https://instagram.com/alohasabaispa',
    instagramHandle: '@alohasabaispa',
  },

  booking: {
    // Link padrao de pagamento do sinal, usado quando o terapeuta nao tem um proprio.
    depositUrl: '',
  },

  reviews: {
    rotateMs: 5000,
  },

  phases: {
    // Etapa 1 contratada: formulario de contato, WhatsApp, newsletter, SEO basico.
    contactForm: true,
    whatsapp: true,
    newsletter: true,
    onlineBooking: true,
    // Etapa 2: nascem prontas na estrutura, ativaveis sem retrabalho.
    lodgingBooking: false,
    recurringPayment: false,
    googleMaps: false,
    photoGallery: false,
    blog: false,
  },

  locales: ['pt', 'en'],
  defaultLocale: 'pt',
};

export const whatsappUrl = (locale = 'pt') => {
  const text = encodeURIComponent(
    siteConfig.contact.whatsappMessage[locale] || siteConfig.contact.whatsappMessage.pt
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
};
