import { MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from '../contact'
import { useLanguage } from '../i18n'

export function WhatsAppButton() {
  const { t } = useLanguage()

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 z-40 inline-flex min-h-12 min-w-12 items-center justify-center rounded-full bg-green-700 text-white shadow-lg transition-colors hover:bg-green-600 sm:right-6"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      aria-label={t.whatsapp.ariaLabel}
    >
      <MessageCircle aria-hidden="true" size={24} />
      <span aria-hidden="true" className="pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {t.whatsapp.tooltip}
      </span>
    </a>
  )
}
