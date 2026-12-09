import { useTranslation } from 'next-i18next';

import { ArrowUpRightIcon } from '@components/Icons';
import Section from '@components/Section';

import { useLocale } from '@hooks/useLocale';

import { Job, List } from './styles';

type JobItem = {
  id: string;
  company: string;
  url?: string;
  key: string;
  stack: string[];
  hasAbout?: boolean;
};

const jobs: JobItem[] = [
  {
    id: 'lovelystay',
    company: 'LovelyStay',
    url: 'https://www.lovelystay.com',
    key: 'LovelyStay',
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Claude Code',
    ],
    hasAbout: true,
  },
  {
    id: 'metatron',
    company: 'Metatron',
    url: 'https://metatron.com.br/',
    key: 'Metatron',
    stack: ['React', 'TypeScript', 'Node.js', '.NET'],
  },
  {
    id: 'elite-wellness',
    company: 'Elite Wellness Performance and Recovery',
    key: 'Elite',
    stack: ['Node.js', 'React', 'Square'],
  },
];

const Experience = () => {
  const { t } = useTranslation('common');
  const locale = useLocale();
  const listFormat = new Intl.ListFormat(locale, { type: 'conjunction' });

  return (
    <Section id="experience" title={t('titleExperience')}>
      <List role="list">
        {jobs.map((job) => {
          const highlights = t(`exp${job.key}Highlights`, {
            returnObjects: true,
          }) as string[];

          return (
            <Job key={job.id}>
              <header>
                <h3>
                  {t(`exp${job.key}Role`)},{' '}
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noopener noreferrer">
                      {job.company}
                      <ArrowUpRightIcon className="external" />
                      <span className="visually-hidden">
                        {t('opensInNewTab')}
                      </span>
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="meta">
                  {t(`exp${job.key}Period`)} · {t(`exp${job.key}Location`)}
                </p>
              </header>

              {job.hasAbout && (
                <p className="about">{t(`exp${job.key}About`)}</p>
              )}

              <ul>
                {(Array.isArray(highlights) ? highlights : []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="stack">
                <span className="visually-hidden">{t('projectStack')}: </span>
                {listFormat.format(job.stack)}
              </p>
            </Job>
          );
        })}
      </List>
    </Section>
  );
};

export default Experience;
