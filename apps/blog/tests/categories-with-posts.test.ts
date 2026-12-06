import assert from 'node:assert/strict'
// eslint-disable-next-line test/no-import-node-test
import { test } from 'node:test'
import { categoriesWithPosts } from '../src/lib/categories-with-posts.ts'

const category = (slug: string, label: string) => ({ slug, label, description: '', icon: 'category-procesos' })
const all = [category('growth-planning', 'Growth Planning'), category('branding', 'Branding'), category('smart-selling', 'Smart Selling')]

test('solo quedan las categorías que tienen artículos, en el orden del CMS', () => {
  const result = categoriesWithPosts(all, [{ category: 'Smart Selling' }, { category: 'Growth Planning' }, { category: 'Smart Selling' }])
  assert.deepEqual(result.map(c => c.slug), ['growth-planning', 'smart-selling'])
})

test('una categoría aparece sola al publicar su primer artículo y desaparece sin ninguno', () => {
  assert.deepEqual(categoriesWithPosts(all, []), [])
  assert.deepEqual(categoriesWithPosts(all, [{ category: 'Branding' }]).map(c => c.slug), ['branding'])
})
