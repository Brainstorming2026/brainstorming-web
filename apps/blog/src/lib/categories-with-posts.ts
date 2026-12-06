import type { Category, Post } from '@/data/posts'

/**
 * Solo las categorías con al menos un artículo publicado: el menú y las páginas de categoría no llevan a vacíos.
 * Sale del contenido publicado, así que una categoría aparece sola al publicar su primer artículo.
 */
export function categoriesWithPosts(all: readonly Category[], posts: readonly Pick<Post, 'category'>[]): Category[] {
  return all.filter(category => posts.some(post => post.category === category.label))
}
