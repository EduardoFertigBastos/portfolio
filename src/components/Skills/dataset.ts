import { BsBraces, BsHddNetwork, BsSpeedometer2, BsStars } from 'react-icons/bs';

const frontendStack = ['React', 'Next.js', 'TypeScript', 'JavaScript'];
const backendStack = ['Node.js', 'NestJS', 'PostgreSQL', 'Prisma', 'AWS S3', 'Docker'];

const dataset = {
  en: {
    title: 'Skills',
    subtitle: 'Technologies and engineering practices I work with',
    skills: [
      {
        id: 'frontend',
        title: 'E-commerce Frontend Engineering',
        subtitle: 'React, Next.js, and TypeScript',
        icon: BsBraces,
        list: [
          ...frontendStack,
          'Server-side rendering (SSR)',
          'Internationalization (i18n)',
          'Responsive interfaces with HTML, CSS, and Tailwind CSS',
        ],
      },
      {
        id: 'architecture',
        title: 'Architecture & Web Performance',
        subtitle: 'Shared systems and user experience',
        icon: BsSpeedometer2,
        list: [
          'Design systems and reusable components',
          'Frontend monorepos',
          'Core Web Vitals (LCP, INP, CLS) and Lighthouse audits',
          'Web accessibility (WCAG)',
          'Technical SEO',
          'A/B testing',
        ],
      },
      {
        id: 'backend',
        title: 'Backend & Production Reliability',
        subtitle: 'APIs, automated tests, and production operations',
        icon: BsHddNetwork,
        list: [
          ...backendStack,
          'REST APIs and microservices',
          'Unit and end-to-end testing (Jest)',
          'CI/CD with GitHub Actions',
          'Observability and incident response (Datadog, PagerDuty)',
        ],
      },
      {
        id: 'ai',
        title: 'AI-Assisted Engineering',
        subtitle: 'Agents and development workflows',
        icon: BsStars,
        list: [
          'AI-assisted development with Cursor and Grok Bot',
          'Specialized agents and reusable skills',
          'Multi-agent orchestration',
          'Context engineering',
          'Model Context Protocol (MCP) integrations',
          'OpenAI API and LLM integration',
        ],
      },
    ],
  },
  pt: {
    title: 'Habilidades',
    subtitle: 'Tecnologias e práticas de engenharia que uso',
    skills: [
      {
        id: 'frontend',
        title: 'Front-end para e-commerce',
        subtitle: 'React, Next.js e TypeScript',
        icon: BsBraces,
        list: [
          ...frontendStack,
          'Renderização no servidor (SSR)',
          'Internacionalização (i18n)',
          'Interfaces responsivas com HTML, CSS e Tailwind CSS',
        ],
      },
      {
        id: 'architecture',
        title: 'Arquitetura e Performance Web',
        subtitle: 'Sistemas compartilhados e experiência do usuário',
        icon: BsSpeedometer2,
        list: [
          'Design systems e componentes reutilizáveis',
          'Monorepos de front-end',
          'Core Web Vitals (LCP, INP, CLS) e auditorias com Lighthouse',
          'Acessibilidade web (WCAG)',
          'SEO técnico',
          'Testes A/B',
        ],
      },
      {
        id: 'backend',
        title: 'Back-end e Confiabilidade',
        subtitle: 'APIs, testes automatizados e operação em produção',
        icon: BsHddNetwork,
        list: [
          ...backendStack,
          'APIs REST e microsserviços',
          'Testes unitários e de ponta a ponta (Jest)',
          'CI/CD com GitHub Actions',
          'Observabilidade e resposta a incidentes (Datadog, PagerDuty)',
        ],
      },
      {
        id: 'ai',
        title: 'Engenharia Assistida por IA',
        subtitle: 'Agentes e fluxos de desenvolvimento',
        icon: BsStars,
        list: [
          'Desenvolvimento assistido por IA com Cursor e Grok Bot',
          'Agentes especializados e habilidades reutilizáveis',
          'Orquestração de múltiplos agentes',
          'Engenharia de contexto',
          'Integrações via Model Context Protocol (MCP)',
          'API da OpenAI e integração de LLMs',
        ],
      },
    ],
  },
};

export default dataset;
