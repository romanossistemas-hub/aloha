import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import Events from '@/components/Events';
import NewsletterForm from '@/components/NewsletterForm';
import { loadPage, localeParams, pageMetadata } from '@/lib/page';
import { routes } from '@/lib/routes';

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }) {
  const { locale, dict } = await loadPage(params);
  return pageMetadata({
    locale,
    dict,
    path: routes.events,
    title: dict.pages.events.title,
    description: dict.pages.events.description,
  });
}

export default async function EventsPage({ params }) {
  const { locale, dict } = await loadPage(params);
  const t = dict.events;

  return (
    <SiteShell locale={locale} dict={dict}>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <Events dict={dict} showHeading={false} />
      <NewsletterForm locale={locale} dict={dict} />
    </SiteShell>
  );
}
