import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { elegirHechos } from '../mapa.ts'

const ahora = new Date('2026-12-28T15:00:00Z')
const base = {
  id: '1',
  titulo: 'Título con el nombre de Fulano',
  medio: 'El Día',
  url_cobertura: 'https://medio.test/nota',
  provincia: 'Buenos Aires',
  ciudad: 'Berisso',
  fecha_hecho: '2026-12-20',
  confianza: 'VERIFICADO',
  codigo_snic: '1',
}

describe('elegirHechos', () => {
  it('no deja pasar el título original, que puede traer nombres', () => {
    assert.deepEqual(elegirHechos([base], ahora), [
      { id: '1', fecha: '2026-12-20', lugar: 'Berisso, Buenos Aires', medio: 'El Día', url: 'https://medio.test/nota' },
    ])
  })

  it('descarta lo no revisado, lo que no es homicidio doloso, lo viejo y lo que no tiene fuente', () => {
    const afuera = [
      { confianza: 'PRELIMINAR' },
      { codigo_snic: '3' },
      { fecha_hecho: '2026-11-01' },
      { fecha_hecho: '2027-01-05' },
      { url_cobertura: null },
      { titulo: 'Excarcelaron al vecino que abatió a un ladrón' },
    ].map((cambio) => ({ ...base, ...cambio }))
    assert.deepEqual(elegirHechos(afuera, ahora), [])
  })

  it('muestra los cinco más nuevos y no repite la provincia si falta la localidad', () => {
    const dias = ['10', '15', '12', '20', '18', '11'].map((d) => ({ ...base, id: d, ciudad: null, fecha_hecho: `2026-12-${d}` }))
    const elegidos = elegirHechos(dias, ahora)
    assert.deepEqual(elegidos.map((h) => h.id), ['20', '18', '15', '12', '11'])
    assert.equal(elegidos[0].lugar, 'Buenos Aires')
  })
})
