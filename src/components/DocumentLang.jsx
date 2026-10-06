'use client';

import { useEffect } from 'react';

export default function DocumentLang({ locale }) {
  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }, [locale]);

  return null;
}
