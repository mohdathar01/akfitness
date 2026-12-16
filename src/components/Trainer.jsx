import { Award, Dumbbell, Flame, HeartPulse, Users } from 'lucide-react'
import { azad } from '../photos'
import { GYM, TRAINER, waLink } from '../data'
import { Button, Eyebrow } from './ui'

const specialties = [
  { icon: Dumbbell, label: 'Muscle Building' },
  { icon: Flame, label: 'Fat Loss' },
  { icon: HeartPulse, label: 'Strength & Conditioning' },
  { icon: Users, label: 'Personal Training' },
]

export default function Trainer() {
  return (
    <section id="trainer" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-brand/15 blur-[150px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        {/* Image block */}
        <div data-reveal className="relative mx-auto w-full max-w-lg">
          <div className="absolute -left-4 -top-4 h-full w-full border-2 border-brand" />
          <img
            src={azad}
            alt="Azad Khan — Founder & Head Coach"
            loading="lazy"
            className="relative aspect-square w-full object-cover"
          />
          <div className="glow-orange absolute -bottom-8 -right-4 flex items-center gap-4 bg-brand px-6 py-5 text-black md:-right-8">
            <Award size={40} strokeWidth={1.5} />
            <div>
              <p className="font-display text-5xl leading-none">{TRAINER.experience}+</p>
              <p className="text-xs font-bold uppercase tracking-widest">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <Eyebrow>Meet Your Coach</Eyebrow>
          <h2 data-reveal className="mt-5 font-display text-7xl leading-[0.85] md:text-8xl">
            {TRAINER.name.split(' ')[0]}
            <br />
            <span className="text-brand">{TRAINER.name.split(' ')[1]}</span>
          </h2>
          <p data-reveal className="mt-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/50">
            {TRAINER.role}
          </p>

          <div data-reveal className="mt-8 space-y-4 text-lg leading-relaxed text-white/70">
            <p>
              With <span className="font-semibold text-white">{TRAINER.experience} years</span> in the iron
              game, Azad Khan has guided beginners and seasoned lifters alike towards real, lasting results. He founded
              Azad Khan Fitness in {GYM.established} to bring a serious, premium training culture to Garh
              Mukteshwar.
            </p>
            <p>
              Whether your goal is fat loss, muscle gain or simply a healthier life, Azad builds the plan,
              corrects your form and pushes you every single session — because results come from discipline,
              not shortcuts.
            </p>
            <p>
              His students compete and win on stage — including{' '}
              <span className="font-semibold text-white">Lalit Kumar, Mr. Meerut Overall Champion</span>.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3">
            {specialties.map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                data-reveal
                style={{ '--d': `${i * 80}ms` }}
                className="flex items-center gap-3 border border-line bg-card px-4 py-4 transition hover:border-brand"
              >
                <Icon size={22} className="shrink-0 text-brand" />
                <span className="text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-10">
            <Button
              href={waLink('Hi Azad bhai, I want to start personal training at Azad Khan Fitness.')}
              target="_blank"
              rel="noreferrer"
            >
              Train With Azad
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
