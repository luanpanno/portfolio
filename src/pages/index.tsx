import HomePage from '@views/HomePage';

import { getYearsOfExperience } from '@utils/experience';
import { getTranslationProps } from '@utils/i18n';

export async function getStaticProps() {
  return {
    props: {
      ...(await getTranslationProps('en')),
      yearsOfExperience: getYearsOfExperience(),
    },
  };
}

export default HomePage;
