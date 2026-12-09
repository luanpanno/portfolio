import type { Locale } from '@hooks/useLocale';

// The visitor's language choice. The inline script in _document reads it on
// / to decide whether to send a Portuguese browser to /pt. It holds only the
// language, so it needs no cookie consent.
export const LANGUAGE_STORAGE_KEY = 'lang';

export const rememberLocale = (locale: Locale) => {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, locale);
  } catch {
    // Storage can be blocked (private mode); the choice just isn't kept.
  }

  // An earlier version stored the choice in Netlify's nf_lang cookie, which
  // breaks Netlify's cache for /. Remove it.
  document.cookie = 'nf_lang=; path=/; max-age=0';
};
