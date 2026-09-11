/**
 * Substitui o middleware do Next: a raiz nao tem pagina propria, ela escolhe
 * o idioma pelo cabecalho do navegador e redireciona para /pt ou /en.
 */

const locales = ['pt', 'en'];
const defaultLocale = 'pt';

export const onRequestGet = ({ request }) => {
  const header = request.headers.get('accept-language') || '';

  const wanted = header
    .split(',')
    .map((part) => part.split(';')[0].trim().toLowerCase())
    .map((tag) => tag.split('-')[0])
    .find((tag) => locales.includes(tag));

  const url = new URL(request.url);
  url.pathname = `/${wanted || defaultLocale}`;

  return Response.redirect(url.toString(), 302);
};
