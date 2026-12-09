import { useTranslation } from 'next-i18next';
import Head from 'next/head';
import Link from 'next/link';

import { ArrowRightIcon } from '@components/Icons';
import Layout from '@components/layout/Layout';

import { useLocale } from '@hooks/useLocale';

import { Actions, Container } from './styles';

// Shared by /404 (English) and /404-pt (Portuguese). netlify.toml picks
// which one a missing URL gets: /pt/* and Portuguese browsers get /404-pt.
const NotFound = () => {
  const { t } = useTranslation('common');
  const home = useLocale() === 'pt' ? '/pt' : '/';

  return (
    <>
      <Head>
        <title>{`${t('notFoundTitle')} | Luan Panno`}</title>
        <meta name="description" content={t('notFoundDescription')} />
        <meta name="robots" content="noindex, follow" />
      </Head>
      <Layout>
        <Container aria-labelledby="not-found-heading">
          <span className="code">{t('notFoundCode')}</span>
          <h1 id="not-found-heading">{t('notFoundTitle')}</h1>
          <p>{t('notFoundDescription')}</p>
          <Actions>
            <Link className="primary" href={home}>
              {t('notFoundBack')}
              <ArrowRightIcon />
            </Link>
            <Link className="secondary" href={`${home}#work`}>
              {t('notFoundProjects')}
            </Link>
          </Actions>
        </Container>
      </Layout>
    </>
  );
};

export default NotFound;
