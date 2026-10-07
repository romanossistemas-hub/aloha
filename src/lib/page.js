import { defaultLocale, isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { siteConfig } from '@/content/site.config';

export const localeParams = () => locales.map((locale) => ({ locale }));

export async function loadPage(params) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  return { locale, dict: await getDictionary(locale) };
}

/**
 * Metadados de uma pagina interna: titulo proprio, canonical e alternates
 * apontando para a mesma pagina no outro idioma.
 */
export function pageMetadata({ locale, dict, path = '', title, description }) {
  const fullTitle = title ? `${title} — ${siteConfig.brandName}` : dict.meta.title;
  const text = description || dict.meta.description;
  const href = (lang) => `/${lang}${path}/`;

  return {
    title: fullTitle,
    description: text,
    alternates: {
      canonical: href(locale),
      languages: {
        'pt-BR': href('pt'),
        en: href('en'),
        'x-default': href(defaultLocale),
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'pt' ? 'pt_BR' : 'en_US',
      url: `${siteConfig.url}${href(locale)}`,
      siteName: siteConfig.brandName,
      title: fullTitle,
      description: text,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: text,
    },
  };
}
