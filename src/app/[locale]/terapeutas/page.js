import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import Therapists from '@/components/Therapists';
import Testimonials from '@/components/Testimonials';
import BookingCta from '@/components/BookingCta';
import { loadPage, localeParams, pageMetadata } from '@/lib/page';
import { routes } from '@/lib/routes';

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }) {
  const { locale, dict } = await loadPage(params);
  return pageMetadata({
    locale,
    dict,
    path: routes.therapists,
    title: dict.pages.therapists.title,
    description: dict.pages.therapists.description,
  });
}

export default async function TherapistsPage({ params }) {
  const { locale, dict } = await loadPage(params);
  const t = dict.therapists;

  return (
    <SiteShell locale={locale} dict={dict}>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <Therapists locale={locale} dict={dict} showHeading={false} />
      <Testimonials locale={locale} dict={dict} />
      <BookingCta locale={locale} dict={dict} />
    </SiteShell>
  );
}
