import { generatePageMetadata, homeLanguageAlternates } from '@/lib/metadata'
import { getArticulosBySection, getArticulosByTagSlug } from '@/lib/wordpress'
import { getHechosRecientes } from '@/lib/mapa'
import { armarPortada, bajadaCompleta } from '@/lib/portada'
import { Cabecera, EnlaceNota, Foto, Meta } from '@/components/home/Piezas'
import { HechosDelMapa } from '@/components/home/HechosDelMapa'
import { ListaMedios } from '@/components/home/ListaMedios'
import { Testimonios } from '@/components/home/Testimonios'

export const metadata = generatePageMetadata({
  title: 'Asociación Civil por los derechos de las víctimas de homicidio y femicidio',
  description:
    'Usina de Justicia es una asociación civil que defiende los derechos de las víctimas de homicidio y femicidio en Argentina. Acompañamos familias, promovemos reformas legislativas y trabajamos por una justicia con perspectiva de víctima.',
  path: '/',
  languages: homeLanguageAlternates,
  // Home vive en el mismo segmento que el layout raíz que define el title
  // template — el único caso en que ese template NO se aplica (ver el
  // comentario de `appendSiteName` en src/lib/metadata.ts) — así que necesita
  // el sufijo agregado acá para no quedar sin él.
  appendSiteName: true,
})

async function cargarPortada() {
  const seccion = (slug: Parameters<typeof getArticulosBySection>[0]) =>
    getArticulosBySection(slug, { perPage: 12 }).then((r) => r.data)

  // Sin `catch` en las secciones, a propósito: si WordPress no responde, Next
  // conserva la última portada buena en vez de publicar una vacía.
  const [destacadas, historias, acompanamiento, incidencia, prensa, enLosMedios] = await Promise.all([
    getArticulosByTagSlug('destacado-portada', { perPage: 12 }, 'slug').then((r) => r.data).catch(() => []),
    seccion('historias'),
    seccion('acompanamiento'),
    seccion('incidencia'),
    seccion('prensa'),
    seccion('en-los-medios'),
  ])
  return armarPortada({ destacadas, historias, acompanamiento, incidencia, prensa, enLosMedios })
}

const contenedor = 'mx-auto max-w-[1240px] px-4 md:px-8'
const bajada = 'mt-2 max-w-[64ch] text-base leading-normal text-grey-800'
const titulo = 'font-titular font-semibold tracking-[-0.008em] text-pretty'

export default async function Home() {
  const [portada, hechos] = await Promise.all([cargarPortada(), getHechosRecientes()])
  const { principal, ultimas, casos, leyes, prensa, enLosMedios } = portada

  return (
    <>
      <h1 className={`${contenedor} pt-4 font-titular text-base font-medium leading-snug text-navy-600 md:text-center md:text-lg`}>
        Noticias, casos y derechos de las víctimas de homicidio y femicidio
      </h1>

      {principal && (
        <section
          aria-label="Noticias principales"
          className={`${contenedor} grid gap-x-7 gap-y-5 pb-8 pt-4 md:grid-cols-[minmax(0,2.25fr)_minmax(0,1fr)]`}
        >
          <article>
            <Foto
              imagen={principal.imagenDestacada}
              ancho={1024}
              sizes="(min-width: 768px) 800px, 100vw"
              className="-mx-4 aspect-video md:mx-0"
              priority
            />
            <Meta nota={principal} rotulo={principal.categoria.nombre} className="mb-2 mt-3.5" />
            <h2 className="font-titular text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-pretty">
              <EnlaceNota nota={principal} />
            </h2>
            {principal.extracto && <p className={`${bajada} text-lg`}>{bajadaCompleta(principal.extracto)}</p>}
          </article>

          <div className="md:border-l md:border-grey-300 md:pl-7">
            <h2 className="border-b-2 border-ink pb-2.5 font-titular text-xl font-semibold">Últimas noticias</h2>
            <ul className="divide-y divide-grey-300">
              {ultimas.map((nota) => (
                <li key={nota.slug} className="py-3">
                  <Meta nota={nota} rotulo={nota.categoria.nombre} />
                  <h3 className={`${titulo} text-[1.1875rem] leading-tight`}>
                    <EnlaceNota nota={nota} />
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {casos.length > 0 && (
        <section aria-labelledby="casos-titulo" className={`${contenedor} pb-9`}>
          <Cabecera
            id="casos-titulo"
            titulo="Casos que acompañamos"
            href="/noticias/categoria/acompanamiento"
            enlace="Ver todos los casos"
          />
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-6 lg:grid-cols-4">
            {casos.map((nota) => (
              <article key={nota.slug}>
                <Foto
                  imagen={nota.imagenDestacada}
                  ancho={560}
                  sizes="(min-width: 1024px) 290px, 50vw"
                  className="aspect-[7/8]"
                />
                <Meta nota={nota} className="mt-2.5" />
                <h3 className={`${titulo} text-lg leading-tight sm:text-[1.3125rem]`}>
                  <EnlaceNota nota={nota} />
                </h3>
              </article>
            ))}
          </div>
        </section>
      )}

      <Testimonios />

      <HechosDelMapa hechos={hechos} />

      {leyes.length > 0 && (
        <section aria-labelledby="leyes-titulo" className={`${contenedor} pb-8 pt-9`}>
          <Cabecera
            id="leyes-titulo"
            titulo="Leyes y Justicia"
            href="/noticias/categoria/incidencia"
            enlace="Ver todas las notas de incidencia"
          />
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
            {leyes.map((nota, i) => (
              <article
                key={nota.slug}
                className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : 'border-t border-grey-300 pt-3.5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0'}
              >
                <Foto
                  imagen={nota.imagenDestacada}
                  ancho={i === 0 ? 768 : 480}
                  sizes={i === 0 ? '(min-width: 1024px) 580px, 100vw' : '(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw'}
                  className="mb-2.5 aspect-[8/5]"
                />
                <Meta nota={nota} />
                <h3 className={`${titulo} leading-[1.14] ${i === 0 ? 'text-[1.625rem] sm:text-[2rem]' : 'text-[1.4375rem]'}`}>
                  <EnlaceNota nota={nota} />
                </h3>
                {nota.extracto && <p className={bajada}>{bajadaCompleta(nota.extracto)}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      <div className={`${contenedor} grid gap-7 pb-11 md:grid-cols-2`}>
        <ListaMedios
          id="prensa-titulo"
          titulo="Nuestra voz en los medios"
          href="/noticias/categoria/prensa"
          enlace="Ver prensa"
          notas={prensa}
        />
        <ListaMedios
          id="medios-titulo"
          titulo="Qué publican otros medios"
          href="/noticias/categoria/en-los-medios"
          enlace="Ver en los medios"
          notas={enLosMedios}
        />
      </div>
    </>
  )
}
