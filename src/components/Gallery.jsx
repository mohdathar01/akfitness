import { useCallback, useEffect, useRef, useState } from 'react'
import { Expand, Play, Trophy } from 'lucide-react'
import {
  backPose,
  championCelebration,
  championMrMeerut,
  championPodium,
  championStage,
  championTrophy,
  video1,
  video1Poster,
  video2,
  video2Poster,
  video3,
  video3Poster,
  video4,
  video4Poster,
} from '../photos'
import Lightbox from './Lightbox'
import { Eyebrow } from './ui'

const champions = [
  {
    type: 'image',
    src: championMrMeerut,
    caption: 'Mr. Meerut — Overall Champion',
    sub: 'Lalit Kumar · Student of Azad Khan',
    className: 'col-span-2 row-span-2',
    featured: true,
  },
  { type: 'image', src: championTrophy, caption: 'Trophy Moment', className: 'row-span-2' },
  { type: 'image', src: championCelebration, caption: 'Victory Celebration', className: 'row-span-2' },
  { type: 'image', src: championPodium, caption: 'Title Winners', className: 'col-span-2' },
  { type: 'image', src: championStage, caption: 'Championship Stage', className: 'col-span-2' },
]

const floor = [
  { type: 'video', src: video1, poster: video1Poster, caption: 'Training Session', duration: '0:14', preview: true },
  { type: 'image', src: backPose, caption: 'Back Day Pose' },
  { type: 'video', src: video4, poster: video4Poster, caption: 'Mr. India Bronze', duration: '0:15', preview: true },
  { type: 'video', src: video3, poster: video3Poster, caption: 'Mr. India Championship', duration: '0:57' },
  { type: 'video', src: video2, poster: video2Poster, caption: 'Posing Practice', duration: '3:18' },
]

const ALL = [...champions, ...floor]

/** Muted looping preview that only loads & plays while on screen. */
function PreviewVideo({ src, poster }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.4,
    })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      className="h-full w-full object-cover"
    />
  )
}

function Tile({ item, onOpen, className = '', i = 0 }) {
  const isVideo = item.type === 'video'
  return (
    <button
      type="button"
      onClick={onOpen}
      data-reveal
      style={{ '--d': `${(i % 4) * 70}ms` }}
      aria-label={`Open ${item.caption}`}
      className={`group relative block overflow-hidden bg-card text-left ${className}`}
    >
      {isVideo && item.preview ? (
        <PreviewVideo src={item.src} poster={item.poster} />
      ) : (
        <img
          src={isVideo ? item.poster : item.src}
          alt={item.caption}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent transition group-hover:from-black/70" />

      {isVideo ? (
        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-black shadow-[0_0_40px_rgba(243,107,28,.6)] transition group-hover:scale-110">
          <Play size={26} className="ml-1" fill="currentColor" />
        </span>
      ) : (
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-black/50 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
          <Expand size={16} />
        </span>
      )}

      {item.featured && (
        <span className="absolute left-4 top-4 flex items-center gap-2 bg-brand px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-black">
          <Trophy size={14} /> Champion
        </span>
      )}

      <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <span className="flex items-center gap-3">
          <span className="h-0.5 w-6 shrink-0 bg-brand transition-all duration-500 group-hover:w-10" />
          <span
            className={`font-display tracking-wider ${item.featured ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-xl md:text-2xl'}`}
          >
            {item.caption}
          </span>
          {item.duration && <span className="text-xs font-semibold text-white/60">{item.duration}</span>}
        </span>
        {item.sub && (
          <span className="mt-1 block pl-9 text-[10px] font-semibold uppercase tracking-widest text-brand-light sm:text-xs md:text-sm">
            {item.sub}
          </span>
        )}
      </span>
    </button>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="gallery" className="grain bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Gallery</Eyebrow>
            <h2 data-reveal className="mt-5 font-display text-6xl leading-[0.9] md:text-8xl">
              Built At
              <br />
              <span className="text-brand">AK Fitness</span>
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-white/60">
            Real members, real trophies. Champions trained by Azad Khan — on stage and on the gym floor.
          </p>
        </div>

        {/* Champions */}
        <h3 data-reveal className="mt-14 flex items-center gap-3 font-display text-3xl tracking-wider">
          <Trophy className="text-brand" size={26} /> Our Champions
        </h3>
        <div className="mt-6 grid grid-flow-dense auto-rows-[170px] grid-cols-2 gap-2 sm:auto-rows-[220px] md:grid-cols-4 md:gap-3">
          {champions.map((item, i) => (
            <Tile key={item.caption} item={item} i={i} className={item.className} onOpen={() => setOpen(i)} />
          ))}
        </div>

        {/* Gym floor: videos + photo */}
        <h3 data-reveal className="mt-16 flex items-center gap-3 font-display text-3xl tracking-wider">
          <Play className="text-brand" size={24} fill="currentColor" /> On The Floor
        </h3>
        <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {floor.map((item, i) => (
            <Tile
              key={item.caption}
              item={item}
              i={i}
              className="aspect-[9/14] w-[72%] shrink-0 snap-center sm:w-[40%] md:w-[30%] lg:w-auto"
              onOpen={() => setOpen(champions.length + i)}
            />
          ))}
        </div>
      </div>

      {open !== null && <Lightbox items={ALL} index={open} onClose={close} onChange={setOpen} />}
    </section>
  )
}
