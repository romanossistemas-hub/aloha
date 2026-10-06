import { locales, defaultLocale, isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { siteConfig } from '@/content/site.config';
import DocumentLang from '@/components/DocumentLang';

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const dict = await getDictionary(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'pt-BR': '/pt',
        en: '/en',
        'x-default': `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'pt' ? 'pt_BR' : 'en_US',
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.brandName,
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: { index: true, follow: true },
    icons: { icon: '/favicon.svg' },
    other: { 'format-detection': 'telephone=no' },
  };
}

export default function LocaleLayout({ children, params }) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;

  return (
    <>
      <DocumentLang locale={locale} />
      {children}
    </>
  );
}
