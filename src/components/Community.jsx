import { GYM, waLink } from '../data'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './ui'

const links = [
  { label: GYM.handle, href: GYM.instagram, Icon: InstagramIcon },
  { label: 'Azad Khan Fitness', href: GYM.facebook, Icon: FacebookIcon },
  { label: 'WhatsApp Us', href: waLink('Hi, I want to know more about Azad Khan Fitness.'), Icon: WhatsAppIcon },
]

export default function Community() {
  return (
    <section className="grain relative overflow-hidden bg-brand py-24 text-black md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,0,0,.35),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <h2 data-reveal className="font-display text-7xl leading-[0.85] md:text-[9rem]">
          Join The
          <br />
          AK Family
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-xl text-lg font-medium text-black/75">
          Follow our daily workouts, transformations and updates. Tag us and become part of the
          community.
        </p>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-black px-6 py-4 font-display text-xl tracking-wider text-white transition hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              <Icon className="h-5 w-5" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
