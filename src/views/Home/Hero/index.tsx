import { useTranslation } from 'next-i18next';
import Image from 'next/image';

import {
  ArrowRightIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '@components/Icons';

import { useLocale } from '@hooks/useLocale';

import { getResumeUrl, links } from '@utils/links';

import { Actions, Container, Identity, Lead, Links } from './styles';

const Hero = () => {
  const { t } = useTranslation('common');
  const locale = useLocale();

  return (
    <Container aria-labelledby="hero-heading">
      <Identity>
        <Image
          src="/images/profile-pic.webp"
          alt={t('profileImageAlt')}
          width={56}
          height={56}
          priority
          quality={75}
        />
        <div>
          <h1 id="hero-heading">Luan Panno</h1>
          <p>{t('homeJob')}</p>
          <p className="location">
            <MapPinIcon />
            {t('homeLocationRemote')}
          </p>
        </div>
      </Identity>

      <Lead>{t('homeLead')}</Lead>

      <Actions>
        <a className="primary" href="#contact">
          {t('ctaContact')}
          <ArrowRightIcon />
        </a>
        <a
          className="secondary"
          href={getResumeUrl(locale)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FileTextIcon />
          {t('ctaResume')}
          <span className="visually-hidden">{t('opensInNewTab')}</span>
        </a>
      </Actions>

      <Links role="list" aria-label={t('linksLabel')}>
        <li>
          <a href={`mailto:${links.email}`}>
            <MailIcon />
            {t('linkEmail')}
          </a>
        </li>
        <li>
          <a href={links.linkedin} target="_blank" rel="me noopener noreferrer">
            <LinkedInIcon />
            LinkedIn
            <span className="visually-hidden">{t('opensInNewTab')}</span>
          </a>
        </li>
        <li>
          <a href={links.github} target="_blank" rel="me noopener noreferrer">
            <GitHubIcon />
            GitHub
            <span className="visually-hidden">{t('opensInNewTab')}</span>
          </a>
        </li>
      </Links>
    </Container>
  );
};

export default Hero;
