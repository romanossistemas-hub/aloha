/**
 * Configuracao central do site.
 *
 * As flags de `phases` ligam secoes sem mexer em rotas ou componentes.
 */

export const siteConfig = {
  brandName: 'Aloha Sabai',
  brandNameParts: ['Aloha', 'Sabai'],
  tagline: {
    pt: 'Estúdio de massagem em Ipanema',
    en: 'Massage studio in Ipanema',
  },
  location: {
    pt: 'Ipanema, Rio de Janeiro — metrô Praça General Osório',
    en: 'Ipanema, Rio de Janeiro — General Osório metro',
  },
  url: 'https://alohamalie.com.br',

  contact: {
    email: 'contato@alohamalie.com.br',
    whatsappNumber: '5511999376677',
    whatsappMessage: {
      pt: 'Vim do website, quero conhecer mais.',
      en: 'I came from the website and want to learn more.',
    },
    instagram: 'https://instagram.com/alohasabaispa',
    instagramHandle: '@alohasabaispa',
  },

  booking: {
    depositUrl: '',
  },

  reviews: {
    rotateMs: 5000,
  },

  phases: {
    contactForm: true,
    whatsapp: true,
    newsletter: true,
    onlineBooking: true,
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
