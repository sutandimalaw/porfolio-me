export const site = {
  name: 'Sutandi Azhari',
  shortName: 'Sutandi.',
  role: 'Senior Frontend Engineer / Lead Frontend Engineer',
  roleShort: 'Senior Frontend Engineer',
  location: 'Bekasi, Indonesia',
  email: 'sutandimalaw@gmail.com',
  canonicalUrl: 'https://portfolio.example.com',
  description:
    'Portfolio of Sutandi Azhari, a Senior Frontend Engineer focused on React, TypeScript, frontend architecture, performance optimization, and enterprise web applications.',
  hero:
    'Frontend-focused software engineer with 8+ years of experience in React, TypeScript, GraphQL, and enterprise application delivery.',
  availability:
    'Open to senior frontend, lead frontend, full-stack, remote, relocation, and freelance opportunities.',
  social: {
    linkedin: null,
    github: null,
  },
  cvUrl: null,
} as const;

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Resume', href: '/resume' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const strengths = [
  {
    number: '01',
    title: 'Frontend Architecture',
    description: 'Scalable component boundaries, predictable data flow, and maintainable application structure.',
  },
  {
    number: '02',
    title: 'Performance Optimization',
    description: 'Practical improvements for rendering, data-heavy interfaces, and perceived responsiveness.',
  },
  {
    number: '03',
    title: 'Enterprise UI',
    description: 'Complex forms, tables, permissions, dashboards, and business workflows built for daily use.',
  },
  {
    number: '04',
    title: 'Team Leadership',
    description: 'Clear task breakdown, code review, mentoring, and cross-functional delivery coordination.',
  },
  {
    number: '05',
    title: 'GraphQL Integration',
    description: 'Typed query patterns and dependable client integration for complex enterprise data.',
  },
  {
    number: '06',
    title: 'Full-stack Capability',
    description: 'Backend and database fluency that makes frontend decisions more grounded and collaborative.',
  },
] as const;
