export type ProjectLink = {
  kind: 'code' | 'live';
  href: string;
};

export type Project = {
  id: string;
  // Prefix of the i18n keys: `project${key}Summary`, `Description`,
  // `Highlights` (array) and `Status`.
  key: string;
  name: string;
  year: string;
  imageUrl: string;
  stack: string[];
  links: ProjectLink[];
};

const github = 'https://github.com/luanpanno';

export const projects: Project[] = [
  {
    id: 'kaplow',
    key: 'Kaplow',
    name: 'Kaplow',
    year: '2026',
    imageUrl: '/images/projects/kaplow.webp',
    stack: ['Kotlin', 'Jetpack Compose', 'Next.js', 'GitHub Actions'],
    links: [{ kind: 'live', href: 'https://getkaplow.app' }],
  },
  {
    id: 'oria',
    key: 'Oria',
    name: 'Oria',
    year: '2026',
    imageUrl: '/images/projects/oria.webp',
    stack: [
      'Next.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'Drizzle ORM',
      'Turborepo',
      'Vitest',
    ],
    links: [],
  },
  {
    id: 'mop',
    key: 'Mop',
    name: 'Mop',
    year: '2026',
    imageUrl: '/images/projects/mop.webp',
    stack: ['Swift', 'SwiftUI', 'GitHub Actions'],
    links: [{ kind: 'code', href: `${github}/mop` }],
  },
  {
    id: 'gingerbrew',
    key: 'Gingerbrew',
    name: 'Gingerbrew',
    year: '2026',
    imageUrl: '/images/projects/gingerbrew.webp',
    stack: ['Swift', 'SwiftUI', 'Homebrew', 'GitHub Actions'],
    links: [{ kind: 'code', href: `${github}/gingerbrew` }],
  },
  {
    id: 'the-public-cut',
    key: 'PublicCut',
    name: 'The Public Cut',
    year: '2026',
    imageUrl: '/images/projects/the-public-cut.webp',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    links: [
      { kind: 'live', href: 'https://thepubliccut.com/en' },
      { kind: 'code', href: `${github}/the-public-cut` },
    ],
  },
  {
    id: 'roadmaps',
    key: 'Roadmaps',
    name: 'Dev Roadmaps',
    year: '2026',
    imageUrl: '/images/projects/roadmaps.webp',
    stack: ['HTML', 'CSS', 'JavaScript', 'Claude Code'],
    links: [
      { kind: 'live', href: 'https://luanpanno-roadmaps.netlify.app/' },
      { kind: 'code', href: `${github}/roadmaps` },
    ],
  },
  {
    id: 'github-search',
    key: 'GithubSearch',
    name: 'GitHub Search',
    year: '2021',
    imageUrl: '/images/projects/github-search.webp',
    stack: ['React', 'TypeScript', 'styled-components', 'Cypress'],
    links: [
      { kind: 'live', href: 'https://github-search-lp.netlify.app/' },
      { kind: 'code', href: `${github}/react-github-search` },
    ],
  },
  {
    id: 'google-docs-clone',
    key: 'GoogleDocs',
    name: 'Google Docs Clone',
    year: '2021',
    imageUrl: '/images/projects/google-docs-clone.webp',
    stack: ['Node.js', 'Socket.io', 'MongoDB', 'React', 'Quill'],
    links: [{ kind: 'code', href: `${github}/google-docs-clone` }],
  },
];
