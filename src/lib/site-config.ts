// ============================================
// src/lib/site-config.ts
// ============================================

export const siteConfig = {
  name: 'Usina de Justicia',
  description: 'Defensa de los derechos de las víctimas del delito en Argentina',
  url: 'https://www.usinadejusticia.org.ar',
  // Ruta fija que expone src/app/opengraph-image.tsx (ImageResponse
  // generado, no un archivo estático) — reemplaza la referencia a un .jpg
  // que nunca existió en public/images.
  ogImage: '/opengraph-image',
  locale: 'es_AR',

  contact: {
    email: 'info@usinadejusticia.org.ar',
    phone: '+54 11 6422-2228',
    // Deep link de WhatsApp para el mismo teléfono de arriba (prefijo 54 +
    // 9 de celular argentino + característica 11 + número, sin espacios ni
    // guiones). Si no es el número real de WhatsApp de la organización,
    // ajustar acá.
    whatsapp: 'https://wa.me/5491164222228',
    address: '',
  },

  social: {
    instagram: 'https://www.instagram.com/usinadejusticia/?hl=es',
    facebook: 'https://www.facebook.com/usinadejusticia/?locale=es_LA',
    tiktok: 'https://www.tiktok.com/@usinadejusticia1',
    twitter: 'https://x.com/UsinadeJusticia',
  },

  // Sub-marca con sitio propio (ivujus.org.ar) — no vive en este Next.js app.
  externalLinks: {
    ivujus: 'https://ivujus.org.ar/',
  },

  // Los tres ejes de la asociación: los usan la página 404 y el índice en
  // Markdown para agentes (/api/md). El menú visible es `secciones`.
  mainNav: [
    { label: 'Acompañamiento', href: '/acompanamiento' },
    { label: 'Incidencia', href: '/incidencia' },
    { label: 'Formación e investigación', href: '/formacion-e-investigacion' },
  ],

  // Secciones del diario (menú de todas las páginas).
  secciones: [
    { label: 'Historias', href: '/noticias/categoria/historias' },
    { label: 'Acompañamiento', href: '/noticias/categoria/acompanamiento' },
    { label: 'Incidencia', href: '/noticias/categoria/incidencia' },
    { label: 'Prensa', href: '/noticias/categoria/prensa' },
    { label: 'En los medios', href: '/noticias/categoria/en-los-medios' },
    { label: 'Quiénes somos', href: '/nosotros' },
  ],

  headerCta: {
    help: { label: 'Necesito ayuda', href: '/necesito-ayuda' },
    donate: { label: 'Donar', href: '/donar' },
  },

  footerNav: {
    familias: [
      { label: 'Qué hacer en primer lugar', href: '/necesito-ayuda' },
      { label: 'Acompañamiento', href: '/acompanamiento' },
      { label: 'Guías para familias', href: '/acompanamiento#guias-para-familias' },
      { label: 'Encuentros abiertos', href: '/encuentros' },
    ],
    asociacion: [
      { label: 'Quiénes somos', href: '/nosotros' },
      { label: 'Equipo', href: '/nosotros/equipo' },
      { label: 'Incidencia', href: '/incidencia' },
      { label: 'Transparencia institucional', href: '/nosotros/transparencia' },
      { label: 'Contacto', href: '/contacto' },
    ],
    formacion: [
      { label: 'Formación e investigación', href: '/formacion-e-investigacion' },
      { label: 'IVUJUS', href: 'https://ivujus.org.ar/' },
      { label: 'Mapa del delito', href: 'https://mapa-delito-usina.vercel.app' },
      { label: 'Informes y guías', href: '/recursos' },
      { label: 'Todas las noticias', href: '/noticias' },
      { label: 'Archivo de publicaciones', href: '/observatorio' },
    ],
    legal: [
      { label: 'Política de Privacidad', href: '/legal/privacidad' },
      { label: 'Términos de Uso', href: '/legal/terminos' },
    ],
  },
}
