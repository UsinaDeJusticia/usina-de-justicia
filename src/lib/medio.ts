import type { Tag } from '@/types'

/**
 * Nombre del medio de una nota: su primera etiqueta (convención editorial,
 * ver docs/GUIA-PUBLICAR.md), salteando las que solo sirven para fijarla en
 * la portada (`destacado-portada`, `destacado-hasta-AAAA-MM-DD`).
 */
export function nombreDelMedio(tags: Tag[]): string | undefined {
  return tags.find(({ slug }) => !/^destacado-(portada$|hasta-)/.test(slug))?.nombre
}
