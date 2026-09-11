import { locales } from '@/i18n/config';
import { siteConfig } from '@/content/site.config';

const paths = ['', '/politica-de-privacidade', '/termos-de-uso', '/cancelamento-e-reembolso'];

export default function sitemap() {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified,
      changeFrequency: path === '' ? 'weekly' : 'yearly',
      priority: path === '' ? 1 : 0.4,
    }))
  );
}
