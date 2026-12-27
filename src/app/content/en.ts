import { Content } from './content';

export const en: Content = {
  meta: {
    title: 'Romano Stedile, senior full stack engineer (.NET and Angular)',
    description:
      'Senior full stack engineer and squad leader. .NET, C#, Angular and AI agents (MCP, skills, harness) for ERP, CRM, SaaS and web applications.',
  },
  skip: 'Skip to content',
  nav: { strengths: 'What I do', projects: 'Projects', career: 'Career', contact: 'Contact' },
  otherLang: { label: 'Português', path: '/pt', lang: 'pt' },
  hero: {
    title: 'I make complicated business systems simple to use.',
    text: 'I am Romano Stedile, a senior full stack engineer and squad leader. For more than 7 years I have built ERP, CRM and web applications with .NET and Angular, and today I bring AI agents into development.',
    scene: [
      { block: 'erp', target: 'full-stack', label: 'ERP' },
      { block: 'bim', target: 'volumetra', label: 'BIM and 3D' },
      { block: 'crm', target: 'iso', label: 'CRM' },
      { block: 'agents', target: 'strengths', label: 'AI' },
      { block: 'store', target: 'store', label: 'E-commerce' },
    ],
  },
  strengths: {
    heading: 'What I do for a team',
    items: [
      {
        title: 'I put AI to real work',
        text: 'I implemented development with AI agents in my team: tools, skills, harness and MCP servers. I also found the bottlenecks that held the team back in this new way of working, and brought the solutions.',
      },
      {
        title: 'I turn old systems into new products',
        text: 'I move systems that companies use every day to current technology, without losing the business rules. I have done it with ERP modules and with legacy applications.',
      },
      {
        title: 'I clear the way to delivery',
        text: 'As a squad leader, I connect business and technology: I set priorities, design the architecture and train newcomers. On a product we took over from another team, rework dropped from 80% to 10%.',
      },
    ],
  },
  projects: {
    heading: 'Projects',
    items: [
      {
        id: 'volumetra',
        title: 'Volumetra',
        text: 'Click a wall in 3D and see how much it measures and how much it costs. It opens building models in the browser, checks the measurements that came in the file and puts the budget together. It is my most recent project.',
        stack: '.NET 11, C#, PostgreSQL, Angular 22, Three.js, OpenTelemetry, Docker, Playwright, GitHub Actions',
        image: 'volumetra-en.webp',
        alt: 'Volumetra with the roof of a house selected in 3D and its material and cost beside it',
        code: 'https://github.com/romanostd/volumetra',
        demo: 'https://romanostd.github.io/volumetra/',
        points: [
          {
            title: 'Wrong measurements stay out',
            text: 'The files bring repeated and even impossible values. The system compares each one with the size of the piece, rejects what does not match and shows why.',
          },
          {
            title: 'A crash does not lose an upload',
            text: 'The file and the request are saved together, and the queue lives in Postgres itself. If the API goes down while reading, the next instance starts again on its own.',
          },
          {
            title: 'Light 3D, even without a graphics card',
            text: 'The scene is drawn again only when something changes. In that setup, the response to a click on the sample building went from 412 ms to 14 ms.',
          },
          {
            title: 'Clear boundaries between the parts',
            text: 'A modular monolith where a test blocks dependencies outside the design. Every important decision is on record, with the options that were ruled out.',
          },
        ],
      },
      {
        id: 'orbita',
        title: 'Órbita',
        text: 'One app to look after diet, money, tasks and workouts. The demo opens with sample data, so you can just go in and try it.',
        stack: 'JavaScript with no dependencies, unit tests, GitHub Actions',
        image: 'orbita.webp',
        alt: 'Órbita home screen, with the diet, finance, tasks and workout modules',
        code: 'https://github.com/romanostd/orbita',
        demo: 'https://romanostd.github.io/orbita/',
      },
    ],
    others: {
      heading: 'Other projects',
      items: [
        {
          id: 'sales',
          title: 'Sales API',
          text: 'Records sales and applies the right discount for the quantity, so nobody can change the price from outside. Technical challenge.',
          stack: '.NET 8, C#, DDD, EF Core, PostgreSQL, Docker, unit tests',
          image: 'sales.svg',
          alt: '',
          code: 'https://github.com/romanostd/mouts-backend-challenge',
        },
        {
          id: 'store',
          title: 'Terminator Supplements',
          text: 'An online supplement store, from the shelf to the cart, with automated tests. Demo project.',
          stack: 'Angular, Docker, Cypress, GitHub Actions, AWS',
          image: 'store.svg',
          alt: '',
          code: 'https://github.com/romanostd/TerminatorSuplements',
        },
        {
          id: 'vehicles',
          title: 'Vehicle time at points of interest',
          text: 'Shows how long each vehicle in a fleet stayed at each place, with filters by plate and date. Technical challenge.',
          stack: 'Angular, RxJS, SCSS',
          image: 'vehicles.svg',
          alt: '',
          code: 'https://github.com/romanostd/mobi7-dev-challenge',
        },
      ],
    },
    code: 'See the code',
    demo: 'Open the demo',
  },
  career: {
    heading: 'Career',
    roles: [
      {
        id: 'senior-dev',
        period: 'Jun 2026 to now',
        title: 'Senior Full Stack Developer and Squad Leader',
        company: 'Senior Sistemas',
        text: 'Implementation of development with AI agents in the team: skills, harness, MCP servers and knowledge base. Product definition with PRDs and specs, architecture and code review.',
      },
      {
        id: 'squad-leader',
        period: 'Feb 2026 to Jun 2026',
        title: 'Full Stack Developer and Squad Leader',
        company: 'Senior Sistemas',
        text: 'Priorities, requirements, planning and retrospectives. I trained new developers and removed meetings and processes that no longer helped.',
      },
      {
        id: 'full-stack',
        period: 'Jan 2024 to Feb 2026',
        title: 'Full Stack Developer',
        company: 'Senior Sistemas',
        text: 'ERP for construction, and software that creates the budget of a building from its 3D model. I fixed bottlenecks in the database and storage costs fell by 80%.',
      },
      {
        id: 'eldorado',
        period: 'Jun 2022 to Aug 2023',
        title: 'Software Developer',
        company: 'Eldorado Research Institute',
        text: 'Full stack applications with Angular and .NET, including projects for Dell and for the agronomy sector.',
      },
      {
        id: 'iso',
        period: 'Nov 2021 to May 2022',
        title: 'Front-End Developer',
        company: 'Iso Enterprise',
        text: 'CRM features in Angular and RESTful APIs in .NET.',
      },
      {
        id: 'nucleo',
        period: 'Apr 2021 to Nov 2021',
        title: 'Full Stack Developer',
        company: 'Núcleo de Software e Inovação',
        text: 'Migration of legacy systems to Angular, and APIs with C#, .NET and SQL.',
      },
      {
        id: 'simplifica',
        period: 'Jan 2019 to Dec 2020',
        title: 'Front-End Developer, internship',
        company: 'Simplifica',
        text: 'Responsive websites and web applications.',
      },
    ],
    educationHeading: 'Education',
    education: [
      'Postgraduate degree in Full Stack Development, PUCRS',
      'Degree in Systems Analysis and Development, Universidade Estácio',
    ],
  },
  skills: {
    heading: 'What I work with',
    groups: [
      { name: 'Systems', items: 'ERP, CRM, SaaS, BIM, real estate management, web applications' },
      { name: 'Back end', items: 'C#, .NET, Entity Framework, REST APIs, SQL Server' },
      { name: 'Front end', items: 'Angular, TypeScript, RxJS, NgRx, Sass' },
      { name: 'AI and agents', items: 'AI agents, harness, skills, MCP servers, Spec-Driven Development, Cursor, Claude' },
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
  footer: { name: 'Romano Marcos Stedile', source: 'Code of this website' },
};
