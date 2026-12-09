import { useTranslation } from 'next-i18next';

import LanguageSwitch from '@components/LanguageSwitch';
import ThemeToggle from '@components/ThemeToggle';

import { useLocale } from '@hooks/useLocale';

import { Actions, Container, Nav } from './styles';

const Header = () => {
  const { t } = useTranslation('common');
  // Sections live on the home page. Prefix the path so the links also work
  // from other pages such as the 404; on the home page they only scroll.
  const home = useLocale() === 'pt' ? '/pt' : '/';

  return (
    <Container>
      <Nav aria-label={t('mainNavigation')}>
        <ul role="list">
          <li>
            <a href={`${home}#experience`}>{t('navExperience')}</a>
          </li>
          <li>
            <a href={`${home}#work`}>{t('navWork')}</a>
          </li>
          <li>
            <a href={`${home}#contact`}>{t('navContact')}</a>
          </li>
        </ul>
      </Nav>

      <Actions>
        <LanguageSwitch />
        <ThemeToggle />
      </Actions>
    </Container>
  );
};

export default Header;
