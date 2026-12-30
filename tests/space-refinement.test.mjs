import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const SLUGS = ['carteirinha-digital', 'toolloop', 'biblioflow-lab', 'vice-cut-ai', 'smart-barber', 'portfolio-profissional', 'reserva-laboratorios-fatec', 'wsp-finance', 'define-pilates', 'ibdn-plataforma', 'cnpq-research']
const ROUTES = ['', 'en/', ...SLUGS.flatMap((s) => [`projetos/${s}/`, `en/projetos/${s}/`])]

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

test('24 prerendered routes expose title, canonical and hreflang pt-BR/en', () => {
  assert.equal(ROUTES.length, 24)
  for (const route of ROUTES) {
    const html = readFileSync(join(DIST, route, 'index.html'), 'utf8')
    assert.match(html, /<title>[^<]+<\/title>/, `${route}: title`)
    assert.match(html, /rel="canonical" href="https:\/\/wellingtonsp\.uk\//, `${route}: canonical`)
    assert.match(html, /hreflang="pt-BR"/, `${route}: hreflang pt-BR`)
    assert.match(html, /hreflang="en"/, `${route}: hreflang en`)
  }
})

test('sitemap lists the 24 public URLs', () => {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8')
  assert.equal([...xml.matchAll(/<loc>/g)].length, 24)
})

test('space identity is preserved: WebGL chunk, IntroContext and animated background exist', () => {
  assert.ok(readdirSync(join(DIST, 'assets')).some((f) => /^SpaceBackground-.*\.js$/.test(f)))
  for (const file of ['src/components/SpaceBackground.tsx', 'src/components/AnimatedBackground.tsx', 'src/context/IntroContext.tsx', 'src/components/WhatsAppButton.tsx']) {
    assert.ok(existsSync(join(ROOT, file)), `${file} must remain`)
  }
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
  for (const dep of ['three', '@react-three/fiber', 'framer-motion']) assert.ok(pkg.dependencies[dep], `${dep} must remain`)
})

test('motion refinements respect prefers-reduced-motion', () => {
  const css = readFileSync(join(ROOT, 'src/index.css'), 'utf8')
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)[\s\S]*scroll-progress/)
  assert.match(css, /\.scroll-progress\s*\{\s*display:\s*none/)
})

test('no private project references in source or public files', () => {
  const pattern = /monitor\s+processual|monitor(amento)?\s+(de\s+)?refrigera|cherry[\s-]?bloom/i
  const files = [...walk(join(ROOT, 'src')), ...walk(join(ROOT, 'public'))].filter((f) => /\.(ts|tsx|css|json|html|svg|txt|xml)$/.test(f))
  for (const file of files) assert.doesNotMatch(readFileSync(file, 'utf8'), pattern, file)
})
