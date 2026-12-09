import type { Locale } from '@hooks/useLocale';

// Netlify reads the `nf_lang` cookie before the Accept-Language header in
// the Language conditions of netlify.toml. Saving the visitor's choice here
// stops the `/` → `/pt` redirect from overriding it on the next visit.
// It stores only the language, so it needs no cookie consent.
const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export const rememberLocale = (locale: Locale) => {
  document.cookie = [
    `nf_lang=${locale}`,
    'path=/',
    `max-age=${ONE_YEAR_IN_SECONDS}`,
    'samesite=lax',
  ].join('; ');
};
