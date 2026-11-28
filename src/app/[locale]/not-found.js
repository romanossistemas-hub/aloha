import Link from 'next/link';
import FadeLetters from '@/components/FadeLetters';
import { siteConfig } from '@/content/site.config';

export default function NotFound() {
  return (
    <main className="flex min-h-[70svh] items-center bg-areia-50">
      <div className="container-site max-w-prose">
        <p className="eyebrow animate-fade-rise text-madeira-500">404</p>
        <FadeLetters as="h1" text="Esta página não existe" delay={120} className="mt-5 text-display-sm text-mata-900" />
        <p className="mt-5 animate-fade-rise text-pedra-700" style={{ animationDelay: '280ms' }}>
          O endereço pode ter mudado ou a seção ainda não está no ar. This page doesn&apos;t exist —
          the section may not be live yet.
        </p>
        <Link href={`/${siteConfig.defaultLocale}`} className="btn-primary mt-8">
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}
