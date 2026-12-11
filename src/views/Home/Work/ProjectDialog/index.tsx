import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

import { CodeIcon, GlobeIcon, LockIcon, XIcon } from '@components/Icons';

import { useLocale } from '@hooks/useLocale';

import { Project } from '../projects';
import { Container, Details, Header, Links } from './styles';

type Props = {
  project: Project | null;
  onClose: () => void;
};

const ProjectDialog: React.FC<Props> = ({ project, onClose }) => {
  const { t } = useTranslation('common');
  const locale = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      // The hash was cleared from outside (for example Back): close too.
      dialog.close();
    }
  }, [project]);

  const close = () => dialogRef.current?.close();

  // A click on the dialog element itself (not its content) is the backdrop.
  const handleClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const listFormat = new Intl.ListFormat(locale, { type: 'conjunction' });
  const highlights = project
    ? (t(`project${project.key}Highlights`, {
        returnObjects: true,
      }) as string[])
    : [];

  return (
    <Container
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={handleClick}
    >
      {project && (
        <div className="content">
          <Header>
            <div>
              <h3 id="project-dialog-title">{project.name}</h3>
              <p>{t(`project${project.key}Summary`)}</p>
            </div>
            <button type="button" onClick={close}>
              <XIcon />
              {t('projectClose')}
            </button>
          </Header>

          <Image
            src={project.imageUrl}
            alt={t('projectImageAlt', { name: project.name })}
            width={1200}
            height={750}
            sizes="(max-width: 768px) 100vw, 640px"
            quality={75}
          />

          <p>{t(`project${project.key}Description`)}</p>

          <ul className="highlights">
            {(Array.isArray(highlights) ? highlights : []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <Details>
            <div>
              <dt>{t('projectStack')}</dt>
              <dd>{listFormat.format(project.stack)}</dd>
            </div>
            <div>
              <dt>{t('projectYear')}</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>{t('projectStatus')}</dt>
              <dd>{t(`project${project.key}Status`)}</dd>
            </div>
          </Details>

          {project.links.length > 0 && (
            <Links role="list">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.kind === 'code' ? <CodeIcon /> : <GlobeIcon />}
                    {link.kind === 'code'
                      ? t('projectLinkCode')
                      : t('projectLinkLive')}
                    <span className="visually-hidden">
                      {t('opensInNewTab')}
                    </span>
                  </a>
                </li>
              ))}
            </Links>
          )}
          {/* A live site can still have private code. */}
          {!project.links.some((link) => link.kind === 'code') && (
            <p className="private">
              <LockIcon />
              {t('projectPrivateCode')}
            </p>
          )}
        </div>
      )}
    </Container>
  );
};

export default ProjectDialog;
