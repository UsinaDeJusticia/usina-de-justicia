// ============================================
// src/lib/mapa.ts
// Últimos homicidios del mapa del delito, para la portada. Solo salen los
// VERIFICADO (tres o más notas de al menos dos medios, o revisados por Usina)
// y nunca el título de la nota original: suele traer nombres.
// ============================================

export const MAPA_URL = 'https://mapa-delito-usina.vercel.app'

const CANTIDAD = 5
const DIAS = 30
const HOMICIDIO_DOLOSO = '1' // código SNIC

// La portada es de las víctimas: queda afuera quien murió mientras delinquía.
const NO_ES_VICTIMA = /ladr[oó]n|delincuente|asaltante|narco/i

interface HechoDelMapa {
  id: string
  titulo: string | null
  medio: string | null
  url_cobertura: string | null
  provincia: string | null
  ciudad: string | null
  fecha_hecho: string | null
  confianza: string
  codigo_snic: string | null
}

export interface HechoReciente {
  id: string
  fecha: string
  lugar: string
  medio: string
  url: string
}

export function elegirHechos(hechos: HechoDelMapa[], ahora: Date = new Date()): HechoReciente[] {
  const hasta = ahora.toISOString().slice(0, 10)
  const desde = new Date(ahora.getTime() - DIAS * 86_400_000).toISOString().slice(0, 10)

  return hechos
    .flatMap((h) => {
      if (h.confianza !== 'VERIFICADO' || h.codigo_snic !== HOMICIDIO_DOLOSO) return []
      if (!h.fecha_hecho || h.fecha_hecho < desde || h.fecha_hecho > hasta) return []
      if (!h.provincia || !h.medio || !h.url_cobertura?.startsWith('https://')) return []
      if (NO_ES_VICTIMA.test(h.titulo ?? '')) return []
      const lugar = h.ciudad && h.ciudad !== h.provincia ? `${h.ciudad}, ${h.provincia}` : h.provincia
      return [{ id: h.id, fecha: h.fecha_hecho, lugar, medio: h.medio, url: h.url_cobertura }]
    })
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .slice(0, CANTIDAD)
}

/** Si el mapa no responde devuelve una lista vacía: la portada sale sin ese bloque. */
export async function getHechosRecientes(): Promise<HechoReciente[]> {
  try {
    const res = await fetch(`${MAPA_URL}/api/mapa/hechos-medios`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return []
    const { hechos } = (await res.json()) as { hechos: HechoDelMapa[] }
    return elegirHechos(hechos)
  } catch {
    return []
  }
}
