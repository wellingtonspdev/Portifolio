import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from '../contact'
import { useLanguage } from '../i18n'
import { ResumeButton } from './ResumeButton'

export function Footer() {
  const { t } = useLanguage()
  const isEnglish = t.meta.lang === 'en'
  const socialLink = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white'

  return (
    <footer id="contato" className="relative z-10 border-t border-white/10 bg-black/80 py-16 text-center">
      <div className="container mx-auto px-6">
        <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">{t.footer.cta}</h2>
        <a href={`mailto:${EMAIL}`} className="mb-5 inline-flex min-h-11 items-center justify-center gap-2 break-all text-slate-300 hover:text-white hover:underline">
          <Mail aria-hidden="true" className="h-4 w-4 shrink-0" /> {EMAIL}
        </a>
        <nav aria-label={isEnglish ? 'Contact and social profiles' : 'Contato e redes sociais'} className="mb-8 flex justify-center gap-3">
          <a href={GITHUB_URL} aria-label="GitHub" target="_blank" rel="noopener noreferrer" className={socialLink}>
            <Github aria-hidden="true" className="h-6 w-6" />
          </a>
          <a href={LINKEDIN_URL} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className={socialLink}>
            <Linkedin aria-hidden="true" className="h-6 w-6" />
          </a>
          <a href={WHATSAPP_URL} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className={socialLink}>
            <MessageCircle aria-hidden="true" className="h-6 w-6" />
          </a>
        </nav>
        <div className="mb-8">
          <ResumeButton label={t.nav.resume} />
        </div>
        <p className="text-xs tracking-wide text-slate-400">{t.footer.copyright}</p>
      </div>
    </footer>
  )
}
