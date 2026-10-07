import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import About from '@/components/About';
import Faq from '@/components/Faq';
import { FaqJsonLd } from '@/components/JsonLd';
import { loadPage, localeParams, pageMetadata } from '@/lib/page';
import { routes } from '@/lib/routes';

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }) {
  const { locale, dict } = await loadPage(params);
  return pageMetadata({
    locale,
    dict,
    path: routes.about,
    title: dict.pages.about.title,
    description: dict.pages.about.description,
  });
}

export default async function AboutPage({ params }) {
  const { locale, dict } = await loadPage(params);

  return (
    <SiteShell locale={locale} dict={dict}>
      <FaqJsonLd dict={dict} />
      <PageHero eyebrow={dict.about.eyebrow} title={dict.about.title} />
      <About dict={dict} showHeading={false} />
      <Faq dict={dict} />
    </SiteShell>
  );
}
