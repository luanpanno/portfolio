import Document, {
  DocumentContext,
  DocumentInitialProps,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document';
import React from 'react';
import { ServerStyleSheet } from 'styled-components';

import { LANGUAGE_STORAGE_KEY } from '@utils/languagePreference';

import i18nextConfig from '../../next-i18next.config';

// Runs before the English home page paints. Sends a browser that prefers
// Portuguese to /pt, unless the visitor chose English (language switch or a
// /en link, which arrives as ?lang=en). Netlify cannot do this on its own:
// its cache would ignore the saved choice.
const languageRedirectScript = `(function () {
  try {
    var key = '${LANGUAGE_STORAGE_KEY}';
    if (new URLSearchParams(location.search).get('lang') === 'en') {
      localStorage.setItem(key, 'en');
      return;
    }
    var saved = localStorage.getItem(key);
    if (saved === 'en') return;
    var preferred = (navigator.languages && navigator.languages[0]) ||
      navigator.language || '';
    if (saved === 'pt' || preferred.toLowerCase().indexOf('pt') === 0) {
      location.replace('/pt' + location.hash);
    }
  } catch (e) {}
})();`;

export default class MyDocument extends Document {
  static async getInitialProps(
    ctx: DocumentContext,
  ): Promise<DocumentInitialProps> {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheet.seal();
    }
  }

  render(): React.ReactElement {
    // No Next.js i18n router in a static export: read the locale that
    // getStaticProps loaded the translations for.
    const currentLocale =
      this.props.__NEXT_DATA__.props?.pageProps?._nextI18Next?.initialLocale ||
      i18nextConfig.i18n.defaultLocale;

    return (
      <Html
        lang={currentLocale === 'pt' ? 'pt-BR' : currentLocale}
        data-scroll-behavior="smooth"
      >
        <Head>
          <meta charSet="utf-8" />
          {this.props.__NEXT_DATA__.page === '/' && (
            <script
              dangerouslySetInnerHTML={{ __html: languageRedirectScript }}
            />
          )}
          <link rel="icon" href="/favicon.ico" sizes="48x48" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/manifest.json" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
