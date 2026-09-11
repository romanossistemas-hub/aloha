import { siteConfig } from '@/content/site.config';

/**
 * Dados estruturados para busca local. O endereco de rua fica de fora
 * enquanto a casa nao abre; bairro e cidade ja ajudam o SEO local.
 */
export default function JsonLd({ locale, dict }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: siteConfig.brandName,
    description: dict.meta.description,
    url: `${siteConfig.url}/${locale}`,
    email: siteConfig.contact.email,
    sameAs: [siteConfig.contact.instagram],
    priceRange: 'R$ 400 - R$ 1.350',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'São Conrado',
      addressRegion: 'RJ',
      addressCountry: 'BR',
    },
    areaServed: ['São Conrado', 'Barra da Tijuca', 'Zona Sul do Rio de Janeiro'],
    makesOffer: dict.experiences.items.map((item) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: item.title, description: item.body },
    })),
    mainEntityOfPage: {
      '@type': 'FAQPage',
      mainEntity: dict.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
