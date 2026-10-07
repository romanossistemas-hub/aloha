import { siteConfig } from '@/content/site.config';
import { getTherapists } from '@/lib/therapists';

const Script = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

/**
 * Dados estruturados para busca local. O endereco de rua fica de fora
 * enquanto a casa nao abre; bairro e cidade ja ajudam o SEO local.
 */
export default async function JsonLd({ locale, dict }) {
  const therapists = await getTherapists();
  return (
    <Script
      data={{
        '@context': 'https://schema.org',
        '@type': 'HealthAndBeautyBusiness',
        name: siteConfig.brandName,
        description: dict.meta.description,
        url: `${siteConfig.url}/${locale}/`,
        email: siteConfig.contact.email,
        sameAs: [siteConfig.contact.instagram],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'São Conrado',
          addressRegion: 'RJ',
          addressCountry: 'BR',
        },
        areaServed: ['São Conrado', 'Barra da Tijuca', 'Zona Sul do Rio de Janeiro'],
        employee: therapists.map((therapist) => ({
          '@type': 'Person',
          name: therapist.name,
          url: `${siteConfig.url}/${locale}/terapeutas/${therapist.id}/`,
          jobTitle: therapist.role[locale],
          knowsAbout: therapist.techniques[locale],
          ...(therapist.instagram ? { sameAs: [therapist.instagram] } : {}),
        })),
      }}
    />
  );
}

export function FaqJsonLd({ dict }) {
  return (
    <Script
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: dict.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }}
    />
  );
}

export function PersonJsonLd({ locale, therapist }) {
  return (
    <Script
      data={{
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: therapist.name,
        url: `${siteConfig.url}/${locale}/terapeutas/${therapist.id}/`,
        jobTitle: therapist.role[locale],
        knowsAbout: therapist.techniques[locale],
        ...(therapist.photo ? { image: `${siteConfig.url}${therapist.photo}` } : {}),
        ...(therapist.instagram ? { sameAs: [therapist.instagram] } : {}),
        worksFor: { '@type': 'HealthAndBeautyBusiness', name: siteConfig.brandName, url: siteConfig.url },
      }}
    />
  );
}
