import { guidePdfUrl } from '../../../../config/guide-files.ts'

export interface Guide {
  slug: string
  title: string
  /** URL pública del PDF original en R2. */
  pdf: string
}

/** Guías con página propia en el blog. Las demás del catálogo viven en la web. */
export const guides: Guide[] = [
  { slug: 'posicionar-marca-google', title: '¡Revelado! Cómo colocar tu marca en los primeros lugares de Google… y competir con los más grandes', pdf: guidePdfUrl('posicionar-marca-google') },
  { slug: 'mandamientos-community-manager', title: '16 mandamientos para ser un buen Community Manager', pdf: guidePdfUrl('mandamientos-community-manager') },
  { slug: 'plataformas-esenciales-ecommerce', title: '¡4 plataformas esenciales para la creación de tu Ecommerce, que necesitas conocer para empezar a vender AHORA!', pdf: guidePdfUrl('plataformas-esenciales-ecommerce') },
  { slug: 'construir-pagina-web-5-pasos', title: '¡Finalmente! Cómo construir tu página web en 5 simples pasos… que hasta un niño podría aplicar', pdf: guidePdfUrl('construir-pagina-web-5-pasos') },
]

export const GUIDE_LANDER_SLUGS: ReadonlySet<string> = new Set(guides.map(guide => guide.slug))
