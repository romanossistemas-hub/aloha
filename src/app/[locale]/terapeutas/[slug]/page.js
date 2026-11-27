import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import TherapistProfile from '@/components/TherapistProfile';
import TherapistOfferings from '@/components/TherapistOfferings';
import Testimonials from '@/components/Testimonials';
import Booking from '@/components/Booking';
import { PersonJsonLd } from '@/components/JsonLd';
import { locales } from '@/i18n/config';
import { loadPage, pageMetadata } from '@/lib/page';
import { pageHref, routes } from '@/lib/routes';
import { forBooking, getTherapists } from '@/lib/therapists';

export async function generateStaticParams() {
  const therapists = await getTherapists();
  return locales.flatMap((locale) => therapists.map((therapist) => ({ locale, slug: therapist.id })));
}

const findTherapist = async (slug) => (await getTherapists()).find((therapist) => therapist.id === slug);

export async function generateMetadata({ params }) {
  const { locale, dict } = await loadPage(params);
  const therapist = await findTherapist(params.slug);
  if (!therapist) return {};

  return pageMetadata({
    locale,
    dict,
    path: `${routes.therapists}/${therapist.id}`,
    title: `${therapist.name} — ${therapist.role[locale]}`,
    description: `${therapist.bioIntro?.[locale] || therapist.bio[locale][0] || ''} ${therapist.techniques[locale].join(', ')}.`.trim(),
  });
}

export default async function TherapistPage({ params }) {
  const { locale, dict } = await loadPage(params);
  const therapist = await findTherapist(params.slug);
  if (!therapist) notFound();

  const therapists = forBooking(await getTherapists());

  return (
    <SiteShell locale={locale} dict={dict}>
      <PersonJsonLd locale={locale} therapist={therapist} />
      <PageHero eyebrow={therapist.role[locale]} title={therapist.name}>
        <Link
          href={pageHref(locale, routes.therapists)}
          className="mt-8 inline-flex items-center gap-2 text-sm text-areia-200/70 transition-colors hover:text-areia-100"
        >
          <span aria-hidden="true">←</span> {dict.therapists.backToTeam}
        </Link>
      </PageHero>
      <TherapistProfile locale={locale} dict={dict} therapist={therapist} />
      <Testimonials locale={locale} dict={dict} therapistId={therapist.id} />
      <TherapistOfferings locale={locale} dict={dict} therapist={therapist} />
      <Booking locale={locale} dict={dict} therapists={therapists} initialTherapist={therapist.id} />
    </SiteShell>
  );
}
