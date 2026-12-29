import type { LanguageCode } from '@/types/game';

/** The website is not in Spanish. */
export type SiteLanguage = Exclude<LanguageCode, 'es'>;

/** A page of the website. It is in Turkish at its root, and in the other languages one level below. Spanish players get the English one. */
export const websiteUrl = (language: LanguageCode, page: 'setup' | 'privacy') =>
  `https://about.pocketwerewolf.com.tr/${language === 'tr' ? '' : `${language === 'es' ? 'en' : language}/`}${page}/`;
