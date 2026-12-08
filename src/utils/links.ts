export const links = {
  email: 'luanpanno@gmail.com',
  linkedin: 'https://www.linkedin.com/in/luanpanno',
  github: 'https://github.com/luanpanno',
  resume: {
    en: '/resume/luan-panno-resume-en.pdf',
    pt: '/resume/luan-panno-curriculo-pt.pdf',
  },
};

export const getResumeUrl = (locale: string) =>
  locale === 'pt' ? links.resume.pt : links.resume.en;
