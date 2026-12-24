import { ArrowLeft, ExternalLink, FileCheck, Github } from 'lucide-react'
import { useLanguage } from '../i18n'
import { projectsData } from '../data/projects'
import { getBasePath } from '../routing'
import { WHATSAPP_URL } from '../contact'

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const { t, lang } = useLanguage()
  const project = projectsData.find((item) => item.id === projectId)
  const content = project ? t.projectData[project.id] : undefined
  const needsEvidenceRequest = projectId === 'cnpq-research'
  const whatsappMessage = lang === 'en'
    ? `Hello Wellington, I would like to request details and evidence about ${project?.title}.`
    : `Olá, Wellington! Gostaria de solicitar detalhes e evidências sobre ${project?.title}.`
  const evidenceHref = `${WHATSAPP_URL}?text=${encodeURIComponent(whatsappMessage)}`

  if (!project || !content) {
    return <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl items-center px-6 text-center"><p className="text-gray-300">{lang === 'en' ? 'Project not found.' : 'Projeto não encontrado.'}</p></div>
  }

  return (
    <section className="relative z-10 py-32" aria-labelledby="project-title">
      <article className="container mx-auto max-w-4xl px-6">
        <a href={getBasePath(lang)} className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-cyan-200 underline-offset-4 hover:underline transition-colors">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.projects.labels.backToPortfolio}
        </a>
        <header className="mt-10 rounded-2xl border border-white/10 bg-black/30 p-8 md:p-12 ">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">{content.subtitle}</p>
          <h1 id="project-title" className="mt-4 text-4xl font-extrabold tracking-tight text-white md:text-6xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">{content.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.badges.map((badge) => <span key={badge.text} className={`rounded-md border bg-black/20 px-2 py-1 text-xs font-bold ${badge.colorClass}`}>{badge.text}</span>)}
          </div>
          {(project.links.evidence || project.links.github || project.links.demo || project.links.article) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.evidence && (
                <a href={project.links.evidence} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-5 py-3 text-sm font-bold text-cyan-100 hover:bg-cyan-400/20">
                  <FileCheck className="h-4 w-4" aria-hidden="true" /> {lang === 'en' ? 'View change and tests' : 'Ver alteração e testes'}
                </a>
              )}
              {project.links.article && <a href={project.links.article} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"><ExternalLink className="h-4 w-4" aria-hidden="true" /> {lang === "en" ? "Read published research" : "Ler publicação científica"}</a>}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                  <Github className="h-4 w-4" aria-hidden="true" /> {lang === 'en' ? 'View repository' : 'Ver repositório'}
                </a>
              )}
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" /> {t.projects.labels.viewDemo}
                </a>
              )}
            </div>
          )}
        </header>

        <section className="mt-8 grid gap-6 md:grid-cols-2" aria-label={t.projects.labels.detailsLabel}>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7"><h2 className="text-xl font-bold text-white">{t.projects.labels.problem}</h2><p className="mt-3 leading-relaxed text-gray-300">{content.problem}</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7"><h2 className="text-xl font-bold text-white">{t.projects.labels.solution}</h2><p className="mt-3 leading-relaxed text-gray-300">{content.solution}</p></div>
        </section>

        {content.caseStudy && <section className="mt-8 grid gap-6" aria-label={t.projects.labels.detailsLabel}>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-7"><h2 className="text-xl font-bold text-white">{content.caseStudy.roleLabel}</h2><p className="mt-3 leading-relaxed text-gray-300">{content.caseStudy.role}</p></article>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-7"><h2 className="text-xl font-bold text-white">{content.caseStudy.processLabel}</h2><ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-300">{content.caseStudy.process.map((step) => <li key={step}>{step}</li>)}</ul></article>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-7"><h2 className="text-xl font-bold text-white">{content.caseStudy.outcomeLabel}</h2><p className="mt-3 leading-relaxed text-gray-300">{content.caseStudy.outcome}</p></article>
        </section>}

        {project.images && project.images.length > 0 && <section className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6" aria-label={lang === "en" ? "Project visuals" : "Imagens do projeto"}><h2 className="text-xl font-bold text-white">{lang === "en" ? "Project visuals" : "Imagens do projeto"}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{project.images.map((src, index) => <a key={src} href={src} target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-2 focus-visible:ring-2 focus-visible:ring-cyan-400"><img src={src} alt={lang === "en" ? `${project.title} — illustration ${index + 1}` : `${project.title} — imagem ${index + 1}`} loading="lazy" className="w-full rounded-md object-contain" /></a>)}</div></section>}
        {needsEvidenceRequest && <a href={evidenceHref} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-bold text-emerald-200 hover:bg-emerald-500/20">{t.projects.labels.requestEvidence}</a>}
      </article>
    </section>
  )
}
