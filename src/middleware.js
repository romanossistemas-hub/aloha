import { NextResponse } from 'next/server';
import { locales, defaultLocale } from '@/i18n/config';

const hasLocale = (pathname) =>
  locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));

const preferredLocale = (request) => {
  const header = request.headers.get('accept-language') || '';
  const wantsEnglish = header
    .split(',')
    .map((part) => part.split(';')[0].trim().toLowerCase())
    .some((tag) => tag.startsWith('en'));
  return wantsEnglish ? 'en' : defaultLocale;
};

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (hasLocale(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico|robots.txt|sitemap.xml|images|.*\\..*).*)'],
};
