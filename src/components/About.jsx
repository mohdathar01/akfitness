import { logo, championTrophy, backPose, championCelebration } from '../photos'
import { GYM, TRAINER } from '../data'

function Tile({ children, className = '', i = 0, bg = 'bg-card border-line' }) {
  return (
    <div
      data-reveal
      style={{ '--d': `${(i % 4) * 80}ms` }}
      className={`group relative min-h-44 overflow-hidden border p-4 transition-colors duration-300 hover:border-brand/60 sm:min-h-56 sm:p-6 lg:aspect-square lg:min-h-0 ${bg} ${className}`}
    >
      {children}
    </div>
  )
}

function FactTile({ big, text, i, vertical }) {
  return (
    <Tile i={i} className="flex flex-col justify-between gap-4 bg-[radial-gradient(circle_at_100%_0%,rgba(243,107,28,.14),transparent_60%)]">
      <p
        className={`font-display text-4xl leading-none text-white transition-colors group-hover:text-brand sm:text-5xl xl:text-6xl ${
          vertical ? 'self-end [writing-mode:vertical-rl] rotate-180' : ''
        }`}
      >
        {big}
      </p>
      <p className="max-w-[16rem] text-xs font-medium leading-relaxed text-white/65 sm:text-sm">{text}</p>
    </Tile>
  )
}

function PhotoTile({ src, pos, alt, caption, i }) {
  return (
    <Tile i={i} bg="bg-card border-line">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ objectPosition: pos }}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
      <p className="absolute bottom-3 left-4 right-3 font-display text-lg leading-tight tracking-wider sm:bottom-4 sm:text-xl">
        {caption}
      </p>
    </Tile>
  )
}

export default function About() {
  return (
    <section id="about" className="grain bg-ink-soft py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-3 sm:gap-3 sm:px-5 lg:grid-cols-4">
        <Tile i={0} bg="border-transparent hover:border-transparent" className="col-span-2 flex flex-col justify-between gap-6 px-1 sm:px-1 lg:col-span-1">
          <h2 className="font-display text-6xl leading-[0.9] sm:text-7xl lg:text-6xl xl:text-7xl">
            Since {GYM.established}.
            <br />
            <span className="text-brand">Serious</span> Training.
          </h2>
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">The AK Story</p>
        </Tile>

        <FactTile
          i={1}
          big={GYM.established}
          text="Azad Khan Fitness opens its doors on Old Delhi Road, Garh Mukteshwar — with one goal: real results."
        />
        <PhotoTile i={2} src={championTrophy} pos="50% 40%" alt="Azad Khan Fitness athlete with championship trophy" caption="Trophy Winners" />
        <FactTile
          i={3}
          vertical
          big={`${TRAINER.experience}+ Yrs`}
          text="Of hands-on coaching experience by Azad Khan, guiding beginners to advanced lifters."
        />

        <PhotoTile i={4} src={backPose} pos="50% 30%" alt="Athlete hitting a back double biceps pose at the gym" caption="Stage-Ready Physiques" />
        <FactTile
          i={5}
          big="Unisex"
          text="A safe, respectful space for everyone. Female trainer available for women members."
        />
        <Tile i={6} bg="bg-black border-line" className="flex items-center justify-center">
          <img
            src={logo}
            alt="Azad Khan Fitness emblem"
            loading="lazy"
            className="w-3/5 transition duration-700 lg:w-4/5 group-hover:rotate-[8deg] group-hover:scale-105"
          />
        </Tile>
        <FactTile
          i={7}
          big="1 : 1"
          text="Personal training with a workout plan built around your body, goals and schedule."
        />

        <FactTile
          i={8}
          big="5 AM"
          text="Doors open early. Two sessions every day — morning and evening — to fit your routine."
        />
        <PhotoTile i={9} src={championCelebration} pos="50% 25%" alt="Champion celebrating with trophies" caption="Victory Nights" />
        <Tile i={10} bg="bg-white border-white" className="flex items-end">
          <p className="font-display text-2xl leading-tight text-black sm:text-4xl">
            &ldquo;Transform your body &amp; mind.&rdquo;
            <span className="mt-3 block font-sans text-xs font-bold uppercase tracking-widest text-brand-dark">
              — The AK motto
            </span>
          </p>
        </Tile>
        <Tile i={11} bg="bg-brand border-brand hover:border-white" className="col-span-2 flex flex-col justify-end lg:col-span-1">
          <h3 className="font-display text-5xl leading-[0.9] text-black sm:text-6xl">
            Strength
            <br />
            Cardio
            <br />
            Fitness
          </h3>
        </Tile>
      </div>
    </section>
  )
}
