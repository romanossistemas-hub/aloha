import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import { siteConfig } from '@/content/site.config';

export default function SiteShell({ locale, dict, children }) {
  return (
    <>
      <Header locale={locale} dict={dict} />
      <main id="conteudo">{children}</main>
      <Footer locale={locale} dict={dict} />
      {siteConfig.phases.whatsapp ? (
        <WhatsAppFloat locale={locale} label={dict.contact.whatsappCta} />
      ) : null}
    </>
  );
}
