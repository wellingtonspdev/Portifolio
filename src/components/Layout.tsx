import { type KeyboardEvent, type ReactNode } from 'react'
import { AnimatedBackground } from './AnimatedBackground'
import { WhatsAppButton } from './WhatsAppButton'
import { useLanguage } from '../i18n'
import { ResumeButton } from './ResumeButton'
import { getBasePath, getCurrentProjectId, getProjectPath } from '../routing'

function LanguageToggle() {
  const { lang, setLanguage } = useLanguage()
  const isEnglish = lang === 'en'
  const languages = ['pt-br', 'en'] as const

  const changeLanguage = (language: typeof languages[number]) => {
    if (language === lang) return
    const projectId = getCurrentProjectId()
    const path = projectId ? getProjectPath(projectId, language) : getBasePath(language)
    setLanguage(language)
    window.history.pushState({}, '', `${path}${window.location.hash}`)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home' ? 'pt-br' : event.key === 'End' ? 'en' : lang === 'en' ? 'pt-br' : 'en'
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-language="${next}"]`)?.focus()
    changeLanguage(next)
  }

  return (
    <div onKeyDown={onKeyDown} className="flex shrink-0 items-center rounded-full border border-white/10 bg-white/5 p-0.5" role="radiogroup" aria-label={isEnglish ? 'Language' : 'Idioma'}>
      {languages.map((l) => (
        <button
          type="button"
          key={l}
          role="radio"
          data-language={l}
          lang={l === 'pt-br' ? 'pt-BR' : 'en'}
          aria-label={l === 'pt-br' ? 'Português' : 'English'}
          aria-checked={lang === l}
          tabIndex={lang === l ? 0 : -1}
          onClick={() => changeLanguage(l)}
          className={`relative min-h-10 min-w-9 rounded-full px-2 text-xs font-bold uppercase tracking-wider transition-colors sm:min-w-10 ${lang === l ? 'bg-violet-700 text-white' : 'text-slate-300 hover:text-white'}`}
        >
          {l === 'pt-br' ? 'PT' : 'EN'}
        </button>
      ))}
    </div>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const { t, lang } = useLanguage()
  const isEnglish = lang === 'en'
  const homePath = getBasePath(lang)
  const navLink = 'min-h-10 items-center rounded px-1.5 text-xs font-semibold text-slate-200 hover:text-violet-100 hover:underline nav-link-glow sm:text-sm lg:px-2'

  return (
    <div className="relative isolate min-h-screen">
      <AnimatedBackground />
      <a
        href="#conteudo"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('conteudo')?.focus()
        }}
        className="fixed top-2 left-3 z-[60] -translate-y-24 rounded-lg bg-white px-3 py-2 text-sm font-bold text-slate-950 focus:translate-y-0"
      >
        {isEnglish ? 'Skip to content' : 'Pular para o conteúdo'}
      </a>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(167,139,250,0.14)] bg-[#0a0818]/95 backdrop-blur-sm">
        <div aria-hidden="true" className="scroll-progress" />
        <nav aria-label={isEnglish ? 'Main navigation' : 'Navegação principal'} className="container mx-auto flex items-center justify-between gap-1 px-3 py-2 sm:gap-3 sm:px-6 sm:py-3">
          <a href={homePath} aria-label={isEnglish ? 'Wellington Siqueira Porto, home' : 'Wellington Siqueira Porto, início'} className="min-w-0 rounded text-sm font-bold tracking-tighter text-white sm:text-xl">
            <span className="sm:hidden">WSP<span className="text-violet-300">.dev</span></span>
            <span className="hidden sm:inline">wellingtonsp<span className="text-violet-300">.dev</span></span>
          </a>
          <div className="flex min-w-0 items-center gap-1 sm:gap-2 lg:gap-3">
            <a href={`${homePath}#projetos`} className={`inline-flex ${navLink}`}>{isEnglish ? 'Projects' : 'Projetos'}</a>
            <a href={`${homePath}#sobre`} className={`hidden md:inline-flex ${navLink}`}>{t.nav.about}</a>
            <a href={`${homePath}#trajetoria`} className={`hidden xl:inline-flex ${navLink}`}>{t.nav.trajectory}</a>
            <a href={`${homePath}#experiencia`} className={`hidden md:inline-flex ${navLink}`}>{t.nav.experience}</a>
            <a href={`${homePath}#skills`} className={`hidden xl:inline-flex ${navLink}`}>{t.nav.skills}</a>
            <a href={`${homePath}#competencias`} className={`hidden xl:inline-flex ${navLink}`}>{t.nav.keywords}</a>
            <a href={`${homePath}#certificacoes`} className={`hidden lg:inline-flex ${navLink}`}>{t.nav.certs}</a>
            <a href={`${homePath}#contato`} className={`inline-flex ${navLink}`}>{isEnglish ? 'Contact' : 'Contato'}</a>
            <ResumeButton label={t.nav.resume} variant="secondary" className="hidden lg:inline-flex px-3 py-2 text-xs" />
            <LanguageToggle />
          </div>
        </nav>
      </header>
      <main id="conteudo" tabIndex={-1} className="relative z-10 focus:outline-none">
        {children}
      </main>
      <WhatsAppButton />
    </div>
  )
}
