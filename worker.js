import { handleContact, handleNewsletter, json } from './shared/leads.js';

const locales = ['pt', 'en'];
const defaultLocale = 'pt';

const redirectByLocale = (request) => {
  const header = request.headers.get('accept-language') || '';

  const wanted = header
    .split(',')
    .map((part) => part.split(';')[0].trim().toLowerCase())
    .map((tag) => tag.split('-')[0])
    .find((tag) => locales.includes(tag));

  const url = new URL(request.url);
  url.pathname = `/${wanted || defaultLocale}/`;

  return Response.redirect(url.toString(), 302);
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/' || pathname === '') {
      return redirectByLocale(request);
    }

    if (pathname === '/api/contato') {
      if (request.method !== 'POST') return json({ error: 'method-not-allowed' }, 405);
      return handleContact(request, env);
    }

    if (pathname === '/api/newsletter') {
      if (request.method !== 'POST') return json({ error: 'method-not-allowed' }, 405);
      return handleNewsletter(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
