type ProjectLink = {
  label: string
  href: string
}

/** [nome exibido, id do ícone em public/icons (opcional)] */
export type ProjectTech = [name: string, icon?: string]

/** Plataformas em que o projeto existe. */
type ProjectDevice = 'web' | 'app'

export type Project = {
  slug: string
  title: string
  tagline: string
  /** Ícone curto exibido no card e no diálogo. */
  emoji: string
  /** Ano de criação exibido no diálogo. */
  year: number
  /** Categoria curta: E-commerce, Finanças, Jogo... */
  category: string
  /** Plataformas do projeto (gera os selos "Projeto Web"/"Projeto App"). */
  devices: ProjectDevice[]
  featured?: boolean
  badge?: string
  image: string
  /** Fotos extras do diálogo. Sem elas, a capa é repetida. */
  gallery?: string[]
  description: string
  highlights: string[]
  techs: ProjectTech[]
  repos: ProjectLink[]
  demo?: ProjectLink
}

const GITHUB = 'https://github.com/AlanSantos401'

export const PROJECTS: Project[] = [
  {
    slug: 'jogo-da-cobrinha',
    title: 'Jogo da Cobrinha',
    tagline: 'Um clássico repaginado.',
    emoji: '🐍',
    year: 2024,
    category: 'Jogo',
    devices: ['web'],
    featured: true,
    badge: 'Premiado no DevClub',
    image: 'assets/jogo-da-cobrinha.webp',
    gallery: ['assets/jogo-da-cobrinha_1.webp', 'assets/jogo-da-cobrinha_2.webp', 'assets/jogo-da-cobrinha_3.webp', 'assets/jogo-da-cobrinha_4.webp'],
    description:
      'Aplicação web inspirada no clássico Snake dos celulares antigos, desenvolvida com foco em lógica de programação, interatividade e manipulação do DOM — uma experiência divertida e responsiva.',
    highlights: [
      'Controle via teclado e botões no mobile',
      'Sistema de recorde salvo no LocalStorage',
      'Pontuação em tempo real e feedback visual de Game Over',
      'Projeto premiado no DevClub',
    ],
    techs: [
      ['HTML5', 'html5'],
      ['CSS3', 'css'],
      ['JavaScript', 'javascript'],
    ],
    repos: [{ label: 'GitHub Front-end', href: `${GITHUB}/Jogo-Cobrinha` }],
    demo: { label: 'Ver projeto', href: 'https://alansantos401.github.io/Jogo-Cobrinha/' },
  },
  {
    slug: 'primeburguer',
    title: 'PrimeBurguer',
    tagline: 'App de delivery e hamburgueria.',
    emoji: '🍔',
    year: 2025,
    category: 'E-commerce',
    devices: ['web'],
    featured: true,
    image: 'assets/primeburguer.webp',
    gallery: ['assets/primeburguer_1.webp', 'assets/primeburguer_2.webp'],
    description:
      'Sistema web completo para gerenciamento e simulação de pedidos de uma hamburgueria, com front-end e back-end separados para maior organização e escalabilidade.',
    highlights: [
      'Listagem de produtos por categoria',
      'Carrinho de compras com total calculado automaticamente',
      'Cadastro e edição de produtos com CRUD completo',
      'API própria com Node.js, Express e PostgreSQL',
    ],
    techs: [
      ['React', 'react'],
      ['Vite', 'vite'],
      ['Styled Components', 'styledcomponents'],
      ['Material UI'],
      ['React Router'],
      ['React Hook Form'],
      ['Yup'],
      ['Axios'],
      ['Stripe'],
      ['Node.js', 'nodedotjs'],
      ['Express', 'express'],
      ['Sequelize'],
      ['PostgreSQL', 'postgresql'],
      ['MongoDB', 'mongodb'],
      ['JWT'],
    ],
    repos: [
      { label: 'GitHub Front-end', href: `${GITHUB}/PrimeBurguer-FrontEnd` },
      { label: 'GitHub Back-end', href: `${GITHUB}/PrimeBurguer-BackEnd` },
    ],
  },
  {
    slug: 'devbills',
    title: 'DevBills',
    tagline: 'Gestão financeira Web + Mobile.',
    emoji: '💳',
    year: 2025,
    category: 'Finanças',
    devices: ['web', 'app'],
    featured: true,
    image: 'assets/Devbills.webp',
    description:
      'Plataforma completa de gestão financeira nas versões Web e Mobile, com integração total entre as plataformas: o mesmo backend e banco de dados, com informações sincronizadas em tempo real.',
    highlights: [
      'Autenticação segura com Google Cloud',
      'Sincronização em tempo real entre Web e App',
      'Dashboard com resumo financeiro e gráficos dinâmicos',
      'Cadastro e gerenciamento de receitas e despesas',
    ],
    techs: [
      ['React', 'react'],
      ['React Native', 'react'],
      ['TypeScript', 'typescript'],
      ['Vite', 'vite'],
      ['Expo', 'expo'],
      ['Expo Router'],
      ['NativeWind'],
      ['Tailwind CSS', 'tailwindcss'],
      ['Fastify'],
      ['Prisma', 'prisma'],
      ['MongoDB', 'mongodb'],
      ['JWT'],
      ['Google Cloud Auth'],
      ['Recharts'],
    ],
    repos: [
      { label: 'GitHub Front-end', href: `${GITHUB}/DevBills-Front-end` },
      { label: 'GitHub Mobile', href: `${GITHUB}/DevBills-Mobile` },
      { label: 'GitHub Back-end', href: `${GITHUB}/DevBills-Backend` },
    ],
  },
  {
    slug: 'devcine',
    title: 'DevCine',
    tagline: 'Filmes, séries e animes em um só lugar.',
    emoji: '🎬',
    year: 2025,
    category: 'Entretenimento',
    devices: ['web'],
    featured: true,
    image: 'assets/devcine.webp',
    gallery: ['assets/devcine_1.webp', 'assets/devcine_2.webp', 'assets/devcine_3.webp', 'assets/devcine_4.webp'],
    description:
      'Aplicação web moderna para explorar filmes, séries e animes. Permite pesquisar conteúdos e visualizar informações atualizadas em tempo real através de APIs externas.',
    highlights: [
      'Busca de filmes e séries',
      'Dados atualizados via API externa',
      'Página com destaques',
      'Navegação dinâmica com React Router',
    ],
    techs: [
      ['React', 'react'],
      ['Vite', 'vite'],
      ['JavaScript', 'javascript'],
      ['Styled Components', 'styledcomponents'],
      ['React Router'],
      ['Axios'],
      ['Swiper'],
    ],
    repos: [{ label: 'GitHub Front-end', href: `${GITHUB}/DevCine` }],
    demo: { label: 'Ver projeto', href: 'https://dev-cine-steel.vercel.app/' },
  },
  {
    slug: 'estudando-com-fe',
    title: 'Estudando com Fé',
    tagline: 'Estudos bíblicos com apoio de IA.',
    emoji: '✝️',
    year: 2025,
    category: 'Educação',
    devices: ['web'],
    image: 'assets/estudando_com_fe.webp',
    gallery: ['assets/estudando_com_fe_1.webp', 'assets/estudando_com_fe_2.webp', 'assets/estudando_com_fe_3.webp', 'assets/estudando_com_fe_4.webp'],
    description:
      'Plataforma interativa para o estudo do cristianismo com suporte de Inteligência Artificial. Um agente cristão integrado via automação em n8n responde perguntas e auxilia nos estudos bíblicos.',
    highlights: [
      'Estudo bíblico com navegação simples',
      'Agente cristão com Inteligência Artificial',
      'Quiz interativo',
      'Respostas automáticas via automação n8n',
    ],
    techs: [
      ['React', 'react'],
      ['Vite', 'vite'],
      ['Tailwind CSS', 'tailwindcss'],
      ['JavaScript', 'javascript'],
      ['n8n', 'n8n'],
      ['Lucide React'],
      ['APIs de IA', 'ia'],
    ],
    repos: [{ label: 'GitHub Front-end', href: `${GITHUB}/Estudo-com-Fe` }],
    demo: { label: 'Ver projeto', href: 'https://estudo-com-fe-9byo.vercel.app/' },
  },
  {
    slug: 'automacao-n8n',
    title: 'Automação com n8n',
    tagline: 'Processos automáticos com n8n e IA.',
    emoji: '🤖',
    year: 2025,
    category: 'Automação',
    devices: ['web'],
    image: 'assets/automacao.webp',
    description:
      'Automações desenvolvidas com n8n integrando sistemas web, WhatsApp, APIs externas e agentes inteligentes. Foram criadas para reduzir tarefas manuais, otimizar processos e gerar eficiência operacional.',
    highlights: [
      'Integração com websites via Webhooks',
      'Integração com WhatsApp pela Evolution API',
      'Agentes inteligentes automatizados',
      'Conversão de texto em áudio e geração de relatórios automáticos',
    ],
    techs: [
      ['n8n', 'n8n'],
      ['Docker', 'docker'],
      ['Evolution API'],
      ['PostgreSQL', 'postgresql'],
      ['Redis'],
      ['Webhooks'],
    ],
    repos: [{ label: 'GitHub Front-end', href: `${GITHUB}/Automacao-n8n` }],
    demo: { label: 'Ver projeto', href: 'https://agente-ia-sage.vercel.app/' },
  },
  {
    slug: 'super-mario',
    title: 'Projeto Super Mario',
    tagline: 'Versão Web + Mobile inspirada no clássico.',
    emoji: '🍄',
    year: 2024,
    category: 'Jogo',
    devices: ['web', 'app'],
    image: 'assets/projeto-mario.webp',
    description:
      'Aplicação interativa inspirada no universo clássico do Mario, desenvolvida para Web e Mobile, com interface animada e responsiva em diferentes dispositivos.',
    highlights: [
      'Interface inspirada no universo do Mario',
      'Versões Web e App Mobile',
      'Componentes reutilizáveis',
      'Layout totalmente responsivo',
    ],
    techs: [
      ['HTML5', 'html5'],
      ['CSS3', 'css'],
      ['JavaScript', 'javascript'],
      ['React Native', 'react'],
      ['Expo', 'expo'],
      ['Expo Router'],
      ['TypeScript', 'typescript'],
    ],
    repos: [
      { label: 'GitHub Front-end', href: `${GITHUB}/Projeto-Mario-1` },
      { label: 'GitHub Mobile', href: `${GITHUB}/Super-Mario-Mobile` },
    ],
    demo: { label: 'Ver projeto Web', href: 'https://alansantos401.github.io/Projeto-Mario-1/' },
  },
  {
    slug: 'conversor-de-moedas',
    title: 'Conversor de Moedas',
    tagline: 'Cotações em tempo real, Web + Mobile.',
    emoji: '💱',
    year: 2024,
    category: 'Utilidades',
    devices: ['web', 'app'],
    image: 'assets/conversor-de-moedas.webp',
    description:
      'Aplicação para conversão de moedas em tempo real, disponível nas versões Web e Mobile. Permite converter valores entre diferentes moedas com cotações atualizadas via API.',
    highlights: [
      'Conversão em tempo real',
      'Seleção de moedas com taxas atualizadas via API',
      'Versões Web e App Mobile',
      'Atualização automática das cotações',
    ],
    techs: [
      ['HTML5', 'html5'],
      ['CSS3', 'css'],
      ['JavaScript', 'javascript'],
      ['AwesomeAPI'],
      ['React Native', 'react'],
      ['Expo', 'expo'],
    ],
    repos: [
      { label: 'GitHub Front-end', href: `${GITHUB}/Conversor-Moedas` },
      { label: 'GitHub Mobile', href: `${GITHUB}/Conversor-App` },
    ],
    demo: { label: 'Ver projeto', href: 'https://alansantos401.github.io/Conversor-Moedas/' },
  },
  {
    slug: 'devtempo',
    title: 'DevTempo',
    tagline: 'Previsão do tempo completa, Web + Mobile.',
    emoji: '🌤️',
    year: 2025,
    category: 'Utilidades',
    devices: ['web', 'app'],
    image: 'assets/previsao-do-tempo.webp',
    gallery: ['assets/previsao-do-tempo_1.webp', 'assets/previsao-do-tempo_2.webp', 'assets/previsao-do-tempo_3.webp', 'assets/previsao-do-tempo_4.webp'],
    description:
      'Projeto completo de previsão do tempo para Web e Mobile. Permite pesquisar qualquer cidade do mundo e visualizar informações meteorológicas em tempo real, com loading, erro e estados vazios bem tratados.',
    highlights: [
      'Busca de cidades com navegação dinâmica',
      'Clima atual, previsão horária e estendida',
      'Background dinâmico conforme clima e horário',
      'Tratamento de erros, loading e estados vazios',
    ],
    techs: [
      ['React', 'react'],
      ['TypeScript', 'typescript'],
      ['Vite', 'vite'],
      ['Styled Components', 'styledcomponents'],
      ['Axios'],
      ['OpenWeather API'],
      ['React Native', 'react'],
      ['Expo', 'expo'],
      ['Expo Router'],
      ['Expo Location'],
    ],
    repos: [
      { label: 'GitHub Front-end', href: `${GITHUB}/DevTempo-web` },
      { label: 'GitHub Mobile', href: `${GITHUB}/DevTempo-Mobile` },
    ],
    demo: { label: 'Ver projeto Web', href: 'https://previsao-do-tempo-am2p.vercel.app/' },
  },
  {
    slug: 'portfolio',
    title: 'Portfólio Pessoal',
    tagline: 'Este site: React, TypeScript e Vite.',
    emoji: '💼',
    year: 2026,
    category: 'Portfólio',
    devices: ['web'],
    image: 'assets/Portfolio.webp',
    description:
      'Meu portfólio pessoal, reconstruído do zero com React 19, TypeScript e Vite: visual dark premium, tema claro, animações fluidas e um mascote robótico que acompanha a identidade.',
    highlights: [
      'Design responsivo com tema claro e escuro',
      'Seção "Sobre mim" com janela que abre conforme o scroll',
      'Catálogo de projetos com detalhes e links',
      'Deploy estático compatível com GitHub Pages',
    ],
    techs: [
      ['React 19', 'react'],
      ['TypeScript', 'typescript'],
      ['Vite', 'vite'],
      ['CSS puro', 'css'],
      ['GSAP'],
    ],
    repos: [{ label: 'GitHub do projeto', href: `${GITHUB}/Portfolio` }],
    demo: { label: 'Ver projeto', href: 'https://alansantos401.github.io/Portfolio/' },
  },
]
