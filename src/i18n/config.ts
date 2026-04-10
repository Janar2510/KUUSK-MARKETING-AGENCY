import { match } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';

export const i18n = {
  defaultLocale: 'et',
  locales: ['et', 'en'],
} as const;

export type Locale = (typeof i18n)['locales'][number];

// Helper to get locale from headers
export function getLocale(headers: Headers): string {
  const negotiatorHeaders: Record<string, string> = {}
  headers.forEach((value, key) => (negotiatorHeaders[key] = value))

  const locales = i18n.locales.map(l => l)
  const languages = new Negotiator({ headers: negotiatorHeaders }).languages(locales)

  try {
    return match(languages, locales, i18n.defaultLocale)
  } catch {
    return i18n.defaultLocale
  }
}
