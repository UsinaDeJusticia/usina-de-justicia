import { nombreDelMedio } from '@/lib/medio'
import type { Articulo } from '@/types'
import { Cabecera, EnlaceNota, Meta } from './Piezas'

/** Notas en lista, sin foto. El rótulo es el medio: la primera etiqueta de la
 * nota (misma convención que MencionCard) o, si falta, la categoría. */
export function ListaMedios({ id, titulo, href, enlace, notas }: {
  id: string
  titulo: string
  href: string
  enlace: string
  notas: Articulo[]
}) {
  if (notas.length === 0) return null
  return (
    <section aria-labelledby={id}>
      <Cabecera id={id} titulo={titulo} href={href} enlace={enlace} className="text-[1.375rem]" />
      <ul className="-mt-3 divide-y divide-grey-300">
        {notas.map((nota) => (
          <li key={nota.slug} className="py-3">
            <Meta nota={nota} rotulo={nombreDelMedio(nota.tags) ?? nota.categoria.nombre} />
            <h3 className="font-titular text-[1.1875rem] font-semibold leading-snug text-pretty">
              <EnlaceNota nota={nota} />
            </h3>
          </li>
        ))}
      </ul>
    </section>
  )
}
