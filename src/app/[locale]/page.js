import SiteShell from '@/components/SiteShell';
import Hero from '@/components/Hero';
import Manifesto from '@/components/Manifesto';
import TherapistsPreview from '@/components/TherapistsPreview';
import Testimonials from '@/components/Testimonials';
import BookingCta from '@/components/BookingCta';
import NewsletterForm from '@/components/NewsletterForm';
import JsonLd from '@/components/JsonLd';
import { loadPage } from '@/lib/page';

export default async function HomePage({ params }) {
  const { locale, dict } = await loadPage(params);

  return (
    <SiteShell locale={locale} dict={dict}>
      <JsonLd locale={locale} dict={dict} />
      <Hero locale={locale} dict={dict} />
      <Manifesto dict={dict} />
      <TherapistsPreview locale={locale} dict={dict} />
      <Testimonials locale={locale} dict={dict} />
      <BookingCta locale={locale} dict={dict} />
      <NewsletterForm locale={locale} dict={dict} />
    </SiteShell>
  );
}
