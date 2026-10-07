import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import Contact from '@/components/Contact';
import { loadPage, localeParams, pageMetadata } from '@/lib/page';
import { routes } from '@/lib/routes';

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }) {
  const { locale, dict } = await loadPage(params);
  return pageMetadata({
    locale,
    dict,
    path: routes.contact,
    title: dict.pages.contact.title,
    description: dict.pages.contact.description,
  });
}

export default async function ContactPage({ params }) {
  const { locale, dict } = await loadPage(params);
  const t = dict.contact;

  return (
    <SiteShell locale={locale} dict={dict}>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.body} />
      <Contact locale={locale} dict={dict} showHeading={false} />
    </SiteShell>
  );
}
