import { Sun, Moon } from 'lucide-react'
import { GYM } from '../data'
import { Eyebrow } from './ui'

const looks = [
  { Icon: Sun, accent: 'text-brand', glow: 'from-brand/25', bar: 'bg-brand' },
  { Icon: Moon, accent: 'text-neon', glow: 'from-neon/20', bar: 'bg-neon' },
]

export default function Timings() {
  return (
    <section id="timings" className="grain relative overflow-hidden bg-ink py-24 md:py-32">
      {/* Giant background word */}
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-display text-[28vw] leading-none opacity-30 lg:text-[20vw]"
      >
        Discipline
      </p>

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <Eyebrow>Gym Timings</Eyebrow>
          <h2 data-reveal className="mt-5 font-display text-6xl leading-[0.9] md:text-8xl">
            Two Sessions.
            <br />
            <span className="text-brand">Zero Excuses.</span>
          </h2>
          <p data-reveal className="mt-6 max-w-md text-lg text-white/70">
            Early riser or evening warrior — train when it suits you. Show up, and we&apos;ll handle the rest.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 md:gap-6">
          {GYM.timings.map((t, i) => {
            const { Icon, accent, glow, bar } = looks[i]
            const [from, to] = t.time.split(' – ')
            return (
              <div
                key={t.label}
                data-reveal
                style={{ '--d': `${i * 120}ms` }}
                className={`group relative overflow-hidden border border-white/10 bg-gradient-to-br ${glow} to-card p-7 transition hover:border-white/30 md:p-10`}
              >
                <span className={`absolute left-0 top-0 h-full w-1 ${bar}`} />
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/70">{t.label} Session</p>
                  <Icon size={36} className={`${accent} transition duration-700 group-hover:rotate-45`} />
                </div>
                <div className="mt-8 flex flex-wrap items-end gap-x-4 gap-y-1">
                  <span className="font-display text-6xl leading-none tracking-wide md:text-7xl">{from}</span>
                  <span className={`pb-2 font-display text-2xl ${accent}`}>to</span>
                  <span className="font-display text-6xl leading-none tracking-wide md:text-7xl">{to}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
