import { useTranslation } from 'next-i18next';
import Link from 'next/link';

import { useLocale } from '@hooks/useLocale';

import { Container } from './styles';

const languages = [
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
          >
            {short}
          </Link>
        );
      })}
    </Container>
  );
};

export default LanguageSwitch;
