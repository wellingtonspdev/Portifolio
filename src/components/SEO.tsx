import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useLanguage } from '../i18n'
import { resumeFileName } from '../data/resume'
import { projectsData } from '../data/projects'

export function SeoComponent() {
  const { t, lang } = useLanguage()
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const indexedSkills = t.meta.knowsAbout
  const siteUrl = 'https://wellingtonsp.uk/'
  const relativePath = pathname.replace(import.meta.env.BASE_URL, '')
  const canonicalUrl = `${siteUrl}${relativePath}`
  const localizedPath = relativePath.replace(/^en\//, '')
  const portugueseUrl = `${siteUrl}${localizedPath}`
  const englishUrl = `${siteUrl}en/${localizedPath}`
  const ogImageUrl = `${siteUrl}og-image.png`
  const projectSlug = localizedPath.match(/^projetos\/([^/]+)\/?$/)?.[1]
  const project = projectsData.find(item => item.id === projectSlug)
  const content = project ? t.projectData[project.id] : undefined
  const pageTitle = project ? `${project.title} | Wellington Siqueira Porto` : t.meta.title
  const description = content?.description ?? t.meta.description
  const socialTitle = project ? pageTitle : t.meta.ogTitle
  const socialDescription = content?.description ?? t.meta.ogDescription

  useEffect(() => {
    const syncPathname = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', syncPathname)
    return () => window.removeEventListener('popstate', syncPathname)
  }, [])

  useEffect(() => {
    const unmanagedHeadTags = [
      'link[rel="canonical"]',
      'link[rel="alternate"]',
      'meta[name="description"]',
      'meta[name="keywords"]',
      'meta[name="robots"]',
      'meta[property^="og:"]',
      'meta[name^="twitter:"]',
    ].join(',')

    document.head.querySelectorAll(`${unmanagedHeadTags}:not([data-rh="true"])`).forEach((tag) => tag.remove())
  }, [])

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}#wellington-siqueira-porto`,
        "name": "Wellington Siqueira Porto",
        "jobTitle": t.meta.jobTitle,
        "description": t.meta.description,
        "email": "wellingtonsp.dev@gmail.com",
        "url": canonicalUrl,
        "sameAs": [
          "https://www.linkedin.com/in/wellingtonsp-dev",
          "https://github.com/wellingtonspdev"
        ],
        "knowsAbout": indexedSkills,
        "hasOccupation": {
          "@type": "Occupation",
          "name": t.meta.jobTitle,
          "occupationalCategory": "15-1252.00"
        },
        "affiliation": {
          "@type": "CollegeOrUniversity",
          "name": "FATEC Itaquera Professor Miguel Reale"
        },
        "subjectOf": {
          "@type": "DigitalDocument",
          "name": lang === 'en' ? "Wellington Siqueira Porto résumé" : "Currículo de Wellington Siqueira Porto",
          "encodingFormat": "application/pdf",
          "contentUrl": `${siteUrl}docs/${resumeFileName(lang)}`
        }
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        "url": canonicalUrl,
        "name": "Wellington Siqueira Porto — Portfólio",
        "inLanguage": t.meta.lang,
        "publisher": { "@id": `${siteUrl}#wellington-siqueira-porto` }
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}#profile`,
        "url": canonicalUrl,
        "name": pageTitle,
        "inLanguage": t.meta.lang,
        "mainEntity": { "@id": `${siteUrl}#wellington-siqueira-porto` },
        "isPartOf": { "@id": `${siteUrl}#website` }
      }
    ]
  }

  return (
    <Helmet htmlAttributes={{ lang: lang === 'en' ? 'en' : 'pt-BR' }}>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={t.meta.keywords} />
      <meta name="author" content="Wellington Siqueira Porto" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="pt-BR" href={portugueseUrl} />
      <link rel="alternate" hrefLang="en" href={englishUrl} />

      {/* Open Graph / Facebook / LinkedIn */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Wellington Siqueira Porto — Portfólio" />
      <meta property="og:locale" content={t.meta.lang === 'pt-br' ? 'pt_BR' : 'en_US'} />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={socialDescription} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="twitter:title" content={socialTitle} />
      <meta property="twitter:description" content={socialDescription} />
      <meta property="twitter:image" content={ogImageUrl} />

      {/* Script JSON-LD Injetado Corretamente */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  )
}

