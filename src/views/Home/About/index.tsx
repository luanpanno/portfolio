import { useTranslation } from 'next-i18next';

import Section from '@components/Section';

import { Details, Stats, Text } from './styles';

const stack = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Claude Code',
];

type Props = {
  yearsOfExperience: number;
};

const About: React.FC<Props> = ({ yearsOfExperience }) => {
  const { t } = useTranslation('common');

  return (
    <Section id="about" title={t('titleAbout')}>
      <Stats aria-label={t('statsLabel')}>
        <div>
          <dt>{t('statYearsLabel')}</dt>
          <dd>{yearsOfExperience}</dd>
        </div>
        <div>
          <dt>{t('statModulesLabel')}</dt>
          <dd>50+</dd>
        </div>
        <div>
          <dt>{t('statPropertiesLabel')}</dt>
          <dd>{t('statPropertiesValue')}</dd>
        </div>
        <div>
          <dt>{t('statTeamLabel')}</dt>
          <dd>6</dd>
        </div>
      </Stats>

      <Text>{t('homeDescription', { years: yearsOfExperience })}</Text>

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
