export const locales = ['pt', 'en'];
export const defaultLocale = 'pt';

export const localeNames = {
  pt: 'Português',
  en: 'English',
};

export const localeShortNames = {
  pt: 'PT',
  en: 'EN',
};

export const isLocale = (value) => locales.includes(value);
