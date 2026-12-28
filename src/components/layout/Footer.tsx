import Link from 'next/link'
import { Facebook, Instagram } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

// Portado de design-system/home/Footer.jsx (FooterUJ): logo, columnas de
// navegación + barra legal/social. X (ex-Twitter) no tiene ícono outline en
// lucide-react — se usa un glifo SVG propio, igual que en el JSX de
// referencia, en vez de un ícono ajeno al set.
const socialLinks: Array<{
  key: keyof typeof siteConfig.social
  label: string
  Icon?: typeof Facebook
}> = [
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'twitter', label: 'X' },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'tiktok', label: 'TikTok' },
]

const footerColumns = [
  { title: 'Para las familias', links: siteConfig.footerNav.familias },
  { title: 'La asociación', links: siteConfig.footerNav.asociacion },
  { title: 'Formación y publicaciones', links: siteConfig.footerNav.formacion },
]

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-white">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-11 sm:grid-cols-2 md:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <section>
          <h2 className="mb-2 font-titular text-xl font-semibold">{siteConfig.name}</h2>
          <p className="mb-4 max-w-[46ch] leading-relaxed text-navy-100">
            Es una asociación civil argentina. Acompañamos a familias de víctimas de homicidio y femicidio,
            defendemos sus derechos y promovemos la formación en victimología. No recibimos subsidio del Estado.
          </p>
          <Link
            href={siteConfig.headerCta.donate.href}
            className={cnFocus('inline-flex min-h-11 items-center rounded-xs bg-white px-[18px] font-bold text-navy-900 hover:bg-navy-100 hover:text-navy-900 hover:no-underline')}
          >
            {siteConfig.headerCta.donate.label}
          </Link>
        </section>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-2 font-titular text-xl font-semibold">{col.title}</h2>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={cnFocus('block rounded-xs py-1.5 text-navy-100 hover:text-white')}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-navy-700">
        <div className="mx-auto max-w-[1240px] px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left text-caption text-navy-100">
            © {currentYear} Asociación Civil Usina de Justicia · CABA, Argentina
            <span className="hidden sm:inline"> · </span>
            <br className="sm:hidden" />
            <Link
              href="/legal/privacidad"
              className={cnFocus('text-navy-100 hover:text-white rounded-xs')}
            >
              Política de Privacidad
            </Link>{' '}
            ·{' '}
            <Link
              href="/legal/terminos"
              className={cnFocus('text-navy-100 hover:text-white rounded-xs')}
            >
              Términos de Uso
            </Link>{' '}
            ·{' '}
            <Link
              href="/en"
              lang="en"
              className={cnFocus('text-navy-100 hover:text-white rounded-xs')}
            >
              English
            </Link>
          </div>

          {/*
            Íconos agrandados y con más contraste en ago-2026. La Comisión
            pidió "agregar los logos de las redes sociales" — y ya estaban
            acá. Que tres personas los hayan pedido igual significa que no
            los vieron: 16 píxeles en gris claro, dentro de la barra legal
            del fondo. El pedido era real, solo que el problema no era de
            contenido sino de visibilidad.
          */}
          <div className="flex items-center gap-5">
            {socialLinks.map(({ key, label, Icon }) => (
              <a
                key={key}
                href={siteConfig.social[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Seguinos en ${label}`}
                title={label}
                className={cnFocus('text-white hover:text-navy-200 no-underline rounded-xs transition-colors duration-base ease-out')}
              >
                {Icon ? (
                  <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                ) : label === 'X' ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18 3h3l-7.5 8.5L22 21h-6l-4.5-6-5 6H3l8-9.2L2 3h6l4 5.5L18 3z" />
                  </svg>
                ) : (
                  // TikTok tampoco tiene ícono outline en lucide-react.
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.6 3c.4 2 1.7 3.6 3.6 4.1v3c-1.3 0-2.5-.4-3.6-1.1v6.8a5.9 5.9 0 1 1-5-5.8v3.1a2.8 2.8 0 1 0 2 2.7V3h3z" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function cnFocus(base: string) {
  return `${base} ${focusRing}`
}
