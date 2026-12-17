import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, Clock, Lock } from 'lucide-react'
import { logo } from '../photos'
import { GYM, NAV } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top strip */}
      <div
        className={`overflow-hidden bg-brand text-black transition-all duration-300 ${
          scrolled ? 'max-h-0' : 'max-h-10'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 whitespace-nowrap px-5 py-2 text-[10px] font-bold uppercase tracking-widest sm:text-[11px]">
          <span className="hidden items-center gap-2 sm:flex">
            <Clock size={13} /> {GYM.timings.map((t) => t.time).join('  |  ')}
          </span>
          <span className="truncate sm:hidden">Unisex Gym</span>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href={`tel:+91${GYM.phones[0]}`} className="flex items-center gap-2 hover:underline">
              <Phone size={13} /> +91 {GYM.phones[0]}
            </a>
            <Link to="/admin/login" className="flex items-center gap-1.5 border-l border-black/25 pl-4 hover:underline sm:pl-6">
              <Lock size={12} /> Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-ink/85 backdrop-blur-xl'
            : 'bg-gradient-to-b from-black/70 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Azad Khan Fitness logo" className="h-12 w-12 md:h-14 md:w-14" />
            <span className="font-display text-2xl leading-none tracking-wider">
              Azad Khan <span className="text-brand">Fitness</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  className={({ isActive }) =>
                    `relative text-sm font-semibold uppercase tracking-widest transition hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-brand after:transition-all hover:after:w-full ${
                      isActive ? 'text-white after:w-full' : 'text-white/80 after:w-0'
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/membership"
            className="hidden whitespace-nowrap bg-brand px-6 py-2.5 font-display text-lg tracking-wider text-black transition hover:bg-white xl:inline-block"
          >
            Join Now
          </Link>

          <button
            onClick={() => setOpen(true)}
            className="p-2 lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-ink transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <img src={logo} alt="" className="h-12 w-12" />
          <button onClick={() => setOpen(false)} className="p-2" aria-label="Close menu">
            <X size={30} />
          </button>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
          {NAV.map((n, i) => (
            <li
              key={n.to}
              style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
              className={`transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}
            >
              <NavLink
                to={n.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `font-display text-6xl tracking-wide hover:text-brand ${isActive ? 'text-brand' : ''}`
                }
              >
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="p-8">
          <Link
            to="/membership"
            onClick={() => setOpen(false)}
            className="block bg-brand py-4 text-center font-display text-2xl tracking-wider text-black"
          >
            Join Now
          </Link>
        </div>
      </div>
    </header>
  )
}
