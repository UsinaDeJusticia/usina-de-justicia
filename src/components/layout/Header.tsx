'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ChevronRight, Search } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const focusRing =
  'focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-navy-600'

/** La fecha de hoy se calcula en el navegador: las páginas quedan guardadas
 * en caché y desde el servidor saldría la del día en que se generaron. */
function FechaDeHoy() {
  const [fecha, setFecha] = useState('')
  useEffect(() => {
    const texto = new Date().toLocaleDateString('es-AR', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      timeZone: 'America/Argentina/Buenos_Aires',
    })
    setFecha(texto.charAt(0).toUpperCase() + texto.slice(1))
  }, [])
  return <p className="hidden text-sm text-grey-700 md:block">{fecha}</p>
}

export function Header() {
  const pathname = usePathname()
  const { help, donate } = siteConfig.headerCta

  return (
    <>
      <header>
        {pathname !== help.href && (
          <Link
            href={help.href}
            className="flex min-h-11 flex-wrap items-center gap-x-5 gap-y-1 bg-navy-900 px-4 py-2.5 text-body text-white hover:bg-navy-700 hover:text-white hover:no-underline focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-white md:justify-center"
          >
            <span>
              <b>¿Perdiste a un ser querido?</b> Te ofrecemos contención emocional y asesoramiento jurídico gratuitos.
            </span>
            <span className="inline-flex items-center gap-1 font-bold underline underline-offset-2">
              {help.label}
              <ChevronRight size={16} aria-hidden />
            </span>
          </Link>
        )}

        <div className="mx-auto grid max-w-[1240px] grid-cols-[auto_1fr] items-center gap-4 px-4 py-3 md:grid-cols-[1fr_auto_1fr] md:px-8 md:py-4">
          <FechaDeHoy />
          <Link href="/" className={cn('inline-flex rounded-xs', focusRing)}>
            <Image
              src="/images/logo_uj.png"
              alt={siteConfig.name}
              width={172}
              height={75}
              priority
              className="h-12 w-auto md:h-[68px]"
            />
          </Link>
          <div className="flex items-center justify-end gap-2">
            <Link href="/buscar" aria-label="Buscar en el sitio" className={cn('grid size-11 place-items-center rounded-xs text-ink', focusRing)}>
              <Search size={20} aria-hidden />
            </Link>
            <Link
              href={donate.href}
              className={cn('inline-flex min-h-11 items-center rounded-xs bg-navy-700 px-[18px] font-bold text-white hover:bg-navy-900 hover:text-white hover:no-underline', focusRing)}
            >
              {donate.label}
            </Link>
          </div>
        </div>
      </header>

      {/* Fuera del <header>: si no, `sticky` se soltaría al terminar el encabezado. */}
      <nav aria-label="Secciones" className="sticky top-0 z-50 border-y border-ink bg-white text-body font-bold">
        <div className="mx-auto flex max-w-[1240px] items-stretch justify-between gap-2.5 pl-4 md:gap-4 md:px-8">
          <ul className="flex min-w-0 gap-x-4 sm:gap-x-[22px] overflow-x-auto [scrollbar-width:none] lg:gap-x-[30px]">
            {siteConfig.secciones.map(({ href, label }) => {
              const actual = pathname === href
              return (
                <li key={href} className="shrink-0">
                  <Link
                    href={href}
                    aria-current={actual ? 'page' : undefined}
                    className={cn('flex min-h-11 items-center whitespace-nowrap hover:text-navy-600', actual ? 'text-navy-600 underline underline-offset-4' : 'text-ink', focusRing)}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link
            href={help.href}
            className="flex shrink-0 items-center bg-navy-700 px-3 text-white sm:px-4 hover:bg-navy-900 hover:text-white hover:no-underline focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-white"
          >
            {help.label}
          </Link>
        </div>
      </nav>
    </>
  )
}
