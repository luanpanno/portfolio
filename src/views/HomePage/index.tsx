import type { NextPage } from 'next';
import { useTranslation } from 'next-i18next';
import Head from 'next/head';

import Layout from '@components/layout/Layout';

import { useLocale } from '@hooks/useLocale';

import HomeView from '@views/Home';

import { links } from '@utils/links';

const siteUrl = 'https://www.luanpanno.dev';
const photoUrl = `${siteUrl}/images/profile-pic.webp`;

export type HomePageProps = {
  yearsOfExperience: number;
};

const HomePage: NextPage<HomePageProps> = ({ yearsOfExperience }) => {
  const { t } = useTranslation('common');
  const locale = useLocale();
  const isPortuguese = locale === 'pt';
  const canonicalUrl = isPortuguese ? `${siteUrl}/pt` : siteUrl;
  // 1200×630 preview made by scripts/generate-images.mjs.
  const socialImageUrl = `${siteUrl}/images/og-${locale}.png`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${canonicalUrl}#profile`,
        url: canonicalUrl,
        name: t('websiteTitle'),
        inLanguage: isPortuguese ? 'pt-BR' : 'en',
        mainEntity: { '@id': `${siteUrl}/#person` },
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Luan Panno',
        jobTitle: t('homeJob'),
        description: t('websiteDescription'),
        email: `mailto:${links.email}`,
        url: siteUrl,
        image: photoUrl,
        worksFor: {
          '@type': 'Organization',
          name: 'LovelyStay',
          url: 'https://www.lovelystay.com',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Universidade Estácio de Sá',
        },
        knowsLanguage: ['pt-BR', 'en'],
        knowsAbout: [
          'TypeScript',
          'React',
          'Next.js',
          'Node.js',
          'PostgreSQL',
          'Web accessibility',
          'Software architecture',
          'AI-assisted software development',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Rio de Janeiro',
          addressCountry: 'BR',
        },
        sameAs: [links.linkedin, links.github],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Luan Panno',
        inLanguage: ['en', 'pt-BR'],
        publisher: { '@id': `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{t('websiteTitle')}</title>
        <meta name="description" content={t('websiteDescription')} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href={siteUrl} />
        <link rel="alternate" hrefLang="pt-BR" href={`${siteUrl}/pt`} />
        <link rel="alternate" hrefLang="x-default" href={siteUrl} />
        <meta property="og:site_name" content="Luan Panno" />
        <meta property="og:title" content={t('websiteTitle')} />
        <meta property="og:description" content={t('websiteDescription')} />
        <meta property="og:type" content="profile" />
        <meta property="profile:first_name" content="Luan" />
        <meta property="profile:last_name" content="Panno" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:locale" content={isPortuguese ? 'pt_BR' : 'en_US'} />
        <meta
          property="og:locale:alternate"
          content={isPortuguese ? 'en_US' : 'pt_BR'}
        />
        <meta property="og:image" content={socialImageUrl} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={t('ogImageAlt')} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('websiteTitle')} />
        <meta name="twitter:description" content={t('websiteDescription')} />
        <meta name="twitter:image" content={socialImageUrl} />
        <meta name="twitter:image:alt" content={t('ogImageAlt')} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      </Head>
      <Layout>
        <HomeView yearsOfExperience={yearsOfExperience} />
      </Layout>
    </>
  );
};

export default HomePage;
