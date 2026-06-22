export type SkillGroupData = {
  label: string;
  number: string;
  skills: string[];
};

export const skillGroups: SkillGroupData[] = [
  {
    label: 'Frontend',
    number: '01',
    skills: [
      'React.js', 'TypeScript', 'JavaScript', 'Next.js', 'Vite', 'HTML', 'CSS', 'Tailwind CSS',
      'Ant Design', 'shadcn/ui', 'Responsive UI', 'Component Architecture', 'Design Systems',
    ],
  },
  {
    label: 'Data & API',
    number: '02',
    skills: ['GraphQL', 'urql', 'REST API', 'Redux', 'Context API', 'MobX', 'Jotai', 'TanStack Query'],
  },
  {
    label: 'Backend',
    number: '03',
    skills: ['Node.js', 'NestJS', 'Laravel', 'PHP', 'PostgreSQL', 'SQL Server', 'Prisma', 'Supabase'],
  },
  {
    label: 'Tools & Practices',
    number: '04',
    skills: [
      'Code Review', 'Performance Optimization', 'Testing', 'Jest', 'React Testing Library', 'Cypress',
      'Playwright', 'CI/CD', 'Git', 'Azure DevOps', 'Jira', 'Figma', 'Agile Delivery', 'Mentoring',
    ],
  },
];
