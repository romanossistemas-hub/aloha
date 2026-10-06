import Image from 'next/image';
import { siteConfig } from '@/content/site.config';

const files = {
  mark: { dark: '/images/logo-mark-dark.png', light: '/images/logo-mark-light.png', w: 550, h: 436 },
  wordmark: {
    dark: '/images/logo-wordmark-dark.png',
    light: '/images/logo-wordmark-light.png',
    w: 809,
    h: 192,
  },
  full: { dark: '/images/logo-dark.png', light: '/images/logo-light.png', w: 809, h: 654 },
};

/**
 * `inline`: simbolo ao lado do nome, para o cabecalho.
 * `stacked`: logo original, simbolo sobre o nome, para o rodape.
 * `tone` e a cor da tinta: use `light` sobre fundo escuro.
 */
export default function Logo({ variant = 'inline', tone = 'dark', className = '', priority = false }) {
  if (variant === 'stacked') {
    const f = files.full;
    return (
      <Image
        src={f[tone]}
        alt={siteConfig.brandName}
        width={f.w}
        height={f.h}
        priority={priority}
        className={`h-auto ${className}`}
      />
    );
  }

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Image
        src={files.mark[tone]}
        alt=""
        width={files.mark.w}
        height={files.mark.h}
        priority={priority}
        className="h-10 w-auto"
      />
      <Image
        src={files.wordmark[tone]}
        alt={siteConfig.brandName}
        width={files.wordmark.w}
        height={files.wordmark.h}
        priority={priority}
        className="h-8 w-auto"
      />
    </span>
  );
}
