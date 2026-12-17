import { ArrowRight, Phone, Trophy } from 'lucide-react'
import { championPodium } from '../photos'
import { GYM, TRAINER } from '../data'
import { Button, Marquee } from './ui'

const stats = [
  { value: `${TRAINER.experience}+`, label: 'Years Experience' },
  { value: GYM.established, label: 'Established' },
  { value: 'Mr. Meerut', label: 'Champion Produced' },
  { value: 'Unisex', label: 'Female Trainer' },
]

/**
 * Cinematic hero.
 * The photo is never darkened as a whole — only a gradient at the very top (for the
 * navbar) and at the bottom (behind the text) — so every face stays clearly visible.
 * Desktop: full-screen photo, text sits low on the left, under the faces.
 * Mobile: photo on top, text below it.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink">
      <div className="relative flex flex-col lg:h-[100svh] lg:min-h-[780px] lg:justify-end">
        {/* Photo */}
        <div className="relative h-[54svh] min-h-[340px] w-full lg:absolute lg:inset-0 lg:h-full">
          <img
            src={championPodium}
            alt="Azad Khan Fitness champions holding trophies on stage"
            fetchPriority="high"
            className="hero-zoom h-full w-full object-cover object-[45%_40%] lg:object-[50%_60%]"
          />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent lg:h-[50%] lg:via-ink/75" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto -mt-14 w-full max-w-7xl px-5 pb-12 lg:mt-0 lg:pb-16">
          <div
            data-reveal
            className="inline-flex items-center gap-2 bg-brand px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black md:text-xs"
          >
            <Trophy size={14} /> Home of Mr. Meerut Champion
          </div>

          <h1
            data-reveal
            style={{ '--d': '100ms' }}
            className="mt-5 font-display text-[15vw] leading-[0.88] tracking-wide drop-shadow-[0_4px_24px_rgba(0,0,0,.7)] sm:text-8xl lg:text-[5.75rem] xl:text-[6.75rem]"
          >
            Where Champions <br className="lg:hidden" />Are <span className="text-brand">Made</span>
          </h1>

          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p
              data-reveal
              style={{ '--d': '180ms' }}
              className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
            >
              <span className="font-semibold text-white">Azad Khan Fitness</span> — Garh Mukteshwar&apos;s
              premium unisex gym. Strength, cardio &amp; personal training with {TRAINER.experience}+ years
              of coaching experience.
            </p>
            <div data-reveal style={{ '--d': '260ms' }} className="flex shrink-0 flex-wrap gap-3 sm:gap-4">
              <Button to="/membership">
                Join Now <ArrowRight size={20} className="transition group-hover:translate-x-1" />
              </Button>
              <Button href={`tel:+91${GYM.phones[0]}`} variant="outline" className="bg-black/40 backdrop-blur">
                <Phone size={18} /> Call Now
              </Button>
            </div>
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
