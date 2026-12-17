import { useState } from 'react'
import { MapPin, Phone, Mail, Send, Clock, Navigation } from 'lucide-react'
import { logo } from '../photos'
import { GYM, waLink } from '../data'
import { api } from '../lib/api'
import { Eyebrow } from './ui'

const field =
  'w-full border border-line bg-black/40 px-4 py-3.5 text-white placeholder:text-white/35 outline-none transition focus:border-brand'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', plan: '', message: '', website: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg = [
      'Hi Azad Khan Fitness! New enquiry:',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.plan && `Interested in: ${form.plan}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')
    // Save the lead in the admin panel (in the background — WhatsApp must open
    // right away or the browser treats it as a popup).
    api('/public/enquiries', {
      method: 'POST',
      auth: false,
      keepalive: true,
      body: { name: form.name, phone: form.phone, interest: form.plan, message: form.message, website: form.website },
    }).catch(() => {})
    window.open(waLink(msg), '_blank', 'noopener')
    setSent(true)
  }

  const info = [
    { icon: MapPin, title: 'Visit Us', lines: GYM.address },
    {
      icon: Phone,
      title: 'Call Us',
      lines: GYM.phones.map((p) => (
        <a key={p} href={`tel:+91${p}`} className="hover:text-brand">
          +91 {p}
        </a>
      )),
    },
    {
      icon: Mail,
      title: 'Email',
      lines: [
        <a key="e" href={`mailto:${GYM.email}`} className="break-all hover:text-brand">
          {GYM.email}
        </a>,
      ],
    },
  ]

  return (
    <section id="contact" className="grain bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow>Let&apos;s Talk</Eyebrow>
            <h2 data-reveal className="mt-5 font-display text-6xl leading-[0.9] md:text-8xl">
              Start Your
              <br />
              <span className="text-brand">Journey Now</span>
            </h2>
            <p data-reveal className="mt-6 max-w-md text-white/60">
              Drop your details and we&apos;ll get back to you on WhatsApp. Or just walk in during gym
              timings and see the place for yourself.
            </p>

            <div className="mt-10 space-y-6">
              {info.map(({ icon: Icon, title, lines }) => (
                <div key={title} data-reveal className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand text-black">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-display text-2xl tracking-wide">{title}</p>
                    <div className="mt-1 flex flex-col text-white/65">
                      {lines.map((l, i) => (
                        <span key={i}>{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            data-reveal
            onSubmit={submit}
            className="relative self-start border border-line bg-card p-6 md:p-10"
          >
            <div className="absolute left-0 top-0 h-1 w-24 bg-brand" />
            <h3 className="font-display text-4xl tracking-wide">Free Enquiry</h3>
            <p className="mt-1 text-sm text-white/50">We usually reply within a few hours.</p>

            {/* Honeypot for spam bots — hidden from people */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={set('website')}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <input required placeholder="Your Name *" value={form.name} onChange={set('name')} className={field} />
              <input
                required
                type="tel"
                pattern="[0-9+\s]{10,14}"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={set('phone')}
                className={field}
              />
              <select value={form.plan} onChange={set('plan')} className={`${field} sm:col-span-2`}>
                <option value="">Interested In (optional)</option>
                <option>3 Months Membership</option>
                <option>6 Months Membership</option>
                <option>1 Year Membership</option>
                <option>Personal Training</option>
                <option>Female Trainer</option>
              </select>
              <textarea
                rows={4}
                placeholder="Your goal or message"
                value={form.message}
                onChange={set('message')}
                className={`${field} resize-none sm:col-span-2`}
              />
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-brand py-4 font-display text-2xl tracking-wider text-black transition hover:bg-white"
            >
              Send on WhatsApp <Send size={20} />
            </button>
            {sent && (
              <p role="status" className="mt-3 text-center text-sm text-emerald-300">
                Thanks {form.name.split(' ')[0]}! We&apos;ve received your enquiry and will contact you soon.
              </p>
            )}
          </form>
        </div>

        {/* Map with info card on top */}
        <div data-reveal className="relative mt-16 border border-line bg-card">
          <iframe
            title="Azad Khan Fitness location on Google Maps"
            src={GYM.mapEmbed}
            className="block h-[340px] w-full md:h-[520px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />

          <div className="relative z-10 -mt-16 mx-3 mb-3 border border-line bg-ink/95 p-6 shadow-2xl backdrop-blur md:absolute md:left-6 md:top-6 md:m-0 md:w-[360px] md:p-7">
            <div className="absolute left-0 top-0 h-1 w-20 bg-brand" />
            <div className="flex items-center gap-4">
              <img src={logo} alt="" className="h-14 w-14 rounded-full border-2 border-brand object-cover" />
              <div>
                <p className="font-display text-3xl leading-none tracking-wide">
                  AK <span className="text-brand">Fitness</span>
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-white/50">
                  Unisex Gym · Since {GYM.established}
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
                <span>{GYM.address.join(', ')}</span>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-brand" />
                <span>
                  {GYM.timings.map((t) => (
                    <span key={t.label} className="block">
                      <span className="text-white/45">{t.label}:</span> {t.time}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-brand" />
                <a href={`tel:+91${GYM.phones[0]}`} className="hover:text-brand">
                  +91 {GYM.phones[0]}
                </a>
              </li>
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <a
                href={GYM.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-brand py-3 font-display text-lg tracking-wider text-black transition hover:bg-white"
              >
                <Navigation size={16} /> Directions
              </a>
              <a
                href={`tel:+91${GYM.phones[0]}`}
                className="flex items-center justify-center gap-2 border border-white/25 py-3 font-display text-lg tracking-wider transition hover:border-brand hover:text-brand"
              >
                <Phone size={16} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
