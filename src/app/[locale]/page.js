import { defaultLocale, isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Manifesto from '@/components/Manifesto';
import Paths from '@/components/Paths';
import House from '@/components/House';
import Experiences from '@/components/Experiences';
import Convenience from '@/components/Convenience';
import Plans from '@/components/Plans';
import Retreats from '@/components/Retreats';
import Events from '@/components/Events';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import NewsletterForm from '@/components/NewsletterForm';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/content/site.config';

export default async function HomePage({ params }) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <>
      <JsonLd locale={locale} dict={dict} />
      <Header locale={locale} dict={dict} />

      <main id="conteudo">
        <Hero locale={locale} dict={dict} />
        <Manifesto dict={dict} />
        <Paths dict={dict} />
        <House dict={dict} />
        <Experiences dict={dict} />
        <Convenience dict={dict} />
        <Plans dict={dict} />
        <Retreats dict={dict} />
        <Events dict={dict} />
        <About dict={dict} />
        <Testimonials dict={dict} />
        <Faq dict={dict} />
        <NewsletterForm locale={locale} dict={dict} />
        <Contact locale={locale} dict={dict} />
      </main>

      <Footer locale={locale} dict={dict} />

      {siteConfig.phases.whatsapp ? (
        <WhatsAppFloat locale={locale} label={dict.contact.whatsappCta} />
      ) : null}
    </>
  );
}
