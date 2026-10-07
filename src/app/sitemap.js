import { locales } from '@/i18n/config';
import { siteConfig } from '@/content/site.config';
import { getTherapists } from '@/lib/therapists';
import { routes } from '@/lib/routes';

const pagesFor = (therapists) => [
  { path: routes.home, priority: 1, changeFrequency: 'weekly' },
  { path: routes.therapists, priority: 0.9, changeFrequency: 'monthly' },
  ...therapists.map((therapist) => ({
    path: `${routes.therapists}/${therapist.id}`,
    priority: 0.9,
    changeFrequency: 'monthly',
  })),
  { path: routes.booking, priority: 0.9, changeFrequency: 'weekly' },
  { path: routes.events, priority: 0.7, changeFrequency: 'weekly' },
  { path: routes.about, priority: 0.6, changeFrequency: 'monthly' },
  { path: routes.contact, priority: 0.6, changeFrequency: 'yearly' },
  { path: '/politica-de-privacidade', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/termos-de-uso', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/cancelamento-e-reembolso', priority: 0.3, changeFrequency: 'yearly' },
];

export default async function sitemap() {
  const lastModified = new Date();
  const pages = pagesFor(await getTherapists());

  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${siteConfig.url}/${locale}${page.path}/`,
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    }))
  );
}
