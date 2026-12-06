import type { ImageMetadata } from 'astro'
import { guideCoverUrl, guidePdfUrl } from '../../../../config/guide-files.ts'

export interface Guide {
  slug: string
  image: ImageMetadata | string
  /** Enlace de la categoría del CMS (la misma taxonomía de los artículos y del menú Soluciones). */
  category: string
  categoryLabel: string
  /** Posición de la categoría en el CMS; ordena el filtro del catálogo. */
  categoryOrder: number
  title: string
  /** Ruta local (corte estático) o URL publicada y validada del CMS. */
  pdf: string
  featured?: boolean
}

/** Categorías del catálogo de respaldo, con el mismo enlace y orden que en el CMS. */
const fallbackCategories = {
  'inbound-marketing': { label: 'Inbound Marketing', order: 2 },
  'smart-selling': { label: 'Smart Selling', order: 3 },
  'branding': { label: 'Branding', order: 6 },
  'desarrollo-web': { label: 'Desarrollo web', order: 7 },
} as const

type FallbackGuide = Omit<Guide, 'categoryLabel' | 'categoryOrder' | 'category'> & { category: keyof typeof fallbackCategories }

// Catálogo de respaldo sin copias de portadas ni PDF locales.
const fallbackGuides: FallbackGuide[] = [
  { slug: '8-secretos-crear-tu-logo', image: guideCoverUrl('8-secretos-crear-tu-logo'), category: 'branding', title: '8 secretos que tu diseñador nunca te dirá al momento de crear tu logo (el #6 lo aplicó Coca Cola)', pdf: guidePdfUrl('8-secretos-crear-tu-logo'), featured: true },
  { slug: 'medidas-imagenes-facebook', image: guideCoverUrl('medidas-imagenes-facebook'), category: 'branding', title: 'Medidas de imágenes en Facebook', pdf: guidePdfUrl('medidas-imagenes-facebook') },
  { slug: 'medidas-imagenes-instagram', image: guideCoverUrl('medidas-imagenes-instagram'), category: 'branding', title: 'Medidas de imágenes en Instagram', pdf: guidePdfUrl('medidas-imagenes-instagram') },
  { slug: 'construir-pagina-web-5-pasos', image: guideCoverUrl('construir-pagina-web-5-pasos'), category: 'desarrollo-web', title: '¡Finalmente! Cómo construir tu página web en 5 simples pasos… que hasta un niño podría aplicar', pdf: guidePdfUrl('construir-pagina-web-5-pasos') },
  { slug: 'posicionar-marca-google', image: guideCoverUrl('posicionar-marca-google'), category: 'desarrollo-web', title: '¡Revelado! Cómo colocar tu marca en los primeros lugares de Google… y competir con los más grandes', pdf: guidePdfUrl('posicionar-marca-google') },
  { slug: 'plataformas-esenciales-ecommerce', image: guideCoverUrl('plataformas-esenciales-ecommerce'), category: 'desarrollo-web', title: '¡4 plataformas esenciales para la creación de tu Ecommerce, que necesitas conocer para empezar a vender AHORA!', pdf: guidePdfUrl('plataformas-esenciales-ecommerce') },
  { slug: 'pasos-lanzamiento-ecommerce', image: guideCoverUrl('pasos-lanzamiento-ecommerce'), category: 'desarrollo-web', title: '8 pasos cruciales a tener en cuenta para el lanzamiento de tu Ecommerce… ¡sin morir en el intento!', pdf: guidePdfUrl('pasos-lanzamiento-ecommerce'), featured: true },
  { slug: 'consejos-one-page-efectiva', image: guideCoverUrl('consejos-one-page-efectiva'), category: 'desarrollo-web', title: '8 consejos fundamentales para desarrollar una One Page efectiva, que tus usuarios amarán', pdf: guidePdfUrl('consejos-one-page-efectiva') },
  { slug: 'plantillas-landing-page', image: guideCoverUrl('plantillas-landing-page'), category: 'desarrollo-web', title: '15 Plantillas gratuitas para crear una landing page', pdf: guidePdfUrl('plantillas-landing-page') },
  { slug: 'checklist-tienda-virtual', image: guideCoverUrl('checklist-tienda-virtual'), category: 'desarrollo-web', title: 'Checklist de 10 elementos indispensables en tu tienda virtual', pdf: guidePdfUrl('checklist-tienda-virtual') },
  { slug: 'plantilla-publico-objetivo', image: guideCoverUrl('plantilla-publico-objetivo'), category: 'inbound-marketing', title: 'Plantilla que te ayudará a definir tu público objetivo', pdf: guidePdfUrl('plantilla-publico-objetivo') },
  { slug: 'indicadores-campana-digital', image: guideCoverUrl('indicadores-campana-digital'), category: 'inbound-marketing', title: '¡7 indicadores esenciales que NO debes ignorar, si quieres garantizar el éxito de tu campaña digital!', pdf: guidePdfUrl('indicadores-campana-digital') },
  { slug: 'plan-de-medios-perfecto', image: guideCoverUrl('plan-de-medios-perfecto'), category: 'inbound-marketing', title: '¿Cómo elaborar un plan de medios perfecto?', pdf: guidePdfUrl('plan-de-medios-perfecto'), featured: true },
  { slug: 'plantilla-campanas-busqueda-google', image: guideCoverUrl('plantilla-campanas-busqueda-google'), category: 'inbound-marketing', title: 'Plantilla para organizar tus campañas en la red de búsqueda de Google', pdf: guidePdfUrl('plantilla-campanas-busqueda-google') },
  { slug: 'kpi-facebook', image: guideCoverUrl('kpi-facebook'), category: 'inbound-marketing', title: 'Los KPI más importantes de Facebook', pdf: guidePdfUrl('kpi-facebook') },
  { slug: 'plantilla-buyer-persona', image: guideCoverUrl('plantilla-buyer-persona'), category: 'inbound-marketing', title: 'Plantilla para crear un Buyer Persona', pdf: guidePdfUrl('plantilla-buyer-persona') },
  { slug: 'contenido-impactante-instagram', image: guideCoverUrl('contenido-impactante-instagram'), category: 'inbound-marketing', title: '¡5 tips para crear contenido impactante en Instagram, que te harán generar miles de leads!', pdf: guidePdfUrl('contenido-impactante-instagram') },
  { slug: 'mandamientos-community-manager', image: guideCoverUrl('mandamientos-community-manager'), category: 'inbound-marketing', title: '16 mandamientos para ser un buen Community Manager', pdf: guidePdfUrl('mandamientos-community-manager') },
  { slug: 'mejorar-estrategia-redes-sociales', image: guideCoverUrl('mejorar-estrategia-redes-sociales'), category: 'inbound-marketing', title: '5 tips para mejorar tu estrategia en redes sociales', pdf: guidePdfUrl('mejorar-estrategia-redes-sociales') },
  { slug: 'historias-instagram', image: guideCoverUrl('historias-instagram'), category: 'inbound-marketing', title: '7 ideas para inspirar tus historias de Instagram', pdf: guidePdfUrl('historias-instagram') },
  { slug: 'errores-marketing-digital', image: guideCoverUrl('errores-marketing-digital'), category: 'inbound-marketing', title: '5 errores en el Marketing Digital, que debes dejar de cometer AHORA', pdf: guidePdfUrl('errores-marketing-digital') },
  { slug: 'contratar-equipo-trabajo-exitoso', image: guideCoverUrl('contratar-equipo-trabajo-exitoso'), category: 'inbound-marketing', title: 'La receta infalible de Google para contratar un equipo de trabajo exitoso', pdf: guidePdfUrl('contratar-equipo-trabajo-exitoso') },
  { slug: 'likes-no-generan-ventas', image: guideCoverUrl('likes-no-generan-ventas'), category: 'inbound-marketing', title: '¿Necesitas más likes en tus post para generar más ventas, cierto? ¡FALSO!', pdf: guidePdfUrl('likes-no-generan-ventas') },
  { slug: 'preguntas-contratar-proveedor', image: guideCoverUrl('preguntas-contratar-proveedor'), category: 'inbound-marketing', title: 'Impactante reporte revela 5 preguntas que deberías realizar antes de contratar a un proveedor de servicios digitales', pdf: guidePdfUrl('preguntas-contratar-proveedor') },
  { slug: 'prospectos-aliados-de-por-vida', image: guideCoverUrl('prospectos-aliados-de-por-vida'), category: 'smart-selling', title: '7 infalibles pasos para hacer de tus prospectos un aliado de por vida', pdf: guidePdfUrl('prospectos-aliados-de-por-vida') },
  { slug: 'conseguir-clientes-en-linea', image: guideCoverUrl('conseguir-clientes-en-linea'), category: 'smart-selling', title: '5 sencillos pasos para conseguir más clientes en línea, ¡que harán estallar tus ventas!', pdf: guidePdfUrl('conseguir-clientes-en-linea') },
]

export const guides: Guide[] = fallbackGuides.map(guide => ({
  ...guide,
  categoryLabel: fallbackCategories[guide.category].label,
  categoryOrder: fallbackCategories[guide.category].order,
}))
