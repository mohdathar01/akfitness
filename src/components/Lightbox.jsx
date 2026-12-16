import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/** Full-screen viewer for gallery photos and videos. */
export default function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index]
  const go = (d) => onChange((index + d + items.length) % items.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, items.length, onClose, onChange])

  const btn =
    'absolute z-10 flex h-12 w-12 items-center justify-center bg-white/10 text-white backdrop-blur transition hover:bg-brand hover:text-black'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 md:p-10"
    >
      <button onClick={onClose} aria-label="Close" className={`${btn} right-4 top-4`}>
        <X size={26} />
      </button>
      <button
        onClick={(e) => (e.stopPropagation(), go(-1))}
        aria-label="Previous"
        className={`${btn} left-2 top-1/2 -translate-y-1/2 md:left-6`}
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={(e) => (e.stopPropagation(), go(1))}
        aria-label="Next"
        className={`${btn} right-2 top-1/2 -translate-y-1/2 md:right-6`}
      >
        <ChevronRight size={28} />
      </button>

      <figure onClick={(e) => e.stopPropagation()} className="flex max-h-full flex-col items-center gap-4">
        {item.type === 'video' ? (
          <video
            key={item.src}
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            className="max-h-[80vh] max-w-full bg-black"
          />
        ) : (
          <img key={item.src} src={item.src} alt={item.caption} className="max-h-[80vh] max-w-full object-contain" />
        )}
        <figcaption className="text-center">
          <span className="font-display text-2xl tracking-wider">{item.caption}</span>
          <span className="ml-3 text-sm text-white/50">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
