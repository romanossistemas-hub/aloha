import { defaultLocale, isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import LegalPage from '@/components/LegalPage';

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const dict = await getDictionary(locale);
  return {
    title: `${dict.legal.terms.title} — ${dict.meta.title}`,
    description: dict.legal.terms.intro,
    alternates: { canonical: `/${locale}/termos-de-uso` },
  };
}

export default async function TermsPage({ params }) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const dict = await getDictionary(locale);
  return <LegalPage locale={locale} dict={dict} doc={dict.legal.terms} />;
}
