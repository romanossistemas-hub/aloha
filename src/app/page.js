import { defaultLocale } from '@/i18n/config';
import { siteConfig } from '@/content/site.config';

/**
 * Gera `out/index.html` na raiz. Sem esta pagina o export estatico vira a
 * 404 padrao do Next ("This page could not be found.") e o Cloudflare
 * entrega esse arquivo em `/` antes do Worker redirecionar.
 */
export default function RootPage() {
  const href = `/${defaultLocale}/`;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `(() => {
            var lang = (navigator.language || "${defaultLocale}").toLowerCase();
            var locale = lang.indexOf("en") === 0 ? "en" : "${defaultLocale}";
            location.replace("/" + locale + "/" + location.search + location.hash);
          })();`,
        }}
      />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${href}`} />
      </noscript>
      <main className="flex min-h-[100svh] items-center justify-center bg-areia-50">
        <a href={href} className="font-serif text-2xl text-mata-900">
          {siteConfig.brandName}
        </a>
      </main>
    </>
  );
}
