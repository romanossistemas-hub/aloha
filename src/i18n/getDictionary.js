import { defaultLocale } from './config';

/**
 * Dicionarios carregados sob demanda, um arquivo por idioma.
 * Um terceiro idioma entra aqui e em `locales`, sem tocar em rotas ou componentes.
 */
const dictionaries = {
  pt: () => import('./dictionaries/pt.json').then((m) => m.default),
  en: () => import('./dictionaries/en.json').then((m) => m.default),
};

export const getDictionary = async (locale) => {
  const load = dictionaries[locale] || dictionaries[defaultLocale];
  return load();
};
