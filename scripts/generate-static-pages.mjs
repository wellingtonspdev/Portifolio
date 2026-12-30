import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const siteUrl = 'https://wellingtonsp.uk/'
const dist = 'dist'
const projects = [
  ["carteirinha-digital", "Carteirinha Digital FATEC", "Segundo estágio na Fatec Itaquera, de setembro à segunda semana de dezembro de 2026. Atuei na idealização, desenvolvimento e controle de qualidade de novas funcionalidades, incluindo o módulo de funcionários.", "Second internship at Fatec Itaquera, from September to the second week of December 2026. I contributed to design, implementation and quality assurance of new features, including the employee module."],
  ["toolloop", "ToolLoop", "API modular de empréstimo de ferramentas com integridade transacional, concorrência, recuperação de falhas e servidor MCP de consulta para assistentes de IA.", "Modular tool-lending API with transactional integrity, concurrency, failure recovery and a read-only MCP server for AI assistants."],
  ["biblioflow-lab", "BiblioFlow Lab", "Assistente RAG extrativo offline em FastAPI e SQLite FTS5 com workflow n8n 2.49.9 sanitizado e golden eval 16/16 com dados sintéticos.", "Offline extractive RAG assistant in FastAPI and SQLite FTS5 with a sanitized n8n 2.49.9 workflow and 16/16 golden eval on synthetic data."],

  ['vice-cut-ai', 'VICE CUT AI', 'Adaptação do PeakCut com roteamento de modelos por tarefa no OpenRouter e testes de análise editorial, legendas e visão.', 'PeakCut adaptation with task-based model routing through OpenRouter and tests for editorial analysis, captions, and vision.'],
  ['smart-barber', 'Smart Barber', 'Correção e teste de regressão na API: reservas canceladas não aparecem nas listas e nos totais padrão.', 'API fix and regression test: canceled bookings are excluded from default lists and totals.'],
  ['portfolio-profissional', 'Portfólio Profissional', 'Projeto autoral em React e TypeScript que apresenta cases técnicos, experiência, formação e pesquisa com interface responsiva, SEO e publicação automatizada.', 'Authorial React and TypeScript project presenting technical cases, experience, education, and research with a responsive interface, SEO, and automated publishing.'],
  ['reserva-laboratorios-fatec', 'Reserva de Laboratórios FATEC', 'PHP, CodeIgniter 3, MySQL/MariaDB e UX mobile para evoluir um sistema legado de reservas.', 'FATEC laboratory booking modernization with PHP, CodeIgniter 3, MySQL/MariaDB, and mobile UX.'],
  ['wsp-finance', 'WSP Finance', 'Projeto autoral em evolução com Node.js, TypeScript, Express, Prisma e PostgreSQL para gestão financeira e automação.', 'Authorial project in progress with Node.js, TypeScript, Express, Prisma, and PostgreSQL for financial management and automation.'],
  ['define-pilates', 'Define Pilates SaaS', 'Projeto Full Stack com Django, React, TDD e liderança técnica acadêmica.', 'Full Stack project with Django, React, TDD, and academic technical leadership.'],
  ['ibdn-plataforma', 'Plataforma Ambiental IBDN', 'Plataforma Full Stack para digitalização de processos ambientais e governança ESG.', 'Full Stack platform for environmental process digitization and ESG governance.'],
  ['cnpq-research', 'Pesquisa CNPq', 'Pesquisa aplicada em dados científicos, Speckle e algoritmo Greedy Best-First Search.', 'Applied research in scientific data, Speckle, and Greedy Best-First Search.'],
]

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const script = (html) => html.match(/<script type="module"[^>]*><\/script>/)?.[0] ?? ''
const stylesheet = (html) => html.match(/<link rel="stylesheet"[^>]*>/)?.[0] ?? ''
const page = ({ lang, path, title, description, body }) => { const localizedPath = path.replace(/^en\//, ''); return `<!DOCTYPE html><html lang="${lang}" class="scroll-smooth"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">${globalThis.stylesheet}<meta name="description" content="${escape(description)}"><link rel="canonical" href="${siteUrl}${path}"><link rel="alternate" hreflang="pt-BR" href="${siteUrl}${localizedPath}"><link rel="alternate" hreflang="en" href="${siteUrl}en/${localizedPath}"><meta property="og:type" content="website"><meta property="og:url" content="${siteUrl}${path}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${siteUrl}og-image.png"><title>${escape(title)}</title></head><body class="bg-[#030014] text-gray-200 font-sans antialiased"><div id="root"><main class="relative z-10 mx-auto min-h-screen max-w-4xl px-6 py-32"><p class="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Wellington Siqueira Porto</p><h1 class="mt-4 text-4xl font-extrabold tracking-tight text-white md:text-6xl">${escape(title)}</h1><p class="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">${escape(description)}</p>${body}</main></div>${globalThis.appScript}</body></html>` }

const source = await readFile(join(dist, 'index.html'), 'utf8')
globalThis.appScript = script(source)
globalThis.stylesheet = stylesheet(source)
const urls = []
const write = async (path, html) => { const output = join(dist, path, 'index.html'); await mkdir(dirname(output), { recursive: true }); await writeFile(output, html); urls.push(path) }

await write('', page({ lang: 'pt-BR', path: '', title: 'Wellington Siqueira Porto | Desenvolvedor Backend', description: 'Desenvolvedor Backend com Python, Node.js e TypeScript. Conheça projetos em APIs, automação, testes de software e IA aplicada.', body: '<p>Projetos, experiência técnica e currículo profissional.</p><p><a href="/docs/curriculo-wellington-siqueira-porto.pdf">Baixar currículo em português</a></p><ul><li><a href="/projetos/carteirinha-digital/">Carteirinha Digital</a></li><li><a href="/projetos/toolloop/">ToolLoop</a></li><li><a href="/projetos/biblioflow-lab/">BiblioFlow Lab</a></li><li><a href="/projetos/vice-cut-ai/">VICE CUT AI</a></li><li><a href="/projetos/smart-barber/">Smart Barber</a></li><li><a href="/projetos/wsp-finance/">WSP Finance</a></li></ul>' }))
await write('en', page({ lang: 'en', path: 'en/', title: 'Wellington Siqueira Porto | Backend Developer', description: 'Backend developer working with Python, Node.js, and TypeScript. Explore projects in APIs, automation, software testing, and applied AI.', body: '<p>Projects, hands-on experience, and professional résumé.</p><p><a href="/docs/resume-wellington-siqueira-porto.pdf">Download English résumé</a></p><ul><li><a href="/en/projetos/carteirinha-digital/">Digital ID</a></li><li><a href="/en/projetos/toolloop/">ToolLoop</a></li><li><a href="/en/projetos/biblioflow-lab/">BiblioFlow Lab</a></li><li><a href="/en/projetos/vice-cut-ai/">VICE CUT AI</a></li><li><a href="/en/projetos/smart-barber/">Smart Barber</a></li><li><a href="/en/projetos/wsp-finance/">WSP Finance</a></li></ul>' }))
for (const [slug, name, pt, en] of projects) {
  await write(`projetos/${slug}`, page({ lang: 'pt-BR', path: `projetos/${slug}/`, title: `${name} | Wellington Siqueira Porto`, description: pt, body: `<h2>Case de projeto</h2><p>${escape(pt)}</p>` }))
  await write(`en/projetos/${slug}`, page({ lang: 'en', path: `en/projetos/${slug}/`, title: `${name} | Wellington Siqueira Porto`, description: en, body: `<h2>Project case</h2><p>${escape(en)}</p>` }))
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${siteUrl}${url ? `${url}/` : ''}</loc></url>`).join('\n')}\n</urlset>\n`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
