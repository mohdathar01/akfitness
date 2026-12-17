import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { logo } from '../photos'
import { GYM, NAV, waLink } from '../data'
import { FacebookIcon, InstagramIcon, Marquee, WhatsAppIcon } from './ui'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const socials = [
    { href: GYM.instagram, Icon: InstagramIcon, label: 'Instagram' },
    { href: GYM.facebook, Icon: FacebookIcon, label: 'Facebook' },
    { href: waLink('Hi!'), Icon: WhatsAppIcon, label: 'WhatsApp' },
  ]

  return (
    <footer className="bg-black">
      <div className="border-y-4 border-black bg-brand py-3">
        <Marquee
          items={Array(4).fill('Azad Khan Fitness')}
          className="font-display text-4xl tracking-wider text-black md:text-5xl"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <img src={logo} alt="Azad Khan Fitness" className="h-24 w-24" loading="lazy" />
            <div>
              <p className="font-display text-4xl leading-none tracking-wide">
                The Standard Since {GYM.established}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-brand">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex gap-3">
            {socials.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center border border-white/20 transition hover:border-brand hover:bg-brand hover:text-black"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row">
          <p>
            © {YEAR} Azad Khan Fitness. All rights reserved.
            <Link to="/admin/login" className="ml-3 inline-flex items-center gap-1 text-white/55 transition hover:text-brand">
              <Lock size={11} /> Admin Login
            </Link>
          </p>
          <p>{GYM.address.join(', ')}</p>
        </div>
      </div>
    </footer>
  )
}
