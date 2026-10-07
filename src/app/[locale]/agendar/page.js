import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import Booking from '@/components/Booking';
import { loadPage, localeParams, pageMetadata } from '@/lib/page';
import { routes } from '@/lib/routes';
import { forBooking, getTherapists } from '@/lib/therapists';

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }) {
  const { locale, dict } = await loadPage(params);
  return pageMetadata({
    locale,
    dict,
    path: routes.booking,
    title: dict.pages.booking.title,
    description: dict.pages.booking.description,
  });
}

export default async function BookingPage({ params }) {
  const { locale, dict } = await loadPage(params);
  const t = dict.booking;
  const therapists = forBooking(await getTherapists());

  return (
    <SiteShell locale={locale} dict={dict}>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <Booking locale={locale} dict={dict} therapists={therapists} showHeading={false} />
    </SiteShell>
  );
}
