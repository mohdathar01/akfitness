import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { championStage } from '../photos'
import { GYM } from '../data'

/** Full-width photo band with a "visit us" card — like a club finder. */
export default function VisitBand() {
  return (
    <section className="relative h-[70vh] min-h-[460px] overflow-hidden md:h-[85vh]">
      <img
        src={championStage}
        alt="Bodybuilding championship stage with Azad Khan Fitness athletes"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[60%_40%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />

      <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-10 md:pb-16">
        <Link
          to="/contact"
          data-reveal
          className="group flex w-full max-w-md items-center justify-between gap-6 bg-black/85 p-6 backdrop-blur transition hover:bg-brand md:p-8"
        >
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-brand transition group-hover:text-black">
              <MapPin size={14} /> Garh Mukteshwar
            </p>
            <p className="mt-2 font-display text-3xl leading-none tracking-wide transition group-hover:text-black md:text-4xl">
              Visit The Gym
            </p>
            <p className="mt-2 text-sm text-white/60 transition group-hover:text-black/70">{GYM.address[0]}</p>
          </div>
          <ArrowUpRight
            size={36}
            className="shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black"
          />
        </Link>
      </div>
    </section>
  )
}
