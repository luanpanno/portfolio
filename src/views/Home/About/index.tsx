import { useTranslation } from 'next-i18next';
import { useSyncExternalStore } from 'react';

import Section from '@components/Section';

import { getYearsOfExperience } from '@utils/experience';

import { Details, Text } from './styles';

const stack = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Claude Code',
];

const noopSubscribe = () => () => {};

type Props = {
  yearsOfExperience: number;
};

const About: React.FC<Props> = ({ yearsOfExperience }) => {
  const { t } = useTranslation('common');
  // The HTML is built once per deploy. Recount in the browser so the number
  // is right after each August anniversary even without a new deploy.
  const years = useSyncExternalStore(
    noopSubscribe,
    getYearsOfExperience,
    () => yearsOfExperience,
  );

  return (
    <Section id="about" title={t('titleAbout')}>
      <Text>{t('homeDescription', { years })}</Text>

      <Details>
        <div>
          <dt>{t('aboutCurrently')}</dt>
          <dd>{t('aboutCurrentlyValue')}</dd>
        </div>
        <div>
          <dt>{t('aboutBasedIn')}</dt>
          <dd>{t('homeLocation')}</dd>
        </div>
        <div>
          <dt>{t('aboutEducation')}</dt>
          <dd>{t('homeDegree')}</dd>
        </div>
        <div>
          <dt>{t('aboutStack')}</dt>
          <dd>{stack.join(', ')}</dd>
        </div>
      </Details>
    </Section>
  );
};

export default About;
