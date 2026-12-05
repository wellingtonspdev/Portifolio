export type Badge = {
  text: string;
  colorClass: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  icon: string;
  imageUrl?: string;
  images?: string[];
  imagePreviews?: { src: string; srcSet: string }[];
  badges: Badge[];
  links: {
    demo?: string;
    github?: string;
    article?: string;
    evidence?: string;
  };
  inDevelopment?: boolean;
};

import dpLogo from '../assets/Define_Pilates/Logo_Define_Pilates_SF.png';
import dpAgenda from '../assets/Define_Pilates/agenda_geral.png';
import dpDash from '../assets/Define_Pilates/dash_admin.png';
import dpHome from '../assets/Define_Pilates/home_aluno.png';
import dpMetricas from '../assets/Define_Pilates/metricas_detalhadas.png';
import dpRelatorio2 from '../assets/Define_Pilates/relatorio2.png';
import dpRelatorios from '../assets/Define_Pilates/relatorios.png';

import ibdnLogin from '../assets/IBDN/screenshots/01-login-portal-ambiental-ibdn.png';
import ibdnDashboard from '../assets/IBDN/screenshots/02-dashboard-admin-ibdn.png';
import ibdnEmpresas from '../assets/IBDN/screenshots/03-empresas-ibdn.png';
import ibdnGerenciarSelos from '../assets/IBDN/screenshots/04-gerenciar-selos-ibdn.png';
import ibdnSolicitacoes from '../assets/IBDN/screenshots/05-validacao-solicitacoes-ibdn.png';
import ibdnRamos from '../assets/IBDN/screenshots/06-ramos-atividade-ibdn.png';
import ibdnSolicitarSelo from '../assets/IBDN/screenshots/07-solicitar-selo-empresa-ibdn.png';
import fatecLogin from '../assets/Reserva_Laboratorios_FATEC/01-login-reserva-laboratorios-fatec.png';
import fatecGrade from '../assets/Reserva_Laboratorios_FATEC/02-grade-reservas-laboratorios.png';
import fatecConfiguracoes from '../assets/Reserva_Laboratorios_FATEC/03-configuracoes-administrativas.png';
import fatecDetalhe from '../assets/Reserva_Laboratorios_FATEC/04-detalhe-reserva-periodos.png';


const previewUrls = import.meta.glob('../assets/previews/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
import previewDimensions from '../assets/previews/dimensions.json';
function preview(name: string) {
  const small = previewUrls[`../assets/previews/${name}-480.webp`];
  const large = previewUrls[`../assets/previews/${name}-960.webp`];
  const widths = previewDimensions[name as keyof typeof previewDimensions];
  const srcSet = widths['480'] === widths['960']
    ? `${large} ${widths['960']}w`
    : `${small} ${widths['480']}w, ${large} ${widths['960']}w`;
  return { src: large, srcSet };
}

export const projectsData: Project[] = [
  {
    id: "vice-cut-ai",
    title: "VICE CUT AI",
    subtitle: "IA aplicada a um pipeline de vídeo",
    description: "Adaptação do PeakCut: roteamento de modelos por tarefa para análise de transcrições, seleção de trechos e apoio à geração de miniaturas.",
    problem: "Análise editorial, ajustes de legendas e visão têm necessidades diferentes.",
    solution: "Implementei roteamento de modelos por finalidade no OpenRouter e testes para verificar a ordem de preferência e a compatibilidade com entradas visuais.",
    icon: "Cpu",
    badges: [
      { text: "Python", colorClass: "border-cyan-800 text-cyan-300" },
      { text: "OpenRouter", colorClass: "border-indigo-800 text-indigo-300" },
      { text: "LLMs", colorClass: "border-emerald-800 text-emerald-300" }
    ],
    links: {
      github: "https://github.com/wellingtonspdev/WSP_CUT",
      evidence: "https://github.com/wellingtonspdev/WSP_CUT/commit/74cc65be8bd7fd3424031d152b7c024167a905f0"
    }
  },
  {
    id: "smart-barber",
    title: "Smart Barber",
    subtitle: "Regras de agendamento e testes de API",
    description: "Corrigi a API para excluir agendamentos cancelados das listas e dos totais padrão, sem apagar os registros, e acrescentei um teste de regressão.",
    problem: "Reservas canceladas apareciam nos totais e consultas padrão.",
    solution: "Ajustei os filtros no repositório Drizzle e no equivalente em memória, preservando consultas por status explícito.",
    icon: "LayoutDashboard",
    badges: [
      { text: "Node.js / TypeScript", colorClass: "border-cyan-800 text-cyan-300" },
      { text: "Drizzle / PostgreSQL", colorClass: "border-indigo-800 text-indigo-300" },
      { text: "REST API", colorClass: "border-emerald-800 text-emerald-300" }
    ],
    links: {
      github: "https://github.com/Proj-Smart-Barber/api",
      evidence: "https://github.com/Proj-Smart-Barber/api/commit/621266bd4d8fad1f2d5b6847cf2ba46fbecbf4e2"
    }
  },
  {
    id: "wsp-finance",
    title: "WSP Finance",
    subtitle: "Projeto autoral de gestão financeira",
    description: "Projeto 100% autoral em desenvolvimento, do qual sou o único desenvolvedor, para apoiar organização financeira, automação de rotinas e comunicação com a contabilidade de pequenos negócios.",
    problem: "Rotinas financeiras e operacionais dependem de informações organizadas, regras consistentes e controle de acesso para que a tomada de decisão seja segura e rastreável.",
    solution: "Desenvolvo backend e frontend com Node.js, TypeScript, Express, Prisma, PostgreSQL e React, aplicando APIs REST, testes e integração com Telegram de forma incremental. Todo o sistema — modelagem, APIs, dashboard e automações — é construído e mantido por mim.",
    icon: "Database",
    badges: [
      { text: "Node.js / TypeScript", colorClass: "border-emerald-800 text-emerald-300" },
      { text: "Express / Prisma / PostgreSQL", colorClass: "border-blue-800 text-blue-300" }
    ],
    links: { github: "https://github.com/wellingtonspdev/WSP-Finance" },
    inDevelopment: true,
  },
  {
    id: "portfolio-profissional",
    title: "Portfólio Profissional",
    subtitle: "Projeto autoral de apresentação técnica e carreira",
    description: "Aplicação pública criada para transformar projetos, experiência, formação e pesquisa em cases técnicos navegáveis, bilíngues e prontos para avaliação por recrutadores.",
    problem: "Uma lista de tecnologias não demonstra, por si só, como decisões de produto, interface, acessibilidade, descoberta e entrega se conectam em uma aplicação real.",
    solution: "Construí um portfólio em React e TypeScript com cases detalhados, experiência responsiva, SEO e conteúdo acessível sem depender de efeitos 3D. Automatizei a publicação na Vercel, com o domínio próprio e deploy único de produção.",
    icon: "Cpu",
    badges: [
      { text: "React / TypeScript", colorClass: "border-cyan-800 text-cyan-300" },
      { text: "Three.js / Framer Motion", colorClass: "border-indigo-800 text-indigo-300" },
      { text: "SEO / i18n / CI-CD", colorClass: "border-emerald-800 text-emerald-300" }
    ],
    links: {
      github: "https://github.com/wellingtonspdev/Portifolio"
    }
  },
  {
    id: "reserva-laboratorios-fatec",
    title: "Reserva de Laboratórios FATEC",
    subtitle: "Modernização de sistema legado em PHP",
    description: "Durante o estágio, mapeei o fluxo de reservas, documentei melhorias e ajudei a validar e preparar a versão pública do sistema legado da FATEC Itaquera.",
    problem: "O sistema original funcionava, mas a interface era pouco intuitiva, presa ao desktop e difícil para consultas frequentes de professores, estudantes e administradores. A visualização de disponibilidade, salas, horários e configurações exigia mais esforço do que a rotina da instituição permitia.",
    solution: "A equipe modernizou de forma incremental uma adaptação do ClassroomBookings em PHP e CodeIgniter, sem reescrever as regras de reserva. Colaborei na validação das telas e fluxos e na documentação da entrega.",
    icon: "LayoutDashboard",
    images: [fatecLogin, fatecGrade, fatecConfiguracoes, fatecDetalhe],
    imagePreviews: ['fatecLogin', 'fatecGrade', 'fatecConfiguracoes', 'fatecDetalhe'].map(preview),
    badges: [
      { text: "PHP / CodeIgniter", colorClass: "border-indigo-800 text-indigo-400" },
      { text: "MySQL / Docker", colorClass: "border-blue-800 text-blue-400" },
      { text: "UX / UI", colorClass: "border-cyan-800 text-cyan-400" }
    ],
    links: {
      github: "https://github.com/wellingtonspdev/reserva-laboratorios-fatec"
    }
  },
  {
    id: "define-pilates",
    title: "Define Pilates SaaS",
    subtitle: "Projeto acadêmico de gestão para estúdios de Pilates",
    description: "Projeto interdisciplinar acadêmico para organizar agenda, alunos, informações financeiras, relatórios e fluxos administrativos de estúdios de Pilates.",
    problem: "A fragmentação administrativa e a dependência de controles manuais geravam gargalos comerciais, risco de overbooking e dificuldade para acompanhar a operação do estúdio.",
    solution: "Como Tech Lead acadêmico, ajudei a organizar as entregas e validar a integração entre Django e React. Usei IA para apoiar a análise e a implementação, com revisão humana e validação dos fluxos.",
    imageUrl: "https://storage.googleapis.com/portfolio-assets-prod-wsp/assets/Define_Pilates/dash_admin.png",
    images: [dpLogo, dpDash, dpAgenda, dpHome, dpMetricas, dpRelatorio2, dpRelatorios],
    imagePreviews: [{ src: dpLogo, srcSet: '' }, ...['dpDash', 'dpAgenda', 'dpHome', 'dpMetricas', 'dpRelatorio2', 'dpRelatorios'].map(preview)],
    icon: "LayoutDashboard",
    badges: [
      { text: "Full Stack / QA", colorClass: "border-blue-800 text-blue-400" },
      { text: "Django / React", colorClass: "border-indigo-800 text-indigo-400" }
    ],
    links: {
      demo: "https://pi-3-semestre.github.io/Demo-Define-Pilates/",
      github: "https://github.com/PI-3-Semestre/projeto-estudio-pilates.git"
    }
  },
  {
    id: "ibdn-plataforma",
    title: "Plataforma Ambiental IBDN",
    subtitle: "Projeto acadêmico de digitalização ambiental",
    description: "Projeto de equipe para digitalizar processos de certificação ambiental. Contribuí na padronização das interfaces, na integração do frontend e na documentação da demonstração.",
    problem: "Processos manuais e em papel atrasavam a emissão de selos ecológicos e limitavam a transparência das certificações ambientais do Instituto.",
    solution: "A equipe construiu fluxos de autenticação, controle de acesso e solicitação de selos. Trabalhei especificamente na interface, na sua integração com a aplicação e na documentação para quem fosse testar a demonstração.",
    icon: "Leaf",
    images: [
      ibdnLogin,
      ibdnDashboard,
      ibdnEmpresas,
      ibdnGerenciarSelos,
      ibdnSolicitacoes,
      ibdnRamos,
      ibdnSolicitarSelo
    ],
    imagePreviews: ['ibdnLogin', 'ibdnDashboard', 'ibdnEmpresas', 'ibdnGerenciarSelos', 'ibdnSolicitacoes', 'ibdnRamos', 'ibdnSolicitarSelo'].map(preview),
    badges: [
      { text: "React", colorClass: "border-green-800 text-green-400" },
      { text: "Frontend / API", colorClass: "border-indigo-800 text-indigo-400" }
    ],
    links: {
      demo: "https://wellingtonspdev.github.io/IBDN-Demo/",
      github: "https://github.com/DSM2SEM2025/IBDN.git"
    }
  },
  {
    id: "cnpq-research",
    title: "Pesquisa CNPq / Iniciação Científica",
    subtitle: "Pesquisa aplicada · dados experimentais · Speckle · algoritmos de busca",
    description: "Participei de uma pesquisa aplicada à caracterização de amostras de solo com metodologia Speckle e busca inteligente, abrangendo experimentos em laboratório, coleta de dados, modelagem computacional e algoritmos de classificação.",
    problem: "Métodos laboratoriais tradicionais podem tornar a análise de solo lenta e custosa. O desafio da pesquisa foi explorar uma abordagem computacional para organizar assinaturas ópticas e apoiar a distinção qualitativa de perfis de solo.",
    solution: "Minha contribuição envolveu participação em experimentos em laboratório, coleta e organização de dados experimentais, modelagem de banco de dados relacional para os dados científicos, implementação de Greedy Best-First Search para classificação, e apresentação dos resultados em 2 simpósios científicos.",
    icon: "Microscope",
    badges: [
      { text: "CNPq / FATEC", colorClass: "border-amber-800 text-amber-400" },
      { text: "Greedy BFS", colorClass: "border-green-800 text-green-400" }
    ],
    links: {},
  }
];
