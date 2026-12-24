import { Content, LINKS } from './content';

export const en: Content = {
  meta: {
    title: 'Romano Stedile, senior full stack engineer (.NET and Angular)',
    description:
      'Senior full stack engineer and squad leader in Curitiba, Brazil. Construction ERP, .NET, Angular and agentic development.',
  },
  skip: 'Skip to content',
  nav: { results: 'Results', career: 'Career', code: 'Code', contact: 'Contact' },
  otherLang: { label: 'Português', path: '/pt', lang: 'pt' },
  hero: {
    title: 'I build construction software with .NET and Angular.',
    text: 'I am Romano Stedile, a senior full stack engineer and squad leader at Senior Sistemas, in Curitiba, Brazil. I have more than 6 years of experience, and I still write code every day.',
    drawing: 'Building where each floor is a stage of my career. Choose a floor to read about it.',
  },
  results: {
    heading: 'Results at Senior Sistemas',
    items: [
      {
        title: 'Rework down from 80% to 10%',
        text: 'My squad took over an unstable product from another team and met its deadlines. As squad leader, I also raised the squad’s internal rating from E to B, with better lead time and flow efficiency.',
      },
      {
        title: 'Several BIM projects above 300 MB open at once',
        text: 'I worked on software that generates civil engineering budgets from 3D BIM models, with Angular, C# and Firebase, and led the change from Xbim to xeokit that made this possible.',
      },
      {
        title: '80% less spent on storage',
        text: 'I found the bottlenecks in the database structure that were driving the cost.',
      },
      {
        title: 'Legacy ERP modules on a new product',
        text: 'I designed and architected modules for real estate development and cost allocation, and helped create an in-house design system. I have worked with Angular from version 9 to 18.',
      },
      {
        title: 'AI agents in the team’s daily work',
        text: 'I took part in building the agentic pipeline: knowledge base, harness, skills, MCP servers and Spec-Driven Development, with Claude and Cursor. I also share AI knowledge with the team.',
      },
    ],
  },
  career: {
    heading: 'Career, floor by floor',
    roles: [
      {
        id: 'senior-dev',
        period: 'Jun 2026 to now',
        title: 'Senior Full Stack Developer and Squad Leader',
        company: 'Senior Sistemas',
        text: 'Promoted to senior level while leading the squad. Product definition with PRDs and specs, architecture, front end, back end, code review and tests.',
        floor: { year: '2026', label: 'Senior developer' },
      },
      {
        id: 'squad-leader',
        period: 'Feb 2026 to Jun 2026',
        title: 'Full Stack Developer and Squad Leader',
        company: 'Senior Sistemas',
        text: 'Priorities, requirements, planning and retrospectives. Guided new developers and removed meetings and processes that no longer helped.',
        floor: { year: '2026', label: 'Squad leader' },
      },
      {
        id: 'full-stack',
        period: 'Jan 2024 to Feb 2026',
        title: 'Full Stack Developer',
        company: 'Senior Sistemas',
        text: 'Construction ERP and BIM budgeting with Angular and C#. SOLID, Clean Architecture, unit tests, code review and mentoring.',
        floor: { year: '2024', label: 'Senior Sistemas' },
      },
      {
        id: 'eldorado',
        period: 'Jun 2022 to Aug 2023',
        title: 'Software Developer',
        company: 'Eldorado Research Institute',
        text: 'Full stack applications with Angular and .NET, including projects for Dell and for the agronomy sector.',
        floor: { year: '2022', label: 'Eldorado Institute' },
      },
      {
        id: 'iso',
        period: 'Nov 2021 to May 2022',
        title: 'Front-End Developer',
        company: 'Iso Enterprise',
        text: 'CRM features in Angular and RESTful APIs in .NET.',
        floor: { year: '2021', label: 'Iso Enterprise' },
      },
      {
        id: 'nucleo',
        period: 'Apr 2021 to Nov 2021',
        title: 'Full Stack Developer',
        company: 'Núcleo de Software e Inovação',
        text: 'Migration of legacy systems to Angular, and APIs with C#, .NET and SQL.',
        floor: { year: '2021', label: 'Núcleo de Software' },
      },
      {
        id: 'simplifica',
        period: 'Jan 2019 to Dec 2020',
        title: 'Front-End Developer, internship',
        company: 'Simplifica',
        text: 'Responsive websites and web applications.',
        floor: { year: '2019', label: 'Simplifica' },
      },
    ],
    educationHeading: 'Education',
    education: [
      'Postgraduate degree in Full Stack Development, PUCRS',
      'Degree in Systems Analysis and Development, Universidade Estácio',
    ],
  },
  code: {
    heading: 'Code you can read',
    featured: {
      name: 'Sales API',
      text: 'A technical challenge built on a provided template. The domain calculates discounts and totals, and never accepts them from the client.',
      stack: '.NET 8, C#, DDD, EF Core, PostgreSQL, Docker, unit tests',
      url: 'https://github.com/romanostd/mouts-backend-challenge',
      snippetCaption: 'The discount rule, in QuantityDiscountPolicy.cs',
    },
    projects: [
      {
        name: 'Terminator Supplements',
        text: 'A full stack demo store, with automated tests and a pipeline built to deploy to AWS ECS.',
        stack: 'Angular, Docker, Cypress, GitHub Actions, AWS',
        url: 'https://github.com/romanostd/TerminatorSuplements',
        image: {
          src: 'img/terminator.webp',
          alt: 'Product list of the Terminator Supplements demo store',
          width: 960,
          height: 509,
        },
      },
      {
        name: 'Vehicle time at points of interest',
        text: 'A technical challenge that calculates how long each vehicle stayed at each point of interest, with filters by plate and date.',
        stack: 'Angular, RxJS, SCSS',
        url: 'https://github.com/romanostd/mobi7-dev-challenge',
        image: {
          src: 'img/vehicle-poi.webp',
          alt: 'Table with vehicle plates, points of interest and total time',
          width: 960,
          height: 505,
        },
      },
      {
        name: 'This website',
        text: 'Two prerendered languages, no tracking, and tests that run before each deploy.',
        stack: 'Angular 22, TypeScript, GitHub Actions',
        url: LINKS.source,
      },
    ],
    open: 'See the code on GitHub',
  },
  skills: {
    heading: 'What I work with',
    groups: [
      { name: 'Back end', items: 'C#, .NET, Entity Framework, REST APIs, SQL Server' },
      { name: 'Front end', items: 'Angular, TypeScript, RxJS, NgRx, Sass' },
      {
        name: 'AI and agents',
        items: 'Claude, Cursor, MCP servers, skills, Spec-Driven Development',
      },
      { name: 'Quality', items: 'SOLID, Clean Architecture, xUnit, Jest, Cypress, SonarQube' },
      { name: 'Delivery', items: 'AWS, Docker, Kubernetes, GitLab CI/CD' },
    ],
  },
  contact: {
    heading: 'Talk to me',
    text: 'In English or Portuguese.',
    message: 'Message me on LinkedIn',
    email: 'Email',
  },
  footer: 'Romano Marcos Stedile, Curitiba, Brazil',
};
