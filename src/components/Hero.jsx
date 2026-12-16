import { ArrowRight, Phone } from 'lucide-react'
import { championPodium, logo } from '../photos'
import { GYM, TRAINER } from '../data'
import { Button, Marquee } from './ui'

const stats = [
  { value: `${TRAINER.experience}+`, label: 'Years Experience' },
  { value: GYM.established, label: 'Established' },
  { value: 'Mr. Meerut', label: 'Champion Produced' },
  { value: 'Unisex', label: 'Female Trainer' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink">
      <div className="relative flex min-h-[100svh] items-center justify-center pb-16 pt-36">
        {/* Background photo */}
        <img
          src={championPodium}
          alt="Azad Khan Fitness champions holding trophies on stage"
          fetchPriority="high"
          className="hero-zoom absolute inset-0 h-full w-full object-cover object-[50%_35%]"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,.65)_100%)]" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center">
          <img
            data-reveal
            src={logo}
            alt=""
            aria-hidden="true"
            className="mx-auto mb-6 h-20 w-20 drop-shadow-[0_0_25px_rgba(243,107,28,.5)] md:h-24 md:w-24"
          />
          <p
            data-reveal
            style={{ '--d': '80ms' }}
            className="font-display text-xl tracking-[0.35em] text-brand md:text-2xl"
          >
            Home Of Champions
          </p>
          <h1
            data-reveal
            style={{ '--d': '160ms' }}
            className="mt-3 font-display text-[17vw] leading-[0.85] tracking-wide drop-shadow-[0_4px_30px_rgba(0,0,0,.6)] sm:text-8xl md:text-[8.5rem] lg:text-[10rem]"
          >
            Train Like
            <br />A <span className="text-brand">Champion</span>
          </h1>
          <p
            data-reveal
            style={{ '--d': '240ms' }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
          >
            <span className="font-semibold text-white">Azad Khan Fitness</span> — Garh Mukteshwar&apos;s
            premium unisex gym. Strength, cardio &amp; personal training with {TRAINER.experience}+ years of
            coaching experience.
          </p>
          <div
            data-reveal
            style={{ '--d': '320ms' }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Button to="/membership">
              Join Now <ArrowRight size={20} className="transition group-hover:translate-x-1" />
            </Button>
            <Button href={`tel:+91${GYM.phones[0]}`} variant="outline" className="bg-black/30 backdrop-blur">
              <Phone size={18} /> Call Now
            </Button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 border-y border-white/10 bg-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`border-white/10 px-4 py-6 text-center md:border-r md:last:border-r-0 ${
                i % 2 === 0 ? 'border-r' : ''
              } ${i < 2 ? 'border-b md:border-b-0' : ''}`}
            >
              <p className="font-display text-3xl tracking-wide text-brand md:text-5xl">{s.value}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/60 md:text-xs">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Marquee
        items={['Join Today', 'Personal Training', 'Unisex Gym', 'Strength', 'Cardio', 'Fitness']}
        className="bg-brand py-4 font-display text-4xl tracking-wide text-black md:text-5xl"
      />
    </section>
  )
}
