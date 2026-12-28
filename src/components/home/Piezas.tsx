import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { urlParaAncho } from '@/lib/imagenes'
import { cn } from '@/lib/utils'
import type { Articulo, ImageAsset } from '@/types'

// Piezas que comparten los bloques de la portada.

export const focusPortada =
  'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-navy-600'

export function Fecha({ iso }: { iso: string }) {
  const fecha = new Date(iso)
  const texto = fecha.toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    ...(fecha.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }),
  })
  return <time dateTime={iso.slice(0, 10)}>{texto}</time>
}

export function Meta({ nota, rotulo, className }: { nota: Articulo; rotulo?: string; className?: string }) {
  return (
    <p className={cn('mb-1 text-body-sm leading-snug text-grey-700', className)}>
      {rotulo && <b className="mr-2 text-navy-600">{rotulo}</b>}
      <Fecha iso={nota.fechaPublicacion} />
    </p>
  )
}

export function EnlaceNota({ nota }: { nota: Articulo }) {
  return (
    <Link
      href={`/noticias/${nota.slug}`}
      className={cn('text-ink hover:text-ink hover:underline hover:decoration-1 hover:underline-offset-[0.14em]', focusPortada)}
    >
      {nota.titulo}
    </Link>
  )
}

export function Foto({
  imagen,
  ancho,
  sizes,
  className,
  priority = false,
}: {
  imagen: ImageAsset | undefined
  ancho: number
  sizes: string
  className: string
  priority?: boolean
}) {
  const src = urlParaAncho(imagen, ancho)
  if (!imagen || !src) return null
  // Las fotos muy verticales (placas, capturas de celular) tienen la cara al
  // medio; en el resto suele estar en el tercio de arriba.
  const muyVertical = imagen.height > imagen.width * 1.5
  return (
    <div className={cn('relative overflow-hidden bg-navy-50', className)}>
      <Image
        src={src}
        alt={imagen.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn('object-cover', muyVertical ? 'object-center' : 'object-[50%_28%]')}
      />
    </div>
  )
}

export function Cabecera({
  id,
  titulo,
  href,
  enlace,
  clara = false,
  className,
}: {
  id: string
  titulo: string
  href: string
  enlace: string
  clara?: boolean
  className?: string
}) {
  return (
    <div className={cn('mb-4 flex flex-wrap items-baseline justify-between gap-x-5 border-t-2 pt-2.5', clara ? 'border-white' : 'border-ink')}>
      <h2 id={id} className={cn('font-titular text-[1.75rem] font-semibold leading-tight', clara ? 'text-white' : 'text-ink', className)}>
        {titulo}
      </h2>
      <Link
        href={href}
        className={cn(
          'inline-flex min-h-11 items-center gap-1 text-sm font-bold',
          clara ? 'text-white hover:text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white' : cn('text-navy-600', focusPortada)
        )}
      >
        {enlace}
        <ChevronRight size={16} aria-hidden />
      </Link>
    </div>
  )
}
