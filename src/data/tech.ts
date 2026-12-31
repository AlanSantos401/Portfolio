export type Tech = {
  id: string
  name: string
  /** Cor da marca, usada no brilho sutil do tile. */
  tint: string
}

/**
 * Ferramentas e linguagens do stack atual (herdadas do portfólio anterior).
 * A ordem inicial é a que aparece no primeiro carregamento da home.
 */
export const TECH_STACK: Tech[] = [
  { id: 'react', name: 'React', tint: '#61DAFB' },
  { id: 'typescript', name: 'TypeScript', tint: '#3178C6' },
  { id: 'nodedotjs', name: 'Node.js', tint: '#5FA04E' },
  { id: 'tailwindcss', name: 'Tailwind CSS', tint: '#38BDF8' },
  { id: 'mongodb', name: 'MongoDB', tint: '#47A248' },
  { id: 'postgresql', name: 'PostgreSQL', tint: '#4169E1' },
  { id: 'docker', name: 'Docker', tint: '#2496ED' },

  { id: 'javascript', name: 'JavaScript', tint: '#F7DF1E' },
  { id: 'html5', name: 'HTML5', tint: '#E34F26' },
  { id: 'css', name: 'CSS3', tint: '#1572B6' },
  { id: 'express', name: 'Express', tint: '#E8E8F2' },
  { id: 'prisma', name: 'Prisma', tint: '#8FA3D8' },
  { id: 'firebase', name: 'Firebase', tint: '#FFCA28' },
  { id: 'git', name: 'Git', tint: '#F05032' },
  { id: 'github', name: 'GitHub', tint: '#E8E8F2' },
  { id: 'figma', name: 'Figma', tint: '#F24E1E' },
  { id: 'vite', name: 'Vite', tint: '#646CFF' },
  { id: 'n8n', name: 'n8n', tint: '#EA4B71' },
  { id: 'expo', name: 'Expo', tint: '#E8E8F2' },
  { id: 'styledcomponents', name: 'Styled Components', tint: '#DB7093' },
]

/** Quantidade de tiles visíveis simultaneamente na home. */
export const DOCK_SLOTS = 7

const TECH_NOTES: Record<string, string> = {
  react: 'Interfaces reativas e componentizadas',
  typescript: 'Tipagem estática para código seguro',
  javascript: 'A linguagem base da web moderna',
  html5: 'Estrutura semântica e acessível',
  css: 'Estilização moderna e responsiva',
  tailwindcss: 'Utilitários CSS para UI rápida',
  styledcomponents: 'CSS-in-JS para componentes React',
  vite: 'Build e dev server ultrarrápidos',
  nodedotjs: 'APIs e serviços no back-end',
  express: 'Framework web minimalista para Node.js',
  postgresql: 'Banco relacional robusto e confiável',
  mongodb: 'Banco NoSQL orientado a documentos',
  prisma: 'ORM moderno com tipagem e migrações',
  firebase: 'Autenticação, banco e serviços em tempo real',
  reactnative: 'Apps mobile nativos com JavaScript',
  expo: 'Ecossistema ágil para React Native',
  docker: 'Containers para ambientes reproduzíveis',
  git: 'Controle de versão do dia a dia',
  github: 'Repositórios, colaboração e CI/CD',
  figma: 'Design de interfaces e prototipação',
  n8n: 'Automações e integrações com IA',
  ia: 'Modelos e APIs de inteligência artificial',
  agentes: 'Agentes inteligentes com ferramentas e memória',
  prompt: 'Instruções e contexto para respostas confiáveis',
  reactrouter: 'Navegação entre páginas e rotas no React',
  axios: 'Cliente HTTP para consumir APIs',
  mui: 'Componentes prontos e acessíveis para React',
  reacthookform: 'Formulários performáticos com validação',
  yup: 'Schemas de validação para formulários e APIs',
  swiper: 'Carrosséis e sliders interativos',
  recharts: 'Gráficos e dashboards com React',
  gsap: 'Animações fluidas, timelines e scroll',
  framer: 'Animações e transições para interfaces React',
  threedotjs: 'Experiências 3D com Three.js e React Three Fiber',
  mantine: 'Biblioteca de componentes e hooks para React',
  lucide: 'Ícones leves e consistentes para interfaces',
  phosphoricons: 'Família de ícones flexível para React',
  fastify: 'Framework back-end rápido e focado em performance',
  zod: 'Validação e tipagem de schemas no back-end',
  jwt: 'Autenticação e sessões com JSON Web Tokens',
  bcrypt: 'Hash seguro de senhas e credenciais',
  sequelize: 'ORM SQL com models, migrations e queries',
  stripe: 'Pagamentos online e assinaturas',
  redis: 'Cache e armazenamento em memória',
  webhooks: 'Integrações em tempo real entre serviços',
  evolutionapi: 'Integração com WhatsApp via Evolution API',
  googleauth: 'Login social e autenticação com Google',
  nodemailer: 'Envio de e-mails transacionais',
  multer: 'Upload e manipulação de arquivos no Node.js',
  restapi: 'APIs REST para integração entre sistemas',
  exporouter: 'Navegação file-based para apps Expo',
  reactnavigation: 'Navegação entre telas em React Native',
  nativewind: 'Tailwind CSS aplicado ao React Native',
  exposecurestore: 'Armazenamento seguro de tokens no dispositivo',
  expolocation: 'Geolocalização em apps Expo',
  reanimated: 'Animações nativas de alta performance',
  lottie: 'Animações vetoriais Lottie no mobile',
  rnchartkit: 'Gráficos e dashboards em React Native',
  lucidern: 'Ícones Lucide para React Native',
  googlesignin: 'Login com Google em apps mobile',
  kotlin: 'Desenvolvimento Android nativo com Kotlin',
  claudecode: 'Agente de código com Claude no terminal e IDE',
  opencode: 'Agente de código open source no terminal',
  gemini: 'Assistente e CLI de IA do Google',
}

export type TechCatalogItem = Tech & {
  icon: string
  note: string
}

type TechCategory = {
  id: string
  title: string
  blurb: string
  items: TechCatalogItem[]
}

const CATALOG: Array<Tech & { icon?: string }> = [
  ...TECH_STACK,
  { id: 'reactnative', name: 'React Native', tint: '#61DAFB' },
  { id: 'ia', name: 'APIs de IA', tint: '#B9B2F7', icon: 'ia' },
  { id: 'agentes', name: 'Agentes de IA', tint: '#8D84EA', icon: 'agentes' },
  { id: 'prompt', name: 'Engenharia de Prompt', tint: '#7DD3FC', icon: 'prompt' },

  // Front-end: bibliotecas e ferramentas usadas nos projetos
  { id: 'reactrouter', name: 'React Router', tint: '#CA4245' },
  { id: 'axios', name: 'Axios', tint: '#5A29E4' },
  { id: 'mui', name: 'Material UI', tint: '#007FFF' },
  { id: 'reacthookform', name: 'React Hook Form', tint: '#EC5990' },
  { id: 'yup', name: 'Yup', tint: '#8B5CF6' },
  { id: 'swiper', name: 'Swiper', tint: '#6332F6' },
  { id: 'recharts', name: 'Recharts', tint: '#8884D8' },
  { id: 'gsap', name: 'GSAP', tint: '#88CE02' },
  { id: 'framer', name: 'Framer Motion', tint: '#0055FF' },
  { id: 'threedotjs', name: 'Three.js', tint: '#E8E8F2' },
  { id: 'mantine', name: 'Mantine', tint: '#339AF0' },
  { id: 'lucide', name: 'Lucide React', tint: '#F56565' },
  { id: 'phosphoricons', name: 'Phosphor Icons', tint: '#E8E8F2' },

  // Back-end: APIs, validação, autenticação, pagamentos e integrações
  { id: 'fastify', name: 'Fastify', tint: '#E8E8F2' },
  { id: 'zod', name: 'Zod', tint: '#3E67B1' },
  { id: 'jwt', name: 'JWT', tint: '#D63AFF' },
  { id: 'bcrypt', name: 'Bcrypt', tint: '#F59E0B' },
  { id: 'sequelize', name: 'Sequelize', tint: '#52B0E7' },
  { id: 'stripe', name: 'Stripe', tint: '#635BFF' },
  { id: 'redis', name: 'Redis', tint: '#FF4438' },
  { id: 'webhooks', name: 'Webhooks', tint: '#38BDF8' },
  { id: 'evolutionapi', name: 'Evolution API', tint: '#2EE6A6' },
  { id: 'googleauth', name: 'Google Auth', tint: '#4285F4' },
  { id: 'nodemailer', name: 'Nodemailer', tint: '#22C55E' },
  { id: 'multer', name: 'Multer', tint: '#E8E8F2' },
  { id: 'restapi', name: 'APIs REST', tint: '#4CAF50' },

  // Mobile: React Native, Expo e bibliotecas dos apps
  { id: 'exporouter', name: 'Expo Router', tint: '#E8E8F2' },
  { id: 'reactnavigation', name: 'React Navigation', tint: '#61DAFB' },
  { id: 'nativewind', name: 'NativeWind', tint: '#38BDF8' },
  { id: 'exposecurestore', name: 'Expo SecureStore', tint: '#E8E8F2' },
  { id: 'expolocation', name: 'Expo Location', tint: '#61DAFB' },
  { id: 'reanimated', name: 'Reanimated', tint: '#00C2FF' },
  { id: 'lottie', name: 'Lottie React Native', tint: '#00DDB3' },
  { id: 'rnchartkit', name: 'RN Chart Kit', tint: '#8884D8' },
  { id: 'lucidern', name: 'Lucide React Native', tint: '#F56565' },
  { id: 'googlesignin', name: 'Google Sign-In', tint: '#4285F4' },
  { id: 'kotlin', name: 'Kotlin', tint: '#7F52FF' },

  // IA: agentes de código e assistentes usados no fluxo de desenvolvimento
  { id: 'claudecode', name: 'Claude Code', tint: '#D97757' },
  { id: 'opencode', name: 'OpenCode', tint: '#E8E8F2' },
  { id: 'gemini', name: 'Gemini', tint: '#8E75B2' },
]

const CATEGORY_DEFS = [
  {
    id: 'frontend',
    title: 'Front-end',
    blurb: 'Interfaces modernas, rápidas e acessíveis.',
    ids: [
      'react',
      'typescript',
      'javascript',
      'html5',
      'css',
      'tailwindcss',
      'styledcomponents',
      'vite',
      'reactrouter',
      'axios',
      'mui',
      'reacthookform',
      'yup',
      'swiper',
      'recharts',
      'gsap',
      'framer',
      'threedotjs',
      'mantine',
      'lucide',
      'phosphoricons',
      'figma',
    ],
  },
  {
    id: 'backend',
    title: 'Back-end',
    blurb: 'APIs, bancos de dados, autenticação e deploy.',
    ids: [
      'nodedotjs',
      'express',
      'fastify',
      'postgresql',
      'mongodb',
      'prisma',
      'sequelize',
      'firebase',
      'docker',
      'git',
      'github',
      'zod',
      'jwt',
      'bcrypt',
      'stripe',
      'redis',
      'webhooks',
      'evolutionapi',
      'googleauth',
      'nodemailer',
      'multer',
      'restapi',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    blurb: 'Aplicativos para iOS e Android com uma única base de código.',
    ids: [
      'reactnative',
      'expo',
      'exporouter',
      'reactnavigation',
      'nativewind',
      'tailwindcss',
      'typescript',
      'react',
      'exposecurestore',
      'expolocation',
      'reanimated',
      'lottie',
      'rnchartkit',
      'lucidern',
      'googlesignin',
      'kotlin',
    ],
  },
  {
    id: 'ia',
    title: 'IA',
    blurb: 'Automações, agentes e integrações com inteligência artificial.',
    ids: ['n8n', 'ia', 'agentes', 'prompt', 'claudecode', 'opencode', 'gemini'],
  },
] as const

export const TECH_CATEGORIES: TechCategory[] = CATEGORY_DEFS.map((category) => ({
  id: category.id,
  title: category.title,
  blurb: category.blurb,
  items: category.ids.flatMap((id) => {
    const tech = CATALOG.find((item) => item.id === id)
    if (!tech) return []
    return [
      {
        ...tech,
        icon: tech.icon ?? tech.id,
        note: TECH_NOTES[id] ?? '',
      },
    ]
  }),
}))
