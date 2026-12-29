import { Linkedin, Mail } from 'lucide-react'
import { EMAIL, LINKEDIN_URL } from '../contact'
import { useLanguage } from '../i18n'
import { ResumeButton } from './ResumeButton'

export function Hero() {
  const { t } = useLanguage()
  const isEnglish = t.meta.lang === 'en'

  return (
    <section id="home" aria-labelledby="hero-name" className="relative z-10 flex min-h-[min(100svh,54rem)] items-center justify-center pt-28 pb-16 md:pt-32 md:pb-20">
      <div aria-hidden="true" className="hero-glow" />
      <div className="container mx-auto px-5 text-center sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/25 bg-green-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-green-300 sm:px-4">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-green-400" />
            {t.hero.badge}
          </p>
          <h1 id="hero-name" className="mb-4 text-[clamp(2rem,7vw,4.5rem)] font-extrabold leading-tight tracking-tighter text-lavender-gradient">
            Wellington Siqueira Porto
          </h1>
          <h2 className="mb-5 text-xl font-semibold leading-snug text-violet-200 sm:text-3xl">
            {t.hero.role}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-xl">
            {t.hero.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#projetos" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-violet-700 px-6 py-3 font-bold text-white shadow-neon transition-[background-color,box-shadow,transform] hover:bg-violet-600 hover:shadow-[0_0_28px_rgba(167,139,250,0.45)] active:translate-y-px motion-reduce:transition-none">
              {t.hero.cta}
            </a>
            <ResumeButton label={t.nav.resume} />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm font-semibold text-slate-200">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-white hover:underline">
              <Linkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white hover:underline">
              <Mail aria-hidden="true" className="h-4 w-4" /> {isEnglish ? 'Email me' : 'Enviar e-mail'}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
