import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { useRef, useSyncExternalStore } from 'react';

import { ChevronRightIcon } from '@components/Icons';
import Section from '@components/Section';

import ProjectDialog from './ProjectDialog';
import { Project, projects } from './projects';
import { List, Row } from './styles';

// The open project lives in the URL hash (#project-<id>), so each project
// has a link that can be shared and opens its details directly.
const HASH_CHANGE_EVENT = 'project-hash-change';
const hashFor = (project: Project) => `#project-${project.id}`;

const subscribeToHash = (callback: () => void) => {
  window.addEventListener('hashchange', callback);
  window.addEventListener(HASH_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener('hashchange', callback);
    window.removeEventListener(HASH_CHANGE_EVENT, callback);
  };
};

const getHash = () => window.location.hash;
const getServerHash = () => '';

const setHash = (hash: string) => {
  const { pathname, search } = window.location;

  // Keep Next.js router state; replace so Back does not step through
  // every project that was opened.
  window.history.replaceState(
    window.history.state,
    '',
    `${pathname}${search}${hash}`,
  );
  window.dispatchEvent(new Event(HASH_CHANGE_EVENT));
};

const Work = () => {
  const { t } = useTranslation('common');
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  const selected = projects.find((project) => hashFor(project) === hash);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = (
    project: Project,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    triggerRef.current = event.currentTarget;
    setHash(hashFor(project));
  };

  const handleClose = () => {
    const closed = selected;

    setHash('');

    // Opened from a shared link: there is no clicked row, so focus the
    // project's own row.
    const trigger =
      triggerRef.current ??
      document.querySelector<HTMLButtonElement>(
        `[data-project="${closed?.id}"]`,
      );

    trigger?.focus();
    triggerRef.current = null;
  };

  return (
    <Section id="work" title={t('titleWork')}>
      <List role="list">
        {projects.map((project) => (
          <li key={project.id}>
            <Row
              type="button"
              aria-haspopup="dialog"
              data-project={project.id}
              onClick={(event) => handleOpen(project, event)}
            >
              <Image
                src={project.imageUrl}
                alt=""
                width={160}
                height={100}
                sizes="80px"
                quality={70}
              />
              <span className="text">
                <span className="name">{project.name}</span>
                <span className="summary">
                  {t(`project${project.key}Summary`)}
                </span>
              </span>
              <span className="year">
                {project.year}
                <span className="visually-hidden">
                  {', '}
                  {t('projectOpenDetails')}
                </span>
                <ChevronRightIcon />
              </span>
            </Row>
          </li>
        ))}
      </List>

      <ProjectDialog project={selected ?? null} onClose={handleClose} />
    </Section>
  );
};

export default Work;
