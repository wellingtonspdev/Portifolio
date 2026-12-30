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

import vice_cut_ai_1 from '../assets/case-diagrams/vice-cut-ai-1.svg';
import vice_cut_ai_2 from '../assets/case-diagrams/vice-cut-ai-2.svg';
import smart_barber_1 from '../assets/case-diagrams/smart-barber-1.svg';
import smart_barber_2 from '../assets/case-diagrams/smart-barber-2.svg';
import wsp_finance_1 from '../assets/case-diagrams/wsp-finance-1.svg';
import wsp_finance_2 from '../assets/case-diagrams/wsp-finance-2.svg';
import portfolio_profissional_1 from '../assets/case-diagrams/portfolio-profissional-1.svg';
import portfolio_profissional_2 from '../assets/case-diagrams/portfolio-profissional-2.svg';
import cnpq_research_1 from '../assets/case-diagrams/cnpq-research-1.svg';
import cnpq_research_2 from '../assets/case-diagrams/cnpq-research-2.svg';
import carteirinha_digital_1 from '../assets/case-diagrams/carteirinha-digital-1.svg';
import carteirinha_digital_2 from '../assets/case-diagrams/carteirinha-digital-2.svg';
import toolloop_1 from '../assets/case-diagrams/toolloop-1.svg';
import toolloop_2 from '../assets/case-diagrams/toolloop-2.svg';
import toolloop_3 from '../assets/case-diagrams/toolloop-3.svg';
import biblioflow_1 from '../assets/case-diagrams/biblioflow-1.svg';
import biblioflow_2 from '../assets/case-diagrams/biblioflow-2.svg';

import vicePainel from '../assets/case-diagrams/vice-cut-painel.webp';
import viceCalendar from '../assets/case-diagrams/vice-cut-calendario.webp';
import carteiraAluno from '../assets/case-diagrams/carteirinha-aluno.png';
import carteiraFuncionario from '../assets/case-diagrams/carteirinha-funcionario.png';
import biblioflowVisitor from '../assets/case-diagrams/biblioflow-visitor.png';
import biblioflowManager from '../assets/case-diagrams/biblioflow-manager.png';
export const projectsData: Project[] = [
  {"subtitle": "Estágio institucional · módulo de funcionários", "description": "Segundo estágio na Fatec Itaquera, de setembro à segunda semana de dezembro de 2026. Atuei na idealização, desenvolvimento e controle de qualidade de novas funcionalidades, incluindo o módulo de funcionários.", "problem": "O sistema precisava atender funcionários além de alunos, preservar regras distintas de cada público e evoluir fluxos institucionais com consistência.", "solution": "Colaborei na evolução da API REST em NestJS, TypeScript, Prisma e PostgreSQL, dos portais e das regras de carteirinha. Participei da documentação e validação dos fluxos, incluindo presença por QR e recuperação do comprovante.", "id": "carteirinha-digital", "title": "Carteirinha Digital FATEC", "icon": "LayoutDashboard", "badges": [{"text": "NestJS / TypeScript", "colorClass": "border-cyan-800 text-cyan-300"}, {"text": "Prisma / PostgreSQL", "colorClass": "border-cyan-800 text-cyan-300"}, {"text": "REST / QA", "colorClass": "border-cyan-800 text-cyan-300"}], "links": {}, "images": [carteiraAluno, carteiraFuncionario, carteirinha_digital_1, carteirinha_digital_2]},
  {"subtitle": "API transacional e integração MCP · MVP local", "description": "API modular de empréstimo de ferramentas com integridade transacional, concorrência, recuperação de falhas e servidor MCP de consulta para assistentes de IA.", "problem": "Reservas simultâneas, reenvios e falhas assíncronas podem duplicar registros. Assistentes de IA precisam consultar o catálogo sem acesso direto ao banco ou a operações administrativas.", "solution": "Implementei transações ACID em PostgreSQL, índice único parcial, idempotência HTTP e outbox transacional com worker de leases e fencing token. Acrescentei um adaptador MCP TypeScript de somente leitura, com validação Zod, paginação, timeout e autenticação delegada à API.", "id": "toolloop", "title": "ToolLoop", "icon": "Database", "badges": [{"text": "NestJS / TypeScript", "colorClass": "border-cyan-800 text-cyan-300"}, {"text": "PostgreSQL / Prisma", "colorClass": "border-cyan-800 text-cyan-300"}, {"text": "Transactional Outbox", "colorClass": "border-cyan-800 text-cyan-300"}, {"text": "MCP / Zod", "colorClass": "border-emerald-800 text-emerald-300"}], "links": {"github": "https://github.com/wellingtonspdev/ToolLoop", "evidence": "https://github.com/wellingtonspdev/ToolLoop/blob/main/docs/07-mcp-catalog.md"}, "images": [toolloop_1, toolloop_2, toolloop_3], "inDevelopment": true},
  {
    id: "biblioflow-lab",
    title: "BiblioFlow Lab",
    subtitle: "RAG extrativo offline, workflow n8n 2.49.9 e avaliação reproduzível",
    description: "Assistente RAG local-first em FastAPI e SQLite FTS5 com gestão de acervo, workflow n8n sanitizado (loopback) e golden eval para a biblioteca fictícia Biblioteca Municipal Aurora.",
    problem: "Assistentes sem grounding podem inventar respostas, misturar normas antigas e vigentes ou expor dados e credenciais em fluxos de automação.",
    solution: "Construí retrieval com SQLite FTS5 e resolução de conflito de vigência (v2 vs v1), validador estrito de citações, ToolRouter limitado a 3 chamadas/turno e webhook n8n 2.49.9 protegido por segredo.",
    icon: "Cpu",
    badges: [
      { text: "Python / FastAPI", colorClass: "border-cyan-800 text-cyan-300" },
      { text: "SQLite FTS5 / RAG", colorClass: "border-indigo-800 text-indigo-300" },
      { text: "n8n 2.49.9", colorClass: "border-purple-700 text-purple-200" },
      { text: "Playwright / Evals", colorClass: "border-emerald-800 text-emerald-300" }
    ],
    links: {
      github: "https://github.com/wellingtonspdev/BiblioFlow-Lab",
      evidence: "https://github.com/wellingtonspdev/BiblioFlow-Lab/blob/main/docs/technical-evidence.md"
    },
    images: [biblioflowVisitor, biblioflowManager, biblioflow_1, biblioflow_2]
  },
  {
    id: "vice-cut-ai",
    images: [vicePainel, viceCalendar, vice_cut_ai_1, vice_cut_ai_2],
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
    images: [smart_barber_1, smart_barber_2],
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
    images: [wsp_finance_1, wsp_finance_2],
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
    images: [portfolio_profissional_1, portfolio_profissional_2],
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
    images: [cnpq_research_1, cnpq_research_2],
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
    links: { article: "https://publicacoescgesg.cps.sp.gov.br/sict/article/view/768" },
  }
];
