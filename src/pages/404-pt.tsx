import NotFound from '@views/NotFound';

import { getTranslationProps } from '@utils/i18n';

export async function getStaticProps() {
  return {
    props: {
      ...(await getTranslationProps('pt')),
    },
  };
}

export default NotFound;
