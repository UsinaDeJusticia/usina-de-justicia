import Image from 'next/image'
import Link from 'next/link'
import { Cabecera } from './Piezas'

// Portado de design-system/home/Testimonios.jsx. Copy aprobado (nombres,
// fechas y lugares no se inventan ni se editan).
// Regla de contenido vinculante: nombre completo + mes/año del hecho,
// nunca recortado.
//
// El caso "Néstor Alejandro Valdez" se retiró (19-ago-2026): no tiene
// fuente rastreable en el inventario de WordPress y Emanuel confirmó que
// no hay más registros disponibles — queda incompleto, se saca en vez de
// dejarlo sin poder verificar.
//
// Fotos (26-ago-2026): las de Zoe, Lucinda, Emiliano y Jonathan salen de la
// imagen destacada del post "Historia de..." correspondiente en WordPress
// (categoría "historias"), verificadas una por una vía REST API antes de
// usarlas. Las de Pablo, Isaías y Nadia las consiguió Emanuel directo (fotos
// personales reales, no las gráficas de campaña que traía WordPress para
// esos tres) y las subió al propio WordPress; Emanuel ya había confirmado el
// consentimiento de las familias para las 7. Los 7 recortes a proporción
// 3:4 se hicieron centrados en la cara, no al centro geométrico de la
// imagen original (con sharp, ver commit) — varias fuentes son selfies o
// primeros planos donde el centro geométrico no coincide con la cara.
//
// Lugares (28-dic-2026): corregidos según la nota publicada de cada caso. Los
// anteriores venían de la maqueta del design system y no coincidían.
// Nadia Arrieta va sin enlace hasta que se corrija el título de su nota.
const testimonios: Array<{ nombre: string; fecha: string; lugar: string; foto: string; nota?: string }> = [
  {
    nombre: 'Zoe Nerea Cortez',
    fecha: 'asesinada en marzo de 2020',
    lugar: 'Monte Grande',
    foto: '/images/testimonios/zoe-nerea-cortez.jpg',
    nota: 'caso-zoe-nerea',
  },
  {
    nombre: 'Pablo Flores',
    fecha: 'asesinado en octubre de 2020',
    lugar: 'Virrey del Pino',
    foto: '/images/testimonios/pablo-flores.jpg',
    nota: 'caso-pablo-flores',
  },
  {
    nombre: 'Lucinda Palavecino',
    fecha: 'asesinada en julio de 2020',
    lugar: 'Merlo',
    foto: '/images/testimonios/lucinda-palavecino.jpg',
    nota: 'caso-lucinda-palavecino',
  },
  {
    nombre: 'Emiliano Pereyra Suárez',
    fecha: 'asesinado en agosto de 2019',
    lugar: 'Villa Luzuriaga',
    foto: '/images/testimonios/emiliano-pereyra-suarez.jpg',
    nota: 'caso-emiliano-pereyra',
  },
  {
    nombre: 'Nadia Arrieta',
    fecha: 'asesinada en marzo de 2018',
    lugar: 'Villa Tesei',
    foto: '/images/testimonios/nadia-arrieta.jpg',
  },
  {
    nombre: 'Jonathan Lucas Gómez',
    fecha: 'asesinado en marzo de 2020',
    lugar: 'Quilmes',
    foto: '/images/testimonios/jonathan-lucas-gomez.jpg',
    nota: 'historia-de-jonathan-lucas-gomez',
  },
  {
    nombre: 'Isaías Aranda',
    fecha: 'asesinado en octubre de 2018',
    lugar: 'Florencio Varela',
    foto: '/images/testimonios/isaias-aranda.jpg',
    nota: 'caso-isaias-aranda',
  },
]

export function Testimonios() {
  return (
    <section aria-labelledby="historias-titulo" className="bg-navy-900 text-white">
      <div className="mx-auto max-w-[1240px] px-4 pb-10 pt-9 md:px-8">
        <Cabecera
          id="historias-titulo"
          titulo="Sus nombres, sus historias"
          href="/noticias/categoria/historias"
          enlace="Ver todas las historias"
          clara
        />
        <ul
          tabIndex={0}
          aria-label="Personas recordadas"
          className="flex gap-[18px] overflow-x-auto pb-3 [scrollbar-color:var(--color-navy-400)_transparent] [scrollbar-width:thin] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0"
        >
          {testimonios.map((t) => (
            <li key={t.nombre} className="w-[150px] shrink-0 lg:w-auto">
              {/* Ya vienen recortadas a este tamaño: sin pasar por el optimizador. */}
              <Image src={t.foto} alt={t.nombre} width={330} height={440} unoptimized className="aspect-[3/4] w-full object-cover" />
              <p className="mb-1.5 mt-3 font-titular text-[1.1875rem] font-semibold leading-tight">
                {t.nota ? (
                  <Link
                    href={`/noticias/${t.nota}`}
                    className="text-white hover:text-white hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
                  >
                    {t.nombre}
                  </Link>
                ) : (
                  t.nombre
                )}
              </p>
              <p className="text-body-sm leading-snug text-navy-200">{t.fecha}</p>
              <p className="text-body-sm leading-snug text-navy-200">{t.lugar}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
