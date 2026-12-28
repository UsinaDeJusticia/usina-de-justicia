// ============================================
// src/lib/portada.ts
// Qué nota va en cada bloque de la portada. Función pura: recibe las notas
// ya pedidas a WordPress y no repite ninguna entre bloques.
// ============================================

import type { Articulo } from '@/types'

export interface NotasPorSeccion {
  destacadas: Articulo[]
  historias: Articulo[]
  acompanamiento: Articulo[]
  incidencia: Articulo[]
  prensa: Articulo[]
  enLosMedios: Articulo[]
}

export interface Portada {
  principal: Articulo | undefined
  ultimas: Articulo[]
  casos: Articulo[]
  leyes: Articulo[]
  prensa: Articulo[]
  enLosMedios: Articulo[]
}

// Notas de Historias o Acompañamiento que no cuentan el caso de una persona
// (convocatorias, escritos judiciales, notas sobre leyes).
const NO_ES_UN_CASO = /reuni[oó]n|imputabilidad|amicus/i

const fechaArgentina = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Argentina/Buenos_Aires',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** La etiqueta `destacado-hasta-AAAA-MM-DD` saca la nota de la tapa al otro día. */
function destaqueVigente(nota: Articulo, hoy: string): boolean {
  return !nota.tags.some(({ slug }) => {
    const hasta = /^destacado-hasta-(\d{4}-\d{2}-\d{2})$/.exec(slug)?.[1]
    return hasta !== undefined && hasta < hoy
  })
}

/** El extracto llega cortado por largo («…caso concreto. Qué...»). En la
 * portada se muestra hasta la última oración completa, si hay alguna. */
export function bajadaCompleta(extracto: string): string {
  if (!/(\.\.\.|…)$/.test(extracto)) return extracto
  return /^[\s\S]*\p{L}{4,}\.(?=\s+[\p{Lu}¿¡«"])|^[\s\S]*\d\.(?=\s+[\p{Lu}¿¡«"])/u.exec(extracto)?.[0] ?? extracto
}

export function armarPortada(notas: NotasPorSeccion, ahora: Date = new Date()): Portada {
  const hoy = fechaArgentina.format(ahora)
  const usadas = new Set<string>()

  const tomar = (candidatas: Articulo[], cantidad: number) => {
    const elegidas: Articulo[] = []
    for (const nota of candidatas) {
      if (elegidas.length === cantidad) break
      if (usadas.has(nota.slug)) continue
      usadas.add(nota.slug)
      elegidas.push(nota)
    }
    return elegidas
  }
  const porFecha = (lista: Articulo[]) =>
    [...lista].sort((a, b) => b.fechaPublicacion.localeCompare(a.fechaPublicacion))

  const propias = porFecha([
    ...notas.historias,
    ...notas.acompanamiento,
    ...notas.incidencia,
    ...notas.prensa,
  ])
  const conFoto = (nota: Articulo) => nota.imagenDestacada !== undefined

  const [principal] = tomar(
    [
      ...notas.destacadas.filter((nota) => destaqueVigente(nota, hoy)),
      ...propias.filter(conFoto),
      ...propias,
    ],
    1
  )

  // Los casos se eligen antes que «Últimas noticias»: si no, los más nuevos
  // se irían a esa columna y el bloque quedaría con casos viejos.
  const casos = tomar(
    porFecha([...notas.historias, ...notas.acompanamiento]).filter(
      (nota) => conFoto(nota) && !NO_ES_UN_CASO.test(nota.titulo)
    ),
    4
  )

  return {
    principal,
    casos,
    ultimas: tomar(propias, 6),
    leyes: tomar(notas.incidencia, 3),
    prensa: tomar(notas.prensa, 4),
    enLosMedios: tomar(notas.enLosMedios, 4),
  }
}
