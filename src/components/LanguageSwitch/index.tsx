import { useTranslation } from 'next-i18next';
import Link from 'next/link';

import { Locale, useLocale } from '@hooks/useLocale';

import { rememberLocale } from '@utils/languagePreference';

import { Container } from './styles';

const languages: {
  locale: Locale;
  href: string;
  short: string;
  labelKey: string;
  hrefLang: string;
}[] = [
  {
    locale: 'en',
    href: '/',
    short: 'EN',
    labelKey: 'switchToEnglish',
    hrefLang: 'en',
  },
  {
    locale: 'pt',
    href: '/pt',
    short: 'PT',
    labelKey: 'switchToPortuguese',
    hrefLang: 'pt-BR',
  },
];

const LanguageSwitch = () => {
  const { t } = useTranslation('common');
  const currentLocale = useLocale();

  return (
    <Container aria-label={t('languageSwitch')}>
      {languages.map(({ locale, href, short, labelKey, hrefLang }) => {
        const isCurrent = locale === currentLocale;

        return (
          <Link
            key={locale}
            href={href}
            hrefLang={hrefLang}
            lang={hrefLang}
            aria-current={isCurrent ? 'true' : undefined}
            aria-label={t(labelKey)}
            scroll={false}
            onClick={() => rememberLocale(locale)}
          >
            {short}
          </Link>
        );
      })}
    </Container>
  );
};

export default LanguageSwitch;
