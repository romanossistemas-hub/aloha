export const routes = {
  home: '',
  therapists: '/terapeutas',
  booking: '/agendar',
  events: '/cursos-e-eventos',
  about: '/sobre',
  contact: '/contato',
};

// Barra final igual ao `trailingSlash: true`, para o export estatico nao redirecionar.
export const pageHref = (locale, path = '') => `/${locale}${path}/`;

export const therapistHref = (locale, id) => pageHref(locale, `${routes.therapists}/${id}`);

export const bookingHref = (locale, therapistId) =>
  `${pageHref(locale, routes.booking)}${therapistId ? `?terapeuta=${therapistId}` : ''}`;
