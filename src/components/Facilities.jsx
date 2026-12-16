import {
  Dumbbell,
  HeartPulse,
  Weight,
  UserCheck,
  ShieldCheck,
  Flame,
  ClipboardList,
  Sparkles,
} from 'lucide-react'
import { floorCoach, floorPosing, floorRow } from '../photos'
import { Eyebrow, Marquee } from './ui'

const strip = [
  { src: floorRow, alt: 'Heavy barbell rows on the gym floor', pos: '50% 55%' },
  { src: floorPosing, alt: 'Athletes practising bodybuilding poses', pos: '50% 40%' },
  { src: floorCoach, alt: 'Coach guiding an athlete through posing', pos: '50% 40%' },
]

const facilities = [
  {
    icon: Dumbbell,
    title: 'Strength Zone',
    text: 'Machines and racks for every muscle group — built for serious strength training.',
  },
  {
    icon: HeartPulse,
    title: 'Cardio Zone',
    text: 'Treadmills and bikes to build stamina, burn fat and keep your heart healthy.',
  },
  {
    icon: Weight,
    title: 'Free Weights',
    text: 'Full dumbbell rack and free-weight area for compound and isolation lifts.',
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    text: 'One-on-one coaching with Azad Khan — custom plans and form correction.',
  },
  {
    icon: Sparkles,
    title: 'Female Trainer',
    text: 'Dedicated female trainer available so women can train with full comfort.',
  },
  {
    icon: ShieldCheck,
    title: 'Unisex & Safe',
    text: 'A clean, disciplined and respectful environment for men and women alike.',
  },
  {
    icon: Flame,
    title: 'Fat Loss Programs',
    text: 'Structured training to drop weight, get lean and stay consistent.',
  },
  {
    icon: ClipboardList,
    title: 'Muscle Gain Plans',
    text: 'Progressive workout plans to add size and strength the right way.',
  },
]

export default function Facilities() {
  return (
    <section id="facilities" className="grain relative overflow-hidden bg-[#0b1520] py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(47,180,255,.18),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow className="justify-center">Available Facilities</Eyebrow>
          <h2 data-reveal className="mt-5 font-display text-6xl leading-[0.9] md:text-8xl">
            Training at
            <br />
            <span className="text-brand">Azad Khan Fitness</span>
          </h2>
        </div>

        {/* Photo strip */}
        <div className="mt-14 grid grid-cols-3 gap-2 md:gap-3">
          {strip.map((p, i) => (
            <div
              key={p.alt}
              data-reveal
              style={{ '--d': `${i * 100}ms` }}
              className="group relative aspect-[3/4] overflow-hidden md:aspect-[4/3]"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                style={{ objectPosition: p.pos }}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1520]/70 to-transparent" />
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-4">
          {facilities.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              data-reveal
              style={{ '--d': `${(i % 4) * 80}ms` }}
              className="group relative bg-[#0b1520] p-4 transition-colors sm:p-8 duration-300 hover:bg-[#0f1d2b]"
            >
              <span className="absolute right-6 top-6 hidden font-display text-2xl text-white/15 sm:block">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex h-11 w-11 items-center justify-center border sm:h-14 sm:w-14 border-neon/40 text-neon transition duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-black">
                <Icon size={26} />
              </div>
              <h3 className="mt-4 font-display text-2xl leading-none tracking-wide sm:mt-6 sm:text-3xl">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/60 sm:text-sm">{text}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>

      <Marquee
        reverse
        items={['No Excuses', 'Just Results', 'Train Hard', 'Stay Consistent']}
        className="relative mt-16 font-display text-6xl sm:mt-24 sm:text-7xl tracking-wide text-outline md:text-9xl"
        separator="✦"
      />
    </section>
  )
}
