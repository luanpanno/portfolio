import { appWithTranslation, useTranslation } from 'next-i18next';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import '@fontsource-variable/geist/wght.css';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { GlobalStyles } from '@assets/styles';

import CookieConsent from '@components/CookieConsent';

import {
  CookieConsentProvider,
  useCookieConsent,
} from '@contexts/CookieConsentContext';
import { ThemeProvider, useTheme } from '@contexts/ThemeContext';

import { useLocale } from '@hooks/useLocale';

import { loadClarity, loadHotjar } from '@utils/analytics';
import { env } from '@utils/env';
import { rememberLocale } from '@utils/languagePreference';

import nextI18NextConfig from '../../next-i18next.config';

const hasAnalyticsIntegrations = Boolean(
  env.hotjarProjectId || env.clarityProjectId,
);

const Analytics = () => {
  const { hasConsent } = useCookieConsent();

  useEffect(() => {
    if (!hasConsent) return;

    if (env.hotjarProjectId) loadHotjar(env.hotjarProjectId);
    if (env.clarityProjectId) loadClarity(env.clarityProjectId);
  }, [hasConsent]);

  return null;
};

const AppShell = ({ Component, pageProps }: AppProps) => {
  const { theme } = useTheme();
  const { t } = useTranslation('common');
  const locale = useLocale();
  const router = useRouter();

  // _document sets <html lang> only on the first load. The language switch
  // navigates on the client, so keep the attribute in sync here.
  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }, [locale]);

  // /en redirects to /?lang=en (see netlify.toml). Save English so the
  // Portuguese redirect on / leaves this visitor alone, then clean the URL.
  useEffect(() => {
    const url = new URL(window.location.href);

    if (url.searchParams.get('lang') !== 'en') return;

    rememberLocale('en');
    url.searchParams.delete('lang');
    router.replace(`${url.pathname}${url.search}${url.hash}`, undefined, {
      shallow: true,
      scroll: false,
    });
    // Runs once on load; `router` is stable enough for this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <StyledThemeProvider theme={theme}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content={theme.colors.background} />
        <meta name="color-scheme" content="light dark" />
        <meta name="author" content={t('metaAuthor')} />
        <meta name="application-name" content={t('metaAuthor')} />
        <meta name="apple-mobile-web-app-title" content={t('metaAuthor')} />
        <meta name="format-detection" content="telephone=no" />
      </Head>
      <a className="skip-link" href="#main-content">
        {t('skipToContent')}
      </a>
      <Component {...pageProps} />
      <GlobalStyles />
      {hasAnalyticsIntegrations && <CookieConsent />}
      {hasAnalyticsIntegrations && <Analytics />}
    </StyledThemeProvider>
  );
};

const AppContent = (props: AppProps) =>
  hasAnalyticsIntegrations ? (
    <CookieConsentProvider>
      <AppShell {...props} />
    </CookieConsentProvider>
  ) : (
    <AppShell {...props} />
  );

const MyApp = (props: AppProps) => (
  <ThemeProvider>
    <AppContent {...props} />
  </ThemeProvider>
);

export default appWithTranslation(MyApp, nextI18NextConfig);
