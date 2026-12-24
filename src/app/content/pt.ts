import { Content, LINKS } from './content';

export const pt: Content = {
  meta: {
    title: 'Romano Stedile, engenheiro full stack sênior (.NET e Angular)',
    description:
      'Engenheiro full stack sênior e squad leader em Curitiba. ERP para construção civil, .NET, Angular e desenvolvimento com agentes de IA.',
  },
  skip: 'Pular para o conteúdo',
  nav: { results: 'Resultados', career: 'Carreira', code: 'Código', contact: 'Contato' },
  otherLang: { label: 'English', path: '/', lang: 'en' },
  hero: {
    title: 'Crio software para construção civil com .NET e Angular.',
    text: 'Sou Romano Stedile, engenheiro full stack sênior e squad leader na Senior Sistemas, em Curitiba. Tenho mais de 6 anos de experiência e continuo programando todos os dias.',
    drawing:
      'Prédio em que cada andar é uma etapa da minha carreira. Escolha um andar para ler sobre ela.',
  },
  results: {
    heading: 'Resultados na Senior Sistemas',
    items: [
      {
        title: 'Retrabalho de 80% para 10%',
        text: 'Meu squad assumiu um produto instável de outra equipe e cumpriu os prazos. Como squad leader, também elevei a avaliação interna do squad de E para B, com melhora em lead time e eficiência de fluxo.',
      },
      {
        title: 'Vários projetos BIM acima de 300 MB abertos ao mesmo tempo',
        text: 'Trabalhei em um software que gera orçamentos de engenharia civil a partir de modelos BIM 3D, com Angular, C# e Firebase, e liderei a troca do Xbim pelo xeokit, que tornou isso possível.',
      },
      {
        title: '80% a menos em armazenamento',
        text: 'Identifiquei os gargalos na estrutura do banco de dados que geravam o custo.',
      },
      {
        title: 'Módulos do ERP legado em um produto novo',
        text: 'Desenhei e arquitetei módulos de incorporação e apropriação imobiliária e participei da criação de um design system próprio. Trabalhei com Angular da versão 9 à 18.',
      },
      {
        title: 'Agentes de IA na rotina do time',
        text: 'Participei da criação da esteira agêntica: base de conhecimento, harness, skills, servidores MCP e Spec-Driven Development, com Claude e Cursor. Também difundo conhecimento de IA no time.',
      },
    ],
  },
  career: {
    heading: 'Carreira, andar por andar',
    roles: [
      {
        id: 'senior-dev',
        period: 'jun. de 2026 até hoje',
        title: 'Desenvolvedor Full Stack Sênior e Squad Leader',
        company: 'Senior Sistemas',
        text: 'Promovido ao nível sênior enquanto lidero o squad. Definição de produto com PRDs e specs, arquitetura, front-end, back-end, code review e testes.',
        floor: { year: '2026', label: 'Dev sênior' },
      },
      {
        id: 'squad-leader',
        period: 'fev. a jun. de 2026',
        title: 'Desenvolvedor Full Stack e Squad Leader',
        company: 'Senior Sistemas',
        text: 'Prioridades, requisitos, planning e retrospectivas. Orientei novos desenvolvedores e eliminei reuniões e processos que já não ajudavam.',
        floor: { year: '2026', label: 'Squad leader' },
      },
      {
        id: 'full-stack',
        period: 'jan. de 2024 a fev. de 2026',
        title: 'Desenvolvedor Full Stack',
        company: 'Senior Sistemas',
        text: 'ERP para construção civil e orçamentos com BIM, em Angular e C#. SOLID, Clean Architecture, testes unitários, code review e mentoria.',
        floor: { year: '2024', label: 'Senior Sistemas' },
      },
      {
        id: 'eldorado',
        period: 'jun. de 2022 a ago. de 2023',
        title: 'Desenvolvedor de Software',
        company: 'Instituto de Pesquisas Eldorado',
        text: 'Aplicações full stack com Angular e .NET, incluindo projetos para a Dell e para o setor de agronomia.',
        floor: { year: '2022', label: 'Instituto Eldorado' },
      },
      {
        id: 'iso',
        period: 'nov. de 2021 a mai. de 2022',
        title: 'Desenvolvedor Front-End',
        company: 'Iso Enterprise',
        text: 'Funcionalidades de CRM em Angular e APIs RESTful em .NET.',
        floor: { year: '2021', label: 'Iso Enterprise' },
      },
      {
        id: 'nucleo',
        period: 'abr. a nov. de 2021',
        title: 'Desenvolvedor Full Stack',
        company: 'Núcleo de Software e Inovação',
        text: 'Migração de sistemas legados para Angular e APIs com C#, .NET e SQL.',
        floor: { year: '2021', label: 'Núcleo de Software' },
      },
      {
        id: 'simplifica',
        period: 'jan. de 2019 a dez. de 2020',
        title: 'Desenvolvedor Front-End, estágio',
        company: 'Simplifica',
        text: 'Sites responsivos e aplicações web.',
        floor: { year: '2019', label: 'Simplifica' },
      },
    ],
    educationHeading: 'Formação',
    education: [
      'Pós-graduação em Desenvolvimento Full Stack, PUCRS',
      'Graduação em Análise e Desenvolvimento de Sistemas, Universidade Estácio',
    ],
  },
  code: {
    heading: 'Código que você pode ler',
    featured: {
      name: 'API de vendas',
      text: 'Desafio técnico feito sobre um template fornecido. O domínio calcula descontos e totais, e nunca os aceita do cliente.',
      stack: '.NET 8, C#, DDD, EF Core, PostgreSQL, Docker, testes unitários',
      url: 'https://github.com/romanostd/mouts-backend-challenge',
      snippetCaption: 'A regra de desconto, em QuantityDiscountPolicy.cs',
    },
    projects: [
      {
        name: 'Terminator Suplementos',
        text: 'Loja de demonstração full stack, com testes automatizados e uma esteira feita para publicar na AWS ECS.',
        stack: 'Angular, Docker, Cypress, GitHub Actions, AWS',
        url: 'https://github.com/romanostd/TerminatorSuplements',
        image: {
          src: 'img/terminator.webp',
          alt: 'Lista de produtos da loja de demonstração Terminator Suplementos',
          width: 960,
          height: 509,
        },
      },
      {
        name: 'Tempo de veículos em pontos de interesse',
        text: 'Desafio técnico que calcula quanto tempo cada veículo ficou em cada ponto de interesse, com filtros por placa e data.',
        stack: 'Angular, RxJS, SCSS',
        url: 'https://github.com/romanostd/mobi7-dev-challenge',
        image: {
          src: 'img/vehicle-poi.webp',
          alt: 'Tabela com placas, pontos de interesse e tempo total',
          width: 960,
          height: 505,
        },
      },
      {
        name: 'Este site',
        text: 'Dois idiomas pré-renderizados, sem rastreamento, e testes que rodam antes de cada publicação.',
        stack: 'Angular 22, TypeScript, GitHub Actions',
        url: LINKS.source,
      },
    ],
    open: 'Ver o código no GitHub',
  },
  skills: {
    heading: 'Com o que eu trabalho',
    groups: [
      { name: 'Back-end', items: 'C#, .NET, Entity Framework, APIs REST, SQL Server' },
      { name: 'Front-end', items: 'Angular, TypeScript, RxJS, NgRx, Sass' },
      {
        name: 'IA e agentes',
        items: 'Claude, Cursor, servidores MCP, skills, Spec-Driven Development',
      },
      { name: 'Qualidade', items: 'SOLID, Clean Architecture, xUnit, Jest, Cypress, SonarQube' },
      { name: 'Entrega', items: 'AWS, Docker, Kubernetes, GitLab CI/CD' },
    ],
  },
  contact: {
    heading: 'Fale comigo',
    text: 'Em português ou inglês.',
    message: 'Mandar mensagem no LinkedIn',
    email: 'E-mail',
  },
  footer: 'Romano Marcos Stedile, Curitiba, Brasil',
};
