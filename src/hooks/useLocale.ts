import { useTranslation } from 'next-i18next';

export type Locale = 'en' | 'pt';

// The site is a static export, so Next.js has no i18n router and
// `useRouter().locale` is undefined. The locale comes from the
// translations each page loads in getStaticProps.
export const useLocale = (): Locale => {
  const { i18n } = useTranslation('common');

  return i18n.language === 'pt' ? 'pt' : 'en';
};
