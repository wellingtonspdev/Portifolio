import { useState, useCallback, useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronDown, Cpu, Database, Activity, LayoutDashboard, Leaf, Microscope, ExternalLink, Github, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Project } from '../data/projects'
import { clsx } from 'clsx'
import useEmblaCarousel from 'embla-carousel-react'
import { useLanguage } from '../i18n'
import { getProjectPath } from '../routing'

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-16 h-16 mb-4 text-indigo-400 group-hover:scale-110 transition-transform relative z-20" />,
  Database: <Database className="w-16 h-16 mb-4 text-blue-400 group-hover:scale-110 transition-transform relative z-20" />,
  Activity: <Activity className="w-16 h-16 mb-4 text-red-400 group-hover:scale-110 transition-transform relative z-20" />,
  LayoutDashboard: <LayoutDashboard className="w-16 h-16 mb-4 text-blue-400 group-hover:scale-110 transition-transform relative z-20" />,
  Leaf: <Leaf className="w-16 h-16 mb-4 text-green-400 group-hover:scale-110 transition-transform relative z-20" />,
  Microscope: <Microscope className="w-16 h-16 mb-4 text-amber-400 group-hover:scale-110 transition-transform relative z-20" />
}

// Helper para formatar o HTML da descrição
function formatDescription(text: string) {
  // Regex para encontrar métricas: números seguidos de MB, %, R$ valores, etc.
  // Pode ser aprimorada de acordo com a necessidade, mas esta aborda os casos de uso atuais
  let formatted = text.replace(/(\d+%|< \d+ MB|\d+ MB|R\$ \d+,\d{2}|< 60 MB|<30MB|88%|28%|70%|< 60MB|29%|52%|86%|74%|\$7\.20|\$2\.50|10 TB|0,05%|< 300 milissegundos|R\$ 0,90|26%|100%|3 segundos)/gi, '<span class="tabular-nums font-semibold text-accent-end">$1</span>');

  // Tratando Zero-Trust e workspaceId explicitamente conforme as diretrizes
  formatted = formatted.replace(/(Zero-Trust)/gi, '<strong class="text-white">$1</strong>');
  formatted = formatted.replace(/(workspaceId)/gi, '<code class="bg-black/30 px-1 py-0.5 rounded text-indigo-300 font-mono text-xs">$1</code>');

  return <span dangerouslySetInnerHTML={{ __html: formatted }} />;
}

const SingleAssetView = ({ src, alt }: { src: string, alt: string }) => {
  const isIBDN = src.includes('IBDN');
  const isVIVA = src.includes('VIVA'); // Se for viva, o logo tem fundo
  const shouldReduceMotion = useReducedMotion()

  if (isVIVA) {
    return (
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none block z-20"
      />
    );
  }

  return (
    <motion.div
      animate={shouldReduceMotion ? undefined : {
        y: [0, -12, 0],
        scale: [1, 1.05, 1],
      }}
      transition={shouldReduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="flex items-center justify-center w-full h-full max-w-[65%] max-h-[65%] z-20 relative"
    >
      <img
        src={src}
        alt={alt}
        className={clsx(
          "object-contain pointer-events-none w-full h-full",
          isIBDN ? "brightness-0 invert" : ""
        )}
      />
    </motion.div>
  );
};

const galleryLabels = (english: boolean) => ({
  previous: english ? 'Previous image' : 'Imagem anterior',
  next: english ? 'Next image' : 'Próxima imagem',
  close: english ? 'Close gallery' : 'Fechar galeria',
  image: (title: string, index: number) => english ? `${title}, image ${index + 1}` : `${title}, imagem ${index + 1}`,
  position: (name: string, index: number) => english ? `${name}: image ${index + 1}` : `${name}: imagem ${index + 1}`,
  open: (title: string, index: number) => english ? `Enlarge ${title}, image ${index + 1}` : `Ampliar ${title}, imagem ${index + 1}`,
  show: (index: number) => english ? `Show image ${index + 1}` : `Mostrar imagem ${index + 1}`,
})

const MultiAssetCarousel = ({ assets, previews, altTitle, onOpen }: { assets: string[], previews?: Project['imagePreviews'], altTitle: string, onOpen: (index: number) => void }) => {
  const { lang } = useLanguage()
  const labels = galleryLabels(lang === 'en')
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const arrowClass = 'absolute top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-slate-950/95 text-white transition-colors hover:bg-indigo-700'

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <div className="relative w-full h-full group" role="group" aria-label={lang === 'en' ? `Gallery: ${altTitle}` : `Galeria: ${altTitle}`}>
      <div className="overflow-hidden h-full embla cursor-grab active:cursor-grabbing" ref={emblaRef}>
        <div className="flex h-full embla__container touch-pan-y">
          {assets.map((src, index) => {
            const isLogo = src.includes('Logo_Define_Pilates');

            return (
              <div className={clsx("relative flex-[0_0_100%] min-w-0 h-full embla__slide overflow-hidden flex items-center justify-center", !isLogo && "px-4 pb-10 pt-4")} key={index} aria-hidden={selectedIndex !== index}>
                {isLogo && <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#0ac2ac] to-[#0d9488] z-0" />}
                {!isLogo && <div aria-hidden="true" className="pointer-events-none absolute inset-0 scale-[1.3] bg-gradient-to-br from-sky-900/35 via-indigo-950/50 to-slate-950 opacity-80" />}

                {isLogo ? (
                  <img
                    src={src}
                    alt={labels.image(altTitle, index)}
                    loading="lazy"
                    decoding="async"
                    className="max-w-full relative z-10 absolute inset-0 w-full h-full object-contain p-8 pointer-events-none block"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpen(index)}
                    tabIndex={selectedIndex === index ? 0 : -1}
                    className="relative z-10 flex h-full w-full items-center justify-center cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] rounded-lg"
                    aria-label={labels.open(altTitle, index)}
                  >
                    <img
                      src={previews?.[index]?.src ?? src}
                      srcSet={previews?.[index]?.srcSet || undefined}
                      sizes="(min-width: 1024px) 45vw, 90vw"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full h-auto w-auto object-contain rounded-lg shadow-[0_10px_35px_rgba(0,0,0,0.8)] border border-white/10"
                    />
                  </button>
                )}

                {!isLogo && <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/10 to-transparent pointer-events-none z-20" />}
              </div>
            );
          })}
        </div>
      </div>

      <button type="button" aria-label={labels.previous} onClick={() => emblaApi?.scrollPrev(Boolean(shouldReduceMotion))} className={`${arrowClass} left-2`}>
        <ChevronLeft aria-hidden="true" className="h-5 w-5" />
      </button>
      <button type="button" aria-label={labels.next} onClick={() => emblaApi?.scrollNext(Boolean(shouldReduceMotion))} className={`${arrowClass} right-2`}>
        <ChevronRight aria-hidden="true" className="h-5 w-5" />
      </button>

      <div className="absolute bottom-1 left-1/2 z-30 flex -translate-x-1/2 items-center rounded-full bg-slate-950/90 px-1">
        {assets.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => emblaApi?.scrollTo(index, Boolean(shouldReduceMotion))}
            className="flex h-7 w-7 items-center justify-center rounded-full"
            aria-label={labels.show(index)}
            aria-current={index === selectedIndex ? 'true' : undefined}
          >
            <span aria-hidden="true" className={`h-2 rounded-full ${index === selectedIndex ? 'w-4 bg-cyan-300' : 'w-2 bg-slate-400'}`} />
          </button>
        ))}
      </div>
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const { t, lang } = useLanguage()
  const labels = galleryLabels(lang === 'en')
  const detailsId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const shouldReduceMotion = useReducedMotion()
  const pd = t.projectData[project.id]
  const lightboxAssets = project.images && project.images.length > 1 ? project.images : []
  const isLightboxOpen = lightboxIndex !== null && lightboxAssets.length > 0
  const activeLightboxIndex = lightboxIndex ?? 0

  const openLightbox = useCallback((index: number) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setLightboxIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
  }, [])

  const showPreviousImage = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || lightboxAssets.length === 0) return current
      return (current - 1 + lightboxAssets.length) % lightboxAssets.length
    })
  }, [lightboxAssets.length])

  const showNextImage = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || lightboxAssets.length === 0) return current
      return (current + 1) % lightboxAssets.length
    })
  }, [lightboxAssets.length])

  useEffect(() => {
    if (!isLightboxOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        if (event.key === 'Escape') closeLightbox()
        if (event.key === 'ArrowLeft') showPreviousImage()
        if (event.key === 'ArrowRight') showNextImage()
      }
      if (event.key !== 'Tab') return
      const buttons = Array.from(dialogRef.current?.querySelectorAll('button:not([disabled])') ?? [])
      const first = buttons[0]
      const last = buttons[buttons.length - 1]
      if (event.shiftKey && document.activeElement === first && last instanceof HTMLElement) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last && first instanceof HTMLElement) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      openerRef.current?.focus()
      openerRef.current = null
    }
  }, [closeLightbox, isLightboxOpen, showNextImage, showPreviousImage])

  const lightbox = (
    <AnimatePresence>
      {isLightboxOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90  px-4 py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? `Gallery: ${project.title}` : `Galeria: ${project.title}`}
        >
          <button
            type="button"
            ref={closeButtonRef}
            onClick={(event) => { event.stopPropagation(); closeLightbox() }}
            className="fixed right-4 top-4 md:right-6 md:top-6 w-11 h-11 flex items-center justify-center rounded-full bg-black/70 border border-white/20 text-white hover:bg-white/20 transition-colors z-[10010]"
            aria-label={labels.close}
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showPreviousImage()
            }}
            className="fixed left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-black/70 border border-white/20 text-white hover:bg-white/20 transition-colors z-[10010]"
            aria-label={labels.previous}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showNextImage()
            }}
            className="fixed right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-black/70 border border-white/20 text-white hover:bg-white/20 transition-colors z-[10010]"
            aria-label={labels.next}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <motion.div
            className="relative max-w-[94vw] max-h-[88vh] flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={lightboxAssets[activeLightboxIndex]}
              alt={labels.image(project.title, activeLightboxIndex)}
              className="max-w-[94vw] max-h-[78vh] md:max-h-[82vh] object-contain rounded-lg border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.65)] bg-black/30"
            />

            <p className="sr-only" aria-live="polite">{labels.position(project.title, activeLightboxIndex)}</p>
            <div className="flex items-center justify-center gap-1 rounded-full bg-black/90 border border-white/10 px-2 py-2">
              {lightboxAssets.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  aria-label={labels.show(index)}
                  aria-current={index === activeLightboxIndex ? 'true' : undefined}
                >
                  <span aria-hidden="true" className={`h-2 rounded-full ${index === activeLightboxIndex ? 'w-5 bg-cyan-300' : 'w-2 bg-slate-400'}`} />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <motion.article
      className="glass-card rounded-2xl overflow-hidden flex flex-col group relative"
      initial={false}

    >
      {/* Visual Header (Ícone ou Imagem) */}
      <div className="relative h-56 sm:h-64 lg:h-72 w-full overflow-hidden flex flex-col items-center justify-center p-6 text-center border-b border-white/5 bg-white/5 group-hover:bg-white/10 transition-colors">

        {/* Este é o Efeito "Gooey/Liquid" em CSS que distorce as cores por baixo quando o card passa por cima do fundo */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-black/40 pointer-events-none" />

        {project.inDevelopment && (
          <span className="absolute top-4 right-4 bg-yellow-500/20 text-yellow-400 text-[10px] font-bold px-2 py-1 rounded border border-yellow-500/50 uppercase flex items-center gap-1 z-40  shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
            {t.projects.labels.inDev}
          </span>
        )}

        <AnimatePresence mode="wait">
          {project.images && project.images.length > 1 ? (
             <motion.div key="multi" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 w-full h-full z-10">
               <MultiAssetCarousel assets={project.images} previews={project.imagePreviews} altTitle={project.title} onOpen={openLightbox} />
             </motion.div>
          ) : project.images && project.images.length === 1 ? (
             <motion.div key="single" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center z-20">
               <SingleAssetView src={project.images[0]} alt={project.title} />
             </motion.div>
          ) : project.imageUrl ? (
             <motion.div key="legacy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center z-20">
               <img src={project.imageUrl} alt={project.title} className="h-full object-contain rounded-[1.5rem] border-[4px] border-gray-900 shadow-2xl relative" />
             </motion.div>
          ) : (
             <motion.div key="icon" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center z-20">
               {iconMap[project.icon]}
               <p className="mx-5 max-w-sm text-base font-semibold text-slate-200 sm:text-lg">{pd?.subtitle ?? project.subtitle}</p>
             </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-grow flex-col bg-black/75 p-5 sm:p-8">
        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-sm text-gray-300 mb-4 leading-relaxed font-medium">
          {formatDescription(pd?.description ?? project.description)}
        </p>

        <a
          href={getProjectPath(project.id, t.meta.lang === 'en' ? 'en' : 'pt-br')}
          className="mb-3 inline-flex min-h-10 w-fit items-center rounded text-sm font-bold text-indigo-200 underline underline-offset-4 transition-colors hover:text-white"
        >
          {t.projects.labels.viewCase}
        </a>

        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={() => setIsExpanded(!isExpanded)}
          className="mb-3 inline-flex min-h-10 w-fit items-center gap-1 rounded text-sm font-bold text-indigo-200 transition-colors hover:text-white"
        >
          <span>{isExpanded ? t.projects.labels.hideDetails : t.projects.labels.showDetails}</span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        {/* Acordeão Animado com Framer Motion */}
        <div id={detailsId}>
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="text-sm text-gray-300 space-y-3 p-4 bg-white/5 rounded-xl border border-white/10 mb-6 ">
                <p><strong className="text-white">{t.projects.labels.problem}</strong> {pd?.problem ?? project.problem}</p>
                <p><strong className="text-white">{t.projects.labels.solution}</strong> {formatDescription(pd?.solution ?? project.solution)}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>

        {/* Footer do Card */}
        <div className="mt-auto flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {project.badges.map((badge, idx) => (
              <span key={idx} className={clsx("text-[10px] font-bold border px-2 py-0.5 rounded-md uppercase bg-black/20", badge.colorClass)}>
                {badge.text === 'Em evolução' && lang === 'en' ? 'In progress' : badge.text}
              </span>
            ))}
          </div>

          {(project.links?.demo || project.links?.github) && (
             <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                {project.links.demo && (
                  <a href={project.links.demo} target="_blank" rel="noreferrer" className="min-h-11 min-w-24 flex-1 bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-lg text-center shadow-neon hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" /> {t.projects.labels.viewDemo}
                  </a>

                )}
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noreferrer" className="min-h-11 min-w-24 flex-1 bg-white/5 border border-white/10 text-white text-xs font-bold py-2.5 rounded-lg text-center hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                    <Github className="w-4 h-4" /> {t.projects.labels.code}
                  </a>
                )}
             </div>
          )}
        </div>

      </div>
      {typeof document !== 'undefined' ? createPortal(lightbox, document.body) : null}
    </motion.article>
  )
}
