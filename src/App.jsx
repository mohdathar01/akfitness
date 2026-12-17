import { Suspense, lazy, useEffect } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VisitBand from './components/VisitBand'
import About from './components/About'
import Trainer from './components/Trainer'
import Facilities from './components/Facilities'
import Gallery from './components/Gallery'
import Membership from './components/Membership'
import Timings from './components/Timings'
import Community from './components/Community'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { WhatsAppIcon } from './components/ui'
import { NAV, waLink } from './data'

// Admin panel is loaded only when someone opens /admin — visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp'))

const BASE_TITLE = document.title
const SECTIONS = Object.fromEntries(NAV.map((n) => [n.to.slice(1), n.label]))

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Scrolls to the section named in the URL (/gallery → #gallery) on every navigation. */
function useSectionScroll(section) {
  const { key } = useLocation()

  useEffect(() => {
    if (section && !SECTIONS[section]) return // 404 — handled by <NotFound />

    const initialLoad = key === 'default' // React Router's key for the first page load
    const behavior = initialLoad ? 'auto' : 'smooth'
    document.title = section ? `${SECTIONS[section]} | ${BASE_TITLE}` : BASE_TITLE

    const scroll = () => {
      const el = section && document.getElementById(section)
      if (el) el.scrollIntoView({ behavior })
      else window.scrollTo({ top: 0, behavior })
    }

    // Wait a tick so the mobile menu can close (and unlock body scroll) first.
    const t = setTimeout(scroll, 0)
    if (!initialLoad || !section) return () => clearTimeout(t)

    // Direct visit (e.g. /gallery): web fonts and images arrive after the first
    // scroll and push the section down, so re-align until the user takes over.
    const userEvents = ['wheel', 'touchstart', 'keydown', 'mousedown']
    const stop = () => {
      clearTimeout(t)
      clearTimeout(giveUp)
      document.fonts.removeEventListener('loadingdone', scroll)
      window.removeEventListener('load', scroll)
      userEvents.forEach((e) => window.removeEventListener(e, stop))
    }
    const giveUp = setTimeout(stop, 4000)
    document.fonts.addEventListener('loadingdone', scroll)
    window.addEventListener('load', scroll)
    userEvents.forEach((e) => window.addEventListener(e, stop, { passive: true }))
    return stop
  }, [section, key])
}

function Home() {
  const { section } = useParams()
  useReveal()
  useSectionScroll(section)

  if (section && !SECTIONS[section]) return <NotFound />

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VisitBand />
        <About />
        <Trainer />
        <Facilities />
        <Gallery />
        <Membership />
        <Timings />
        <Community />
        <Contact />
      </main>
      <Footer />

      <a
        href={waLink('Hi, I want to know more about Azad Khan Fitness.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/50 transition hover:scale-110"
      >
        <span className="absolute inset-1 animate-ping rounded-full bg-[#25d366] opacity-30" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </>
  )
}

function NotFound() {
  useEffect(() => {
    document.title = `Page not found | ${BASE_TITLE}`
  }, [])

  return (
    <main className="grain flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
      <p className="font-display text-[10rem] leading-none text-brand">404</p>
      <h1 className="font-display text-5xl tracking-wide">Page Not Found</h1>
      <p className="max-w-sm text-white/60">This page doesn&apos;t exist. Let&apos;s get you back to training.</p>
      <Link
        to="/"
        className="bg-brand px-8 py-3.5 font-display text-xl tracking-wider text-black transition hover:bg-white"
      >
        Back To Home
      </Link>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<div className="min-h-screen bg-ink" />}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route path="/:section?" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
