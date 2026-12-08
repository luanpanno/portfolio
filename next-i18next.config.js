// Used by next-i18next only. Next.js i18n routing is off (static export):
// each locale has its own page, `/` for English and `/pt` for Portuguese.
module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
  },
  localePath: require('path').resolve('./public/locales'),
};
