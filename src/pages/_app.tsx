/* eslint-disable max-len */
import { appWithTranslation, useTranslation } from 'next-i18next';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Script from 'next/script';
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

import { env } from '@utils/env';
import { rememberLocale } from '@utils/languagePreference';

import nextI18NextConfig from '../../next-i18next.config';

const hasAnalyticsIntegrations = Boolean(
  env.hotjarProjectId || env.clarityProjectId,
);

const AnalyticsScripts = () => {
  const { hasConsent } = useCookieConsent();

  return (
    <>
      {hasConsent && env.hotjarProjectId && (
        <Script id="hotjar-script" strategy="afterInteractive">
          {`
          (function(h,o,t,j,a,r){
              h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
              h._hjSettings={hjid:${env.hotjarProjectId},hjsv:6};
              a=o.getElementsByTagName('head')[0];
              r=o.createElement('script');r.async=1;
              r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
              a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        `}
        </Script>
      )}
      {hasConsent && env.clarityProjectId && (
        <Script id="clarity-script" strategy="afterInteractive">
          {`
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${env.clarityProjectId}");
        `}
        </Script>
      )}
    </>
  );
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
      {hasAnalyticsIntegrations && <AnalyticsScripts />}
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
