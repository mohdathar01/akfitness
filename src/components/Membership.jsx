import { Check, ArrowRight } from 'lucide-react'
import { waLink } from '../data'
import { Eyebrow } from './ui'

const plans = [
  {
    months: 3,
    name: 'Kickstart',
    tagline: 'Build the habit. Feel the change.',
  },
  {
    months: 6,
    name: 'Commit',
    tagline: 'Visible results need consistency.',
  },
  {
    months: 12,
    name: 'Transform',
    tagline: 'A full year to rebuild your body.',
    featured: true,
  },
]

const perks = [
  'Full gym access — strength, cardio & free weights',
  'Morning & evening sessions',
  'Trainer guidance on the floor',
  'Female trainer available',
  'Personal training on request',
]

export default function Membership() {
  return (
    <section id="membership" className="grain relative bg-ink-soft py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Membership Plans</Eyebrow>
            <h2 data-reveal className="mt-5 font-display text-6xl leading-[0.9] md:text-8xl">
              Pick Your
              <br />
              <span className="text-brand">Commitment</span>
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-white/60">
            Simple plans, no hidden charges. Message us on WhatsApp or call for current fees and
            offers.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
          {plans.map((p, i) => (
            <div
              key={p.months}
              data-reveal
              style={{ '--d': `${i * 100}ms` }}
              className={`group relative flex flex-col border p-8 transition-all duration-300 hover:-translate-y-2 md:p-6 lg:p-10 ${
                p.featured
                  ? 'glow-orange border-brand bg-gradient-to-b from-brand/20 to-card'
                  : 'border-line bg-card hover:border-white/30'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3.5 left-8 bg-brand px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">
                  Best Value
                </span>
              )}

              <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand">{p.name}</p>
              <div className="mt-4 flex items-end gap-3">
                <span className="font-display text-[6rem] leading-[0.8] lg:text-[7rem]">
                  {p.months === 12 ? '1' : p.months}
                </span>
                <span className="pb-2 font-display text-3xl text-white/70">
                  {p.months === 12 ? 'Year' : 'Months'}
                </span>
              </div>
              <p className="mt-4 text-white/60">{p.tagline}</p>

              <ul className="mt-8 flex-1 space-y-3 border-t border-white/10 pt-8">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3 text-sm text-white/80">
                    <Check size={18} className="mt-0.5 shrink-0 text-brand" />
                    {perk}
                  </li>
                ))}
              </ul>

              <a
                href={waLink(
                  `Hi, I want to join the ${p.months === 12 ? '1 Year' : `${p.months} Months`} membership at Azad Khan Fitness. Please share the fees.`,
                )}
                target="_blank"
                rel="noreferrer"
                className={`mt-10 flex items-center justify-center gap-2 py-4 font-display text-xl tracking-wider transition ${
                  p.featured
                    ? 'bg-brand text-black hover:bg-white'
                    : 'border border-white/20 hover:border-brand hover:bg-brand hover:text-black'
                }`}
              >
                Enquire Now <ArrowRight size={18} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
