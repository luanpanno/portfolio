import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { useRef, useState } from 'react';

import { ChevronRightIcon } from '@components/Icons';
import Section from '@components/Section';

import ProjectDialog from './ProjectDialog';
import { Project, projects } from './projects';
import { List, Row } from './styles';

const Work = () => {
  const { t } = useTranslation('common');
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = (
    project: Project,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    triggerRef.current = event.currentTarget;
    setSelected(project);
  };

  const handleClose = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <Section id="work" title={t('titleWork')}>
      <List role="list">
        {projects.map((project) => (
          <li key={project.id}>
            <Row
              type="button"
              aria-haspopup="dialog"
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

      <ProjectDialog project={selected} onClose={handleClose} />
    </Section>
  );
};

export default Work;
