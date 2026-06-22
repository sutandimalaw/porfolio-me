export type Experience = {
  company: string;
  role: string;
  period: string;
  project?: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
};

export const experiences: Experience[] = [
  {
    company: 'Rapid Technology / AGIT',
    role: 'Senior Software Engineer / Lead Frontend Engineer',
    period: 'June 2022 — January 2025',
    project: 'Astra Motor — STAR Enterprise Web Platform',
    description:
      'Worked as a senior frontend engineer and frontend co-lead for Astra Motor’s enterprise web platform, building complex business modules and improving delivery quality across the frontend squad.',
    responsibilities: [
      'Led frontend feature delivery and translated requirements into clear engineering tasks.',
      'Assigned work, reviewed pull requests, and maintained frontend code quality.',
      'Coordinated delivery with product managers, QA, backend engineers, and stakeholders.',
      'Built complex React pages with TypeScript, Ant Design, GraphQL, and urql.',
      'Improved data-heavy interfaces with memoization, lazy loading, debouncing, and table optimization.',
      'Supported Power BI embedded reports and role-level data filtering.',
    ],
    achievements: [
      'Led a frontend squad of four engineers.',
      'Delivered enterprise modules supporting automotive business operations.',
      'Encouraged stronger component separation and consistent code structure.',
      'Contributed to discussions around lazy routes, code splitting, and microfrontend planning.',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Ant Design', 'GraphQL', 'urql', 'Power BI Embed', 'Azure DevOps'],
  },
  {
    company: 'Avows Technology',
    role: 'Frontend Developer',
    period: 'June 2021 — May 2022',
    description:
      'Developed and maintained React-based web applications in collaboration with backend engineers and product stakeholders.',
    responsibilities: [
      'Built responsive frontend features with React.js.',
      'Integrated REST APIs and data-driven UI states.',
      'Resolved bugs and improved application behavior.',
      'Collaborated with backend engineers on data modeling and implementation.',
    ],
    achievements: [],
    techStack: ['React.js', 'JavaScript', 'Redux', 'REST API', 'HTML', 'CSS'],
  },
  {
    company: 'Omni Sharing PTE LTD / Omni Asia',
    role: 'Software Engineer',
    period: 'February 2020 — May 2021',
    description:
      'Contributed to fintech product development, including OmniCreditLine, while collaborating with teams across Indonesia and Singapore.',
    responsibilities: [
      'Built responsive web interfaces and React product features.',
      'Supported Node.js API development and integration.',
      'Collaborated with cross-country product and engineering teams.',
      'Fixed product issues and improved usability.',
    ],
    achievements: [],
    techStack: ['React.js', 'Node.js', 'JavaScript', 'REST API'],
  },
];
