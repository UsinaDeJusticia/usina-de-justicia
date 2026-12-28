import { ChevronRight } from 'lucide-react'
import { MAPA_URL, type HechoReciente } from '@/lib/mapa'
import { cn } from '@/lib/utils'
import { Fecha, focusPortada } from './Piezas'

/** Últimos homicidios verificados del mapa del delito: fecha, lugar y fuente. */
export function HechosDelMapa({ hechos }: { hechos: HechoReciente[] }) {
  if (hechos.length === 0) return null
  return (
    <section aria-labelledby="mapa-titulo" className="mx-auto max-w-[1240px] px-4 pt-9 md:px-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 border-t-2 border-ink pt-2.5">
        <h2 id="mapa-titulo" className="font-titular text-[1.75rem] font-semibold leading-tight text-ink">
          Últimos homicidios registrados
        </h2>
        <a href={MAPA_URL} className={cn('inline-flex min-h-11 items-center gap-1 text-sm font-bold text-navy-600', focusPortada)}>
          Ver el mapa del delito
          <ChevronRight size={16} aria-hidden />
        </a>
      </div>
      <p className="mb-4 max-w-[64ch] text-body-sm leading-snug text-grey-700">
        Casos cubiertos por más de un medio o revisados por Usina de Justicia. No son todos los homicidios del país.
      </p>
      <ul className="divide-y divide-grey-300 border-t border-grey-300 lg:grid lg:grid-cols-5 lg:divide-x lg:divide-y-0 lg:pt-4">
        {hechos.map((hecho) => (
          <li key={hecho.id} className="py-3 lg:px-4 lg:py-0 lg:first:pl-0 lg:last:pr-0">
            <p className="text-body-sm leading-snug text-grey-700">
              {/* Mediodía: con la fecha sola, el huso horario la corre al día anterior. */}
              <Fecha iso={`${hecho.fecha}T12:00:00`} />
            </p>
            <h3 className="mt-1 font-titular text-[1.1875rem] font-semibold leading-snug text-pretty text-ink">{hecho.lugar}</h3>
            <a
              href={hecho.url}
              aria-label={`Fuente: ${hecho.medio}, caso de ${hecho.lugar}`}
              className={cn('inline-flex min-h-11 items-center text-sm text-navy-600 underline underline-offset-2', focusPortada)}
            >
              Fuente: {hecho.medio}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
