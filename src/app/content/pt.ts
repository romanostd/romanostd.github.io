import { Content } from './content';

export const pt: Content = {
  meta: {
    title: 'Romano Stedile, engenheiro full stack sênior (.NET e Angular)',
    description:
      'Engenheiro full stack sênior e squad leader. .NET, C#, Angular e agentes de IA (MCP, skills, harness) em ERP, CRM, SaaS e aplicações web.',
  },
  skip: 'Pular para o conteúdo',
  nav: { strengths: 'O que faço', projects: 'Projetos', career: 'Carreira', contact: 'Contato' },
  otherLang: { label: 'English', path: '/', lang: 'en' },
  hero: {
    title: 'Deixo sistemas de negócio complicados simples de usar.',
    text: 'Sou Romano Stedile, engenheiro full stack sênior e squad leader. Há mais de 7 anos crio ERP, CRM e aplicações web com .NET e Angular, e hoje levo agentes de IA para dentro do desenvolvimento.',
    scene: [
      { block: 'erp', target: 'full-stack', label: 'ERP' },
      { block: 'bim', target: 'volumetra', label: 'BIM e 3D' },
      { block: 'crm', target: 'iso', label: 'CRM' },
      { block: 'agents', target: 'strengths', label: 'IA' },
      { block: 'store', target: 'store', label: 'E-commerce' },
    ],
  },
  strengths: {
    heading: 'O que eu faço por um time',
    items: [
      {
        title: 'Coloco a IA para trabalhar de verdade',
        text: 'Implementei o desenvolvimento com agentes de IA no meu time: ferramentas, skills, harness e servidores MCP. Também identifiquei os gargalos que travavam o time nesse novo jeito de trabalhar e trouxe as soluções.',
      },
      {
        title: 'Transformo sistema antigo em produto novo',
        text: 'Levo para tecnologias atuais sistemas que a empresa usa todos os dias, sem perder as regras do negócio. Fiz isso com módulos de ERP e com aplicações legadas.',
      },
      {
        title: 'Organizo o caminho até a entrega',
        text: 'Como squad leader, junto negócio e tecnologia: defino prioridades, desenho a arquitetura e formo quem está chegando. Em um produto que assumimos de outra equipe, o retrabalho caiu de 80% para 10%.',
      },
    ],
  },
  projects: {
    heading: 'Projetos',
    items: [
      {
        id: 'volumetra',
        title: 'Volumetra',
        text: 'Clique numa parede em 3D e veja quanto ela mede e quanto custa. Abre modelos de construção no navegador, confere as medidas que vieram no arquivo e monta o orçamento. É o meu projeto mais recente.',
        stack: '.NET 11, C#, PostgreSQL, Angular 22, Three.js, OpenTelemetry, Docker, Playwright, GitHub Actions',
        image: 'volumetra-pt.webp',
        alt: 'Volumetra com o telhado de uma casa selecionado no 3D e, ao lado, o material e o custo dele',
        code: 'https://github.com/romanostd/volumetra',
        demo: 'https://romanostd.github.io/volumetra/',
        points: [
          {
            title: 'Medida errada não entra na conta',
            text: 'Os arquivos trazem valores repetidos e até impossíveis. O sistema compara cada um com as dimensões da peça, recusa o que não bate e mostra o motivo.',
          },
          {
            title: 'Uma queda não perde o envio',
            text: 'O arquivo e o pedido são gravados juntos, e a fila fica no próprio Postgres. Se a API cair no meio da leitura, a próxima instância recomeça sozinha.',
          },
          {
            title: '3D leve até sem placa de vídeo',
            text: 'O desenho só é refeito quando algo muda. Nesse cenário, a resposta ao clique no prédio de exemplo caiu de 412 ms para 14 ms.',
          },
          {
            title: 'Limites claros entre as partes',
            text: 'Um monólito modular em que um teste impede dependências fora do desenho. Cada decisão importante está registrada, com o que foi descartado.',
          },
        ],
      },
      {
        id: 'orbita',
        title: 'Órbita',
        text: 'Um app para cuidar de dieta, dinheiro, tarefas e treinos em um só lugar. A demonstração abre com dados fictícios, é só entrar e mexer.',
        stack: 'JavaScript sem dependências, testes unitários, GitHub Actions',
        image: 'orbita.webp',
        alt: 'Tela inicial do Órbita, com os módulos de dieta, finanças, tarefas e treinos',
        code: 'https://github.com/romanostd/orbita',
        demo: 'https://romanostd.github.io/orbita/',
      },
    ],
    others: {
      heading: 'Outros projetos',
      items: [
        {
          id: 'sales',
          title: 'API de vendas',
          text: 'Registra vendas e aplica o desconto certo conforme a quantidade, sem deixar que alguém mude o valor por fora. Desafio técnico.',
          stack: '.NET 8, C#, DDD, EF Core, PostgreSQL, Docker, testes unitários',
          image: 'sales.svg',
          alt: '',
          code: 'https://github.com/romanostd/mouts-backend-challenge',
        },
        {
          id: 'store',
          title: 'Terminator Suplementos',
          text: 'Loja virtual de suplementos, da vitrine ao carrinho, com testes automatizados. Projeto de demonstração.',
          stack: 'Angular, Docker, Cypress, GitHub Actions, AWS',
          image: 'store.svg',
          alt: '',
          code: 'https://github.com/romanostd/TerminatorSuplements',
        },
        {
          id: 'vehicles',
          title: 'Tempo de veículos em pontos de interesse',
          text: 'Mostra quanto tempo cada veículo de uma frota ficou parado em cada lugar, com filtros por placa e data. Desafio técnico.',
          stack: 'Angular, RxJS, SCSS',
          image: 'vehicles.svg',
          alt: '',
          code: 'https://github.com/romanostd/mobi7-dev-challenge',
        },
      ],
    },
    code: 'Ver o código',
    demo: 'Abrir a demonstração',
  },
  career: {
    heading: 'Carreira',
    roles: [
      {
        id: 'senior-dev',
        period: 'jun. de 2026 até hoje',
        title: 'Desenvolvedor Full Stack Sênior e Squad Leader',
        company: 'Senior Sistemas',
        text: 'Implementação do desenvolvimento com agentes de IA no time: skills, harness, servidores MCP e base de conhecimento. Definição de produto com PRDs e specs, arquitetura e code review.',
      },
      {
        id: 'squad-leader',
        period: 'fev. a jun. de 2026',
        title: 'Desenvolvedor Full Stack e Squad Leader',
        company: 'Senior Sistemas',
        text: 'Prioridades, requisitos, planning e retrospectivas. Formei novos desenvolvedores e eliminei reuniões e processos que já não ajudavam.',
      },
      {
        id: 'full-stack',
        period: 'jan. de 2024 a fev. de 2026',
        title: 'Desenvolvedor Full Stack',
        company: 'Senior Sistemas',
        text: 'ERP para construção civil e software que gera o orçamento da obra a partir do modelo 3D. Corrigi gargalos no banco de dados e o custo de armazenamento caiu 80%.',
      },
      {
        id: 'eldorado',
        period: 'jun. de 2022 a ago. de 2023',
        title: 'Desenvolvedor de Software',
        company: 'Instituto de Pesquisas Eldorado',
        text: 'Aplicações full stack com Angular e .NET, incluindo projetos para a Dell e para o setor de agronomia.',
      },
      {
        id: 'iso',
        period: 'nov. de 2021 a mai. de 2022',
        title: 'Desenvolvedor Front-End',
        company: 'Iso Enterprise',
        text: 'Funcionalidades de CRM em Angular e APIs RESTful em .NET.',
      },
      {
        id: 'nucleo',
        period: 'abr. a nov. de 2021',
        title: 'Desenvolvedor Full Stack',
        company: 'Núcleo de Software e Inovação',
        text: 'Migração de sistemas legados para Angular e APIs com C#, .NET e SQL.',
      },
      {
        id: 'simplifica',
        period: 'jan. de 2019 a dez. de 2020',
        title: 'Desenvolvedor Front-End, estágio',
        company: 'Simplifica',
        text: 'Sites responsivos e aplicações web.',
      },
    ],
    educationHeading: 'Formação',
    education: [
      'Pós-graduação em Desenvolvimento Full Stack, PUCRS',
      'Graduação em Análise e Desenvolvimento de Sistemas, Universidade Estácio',
    ],
  },
  skills: {
    heading: 'Com o que eu trabalho',
    groups: [
      { name: 'Sistemas', items: 'ERP, CRM, SaaS, BIM, gestão imobiliária, aplicações web' },
      { name: 'Back end', items: 'C#, .NET, Entity Framework, APIs REST, SQL Server' },
      { name: 'Front end', items: 'Angular, TypeScript, RxJS, NgRx, Sass' },
      { name: 'IA e agentes', items: 'Agentes de IA, harness, skills, servidores MCP, Spec-Driven Development, Cursor, Claude' },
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
  footer: { name: 'Romano Marcos Stedile', source: 'Código deste site' },
};
