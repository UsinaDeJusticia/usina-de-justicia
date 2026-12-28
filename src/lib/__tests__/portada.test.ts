import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { armarPortada, bajadaCompleta, type NotasPorSeccion } from '../portada.ts'
import { nombreDelMedio } from '../medio.ts'
import type { Articulo } from '../../types/index.ts'

function nota(slug: string, fecha: string, extra: Partial<Articulo> = {}): Articulo {
  return {
    slug,
    titulo: slug,
    fechaPublicacion: `${fecha}T12:00:00`,
    tags: [],
    imagenDestacada: { url: `https://wp.test/${slug}.jpg`, alt: '', width: 1200, height: 800 },
    ...extra,
  } as unknown as Articulo
}

const vacia: NotasPorSeccion = {
  destacadas: [], historias: [], acompanamiento: [], incidencia: [], prensa: [], enLosMedios: [],
}
const ahora = new Date('2026-12-27T15:00:00Z')

describe('bajadaCompleta', () => {
  it('corta en la última oración completa y no confunde abreviaturas', () => {
    assert.equal(bajadaCompleta('Baja en un caso concreto. Qué...'), 'Baja en un caso concreto.')
    assert.equal(bajadaCompleta('El tope que fija la Ley 27.801. Desde Usina...'), 'El tope que fija la Ley 27.801.')
    assert.equal(bajadaCompleta('Denunció al Juzgado N.º 3 de la Dra. Pérez...'), 'Denunció al Juzgado N.º 3 de la Dra. Pérez...')
    assert.equal(bajadaCompleta('Texto entero. Sin cortar.'), 'Texto entero. Sin cortar.')
  })
})

describe('armarPortada', () => {
  it('pone en tapa la nota propia más reciente y no repite notas entre bloques', () => {
    const portada = armarPortada({
      ...vacia,
      historias: [nota('caso-1', '2026-12-22'), nota('caso-2', '2026-12-01')],
      acompanamiento: [nota('caso-1', '2026-12-22'), nota('caso-3', '2026-12-11')],
      incidencia: ['24', '17', '10', '08', '07', '06', '05'].map((d) => nota(`ley-${d}`, `2026-12-${d}`)),
      prensa: [nota('prensa-1', '2026-12-20')],
      enLosMedios: [nota('medio-1', '2026-12-26')],
    }, ahora)

    assert.equal(portada.principal?.slug, 'ley-24')
    assert.deepEqual(portada.casos.map((n) => n.slug), ['caso-1', 'caso-3', 'caso-2'])
    const todas = [portada.principal!, ...portada.casos, ...portada.ultimas, ...portada.leyes, ...portada.prensa, ...portada.enLosMedios]
    assert.equal(new Set(todas.map((n) => n.slug)).size, todas.length)
  })

  it('respeta la nota destacada mientras no venza', () => {
    const incidencia = [nota('reciente', '2026-12-24')]
    const destacada = (hasta: string) =>
      nota('fijada', '2026-10-01', { tags: [{ id: '1', nombre: hasta, slug: `destacado-hasta-${hasta}` }] })

    assert.equal(armarPortada({ ...vacia, incidencia, destacadas: [destacada('2026-12-27')] }, ahora).principal?.slug, 'fijada')
    assert.equal(armarPortada({ ...vacia, incidencia, destacadas: [destacada('2026-12-26')] }, ahora).principal?.slug, 'reciente')
  })

  it('deja fuera de los casos las convocatorias, los escritos y las notas sin foto', () => {
    const { casos } = armarPortada({
      ...vacia,
      incidencia: [nota('tapa', '2026-12-24')],
      acompanamiento: [
        nota('a', '2026-12-20', { titulo: 'REUNIÓN CONSULTIVA PARA VÍCTIMAS' }),
        nota('b', '2026-12-19', { titulo: 'Amicus curiae: un caso' }),
        nota('c', '2026-12-18', { imagenDestacada: undefined }),
        nota('d', '2026-12-17'),
      ],
    }, ahora)
    assert.deepEqual(casos.map((n) => n.slug), ['d'])
  })

  it('no falla sin notas', () => {
    assert.equal(armarPortada(vacia, ahora).principal, undefined)
  })
})

describe('nombreDelMedio', () => {
  const tag = (slug: string, nombre = slug) => ({ id: slug, slug, nombre })
  it('ignora las etiquetas que fijan la nota en la portada', () => {
    assert.equal(nombreDelMedio([tag('destacado-portada'), tag('destacado-hasta-2026-12-31'), tag('infobae', 'Infobae')]), 'Infobae')
    assert.equal(nombreDelMedio([tag('destacado-portada')]), undefined)
    assert.equal(nombreDelMedio([tag('tn', 'TN'), tag('destacado-portada')]), 'TN')
  })
})
