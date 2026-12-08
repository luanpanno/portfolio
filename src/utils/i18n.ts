import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import type { Locale } from '@hooks/useLocale';

// Only call this from getStaticProps: it reads the locale files from disk.
export const getTranslationProps = (locale: Locale) =>
  serverSideTranslations(locale, ['common']);
