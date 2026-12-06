import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = readFileSync(path.join(root, 'apps/web/src/data/guides.ts'), 'utf8')
const slugs = [...source.matchAll(/slug: '([^']+)'/g)].map(match => match[1])
function files(directory) {
  if (!existsSync(directory)) return []
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const name = path.join(directory, entry.name)
    return entry.isDirectory() ? files(name) : [name]
  })
}

test('las portadas no se duplican en los repositorios ni en los archivos desplegados', () => {
  assert.ok(slugs.length > 0)
  for (const app of ['web', 'blog']) {
    for (const directory of ['src/assets/guides', 'public/email/guides', '.vercel/output/static']) {
      const duplicates = files(path.join(root, 'apps', app, directory)).filter(file =>
        /\.(?:png|webp|avif|jpe?g)$/i.test(file)
        && slugs.some(slug => path.basename(file).startsWith(`${slug}.`)),
      )
      assert.deepEqual(duplicates, [], `${app}/${directory} todavía contiene portadas locales`)
    }
  }
})

test('el catálogo y las cuatro landings publican portadas directas de R2', () => {
  const routes = [
    ['web', 'guias-practicas-brainstorming', slugs.length],
    ...['posicionar-marca-google', 'mandamientos-community-manager', 'plataformas-esenciales-ecommerce', 'construir-pagina-web-5-pasos'].map(slug => ['blog', `guias/${slug}`, 1]),
  ]
  for (const [app, route, minimum] of routes) {
    const html = readFileSync(path.join(root, 'apps', app, '.vercel/output/static', route, 'index.html'), 'utf8')
    const direct = [...html.matchAll(/<img\b[^>]*\bsrc="https:\/\/files\.brainstorming\.la\/image\//g)]
    assert.ok(direct.length >= minimum, `${app}/${route}: faltan portadas directas de R2`)
    assert.ok(!html.includes('url=https%3A%2F%2Ffiles.brainstorming.la%2Fimage%2F'), `${app}/${route}: todavía usa el optimizador de Vercel para las guías`)
  }
})
