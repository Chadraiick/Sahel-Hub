import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { Logo } from './Logo'

const easeOut = [0.22, 1, 0.36, 1] as const

const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'X / Twitter', href: 'https://x.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
] as const

const navLinks = [
  { href: '#pourquoi', label: 'Pourquoi' },
  { href: '#domaines', label: 'Domaines' },
  { href: '#evenements', label: 'Événements' },
  { href: '#communaute', label: 'Communauté' },
  { href: '#projets', label: 'Projets' },
  { href: '#vision', label: 'Vision' },
] as const

export function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <footer
      id="rejoindre"
      className="relative overflow-hidden border-t border-line bg-void"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-1/4 bottom-0 h-[45%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.08),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 md:px-10 md:py-24">
        {/* CTA newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: easeOut }}
          className="max-w-2xl"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.32em] text-ember">
            08 — Rejoindre
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-sand sm:text-4xl">
            Rejoignez le mouvement.{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              Restez informés.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            Newsletter, événements et opportunités — directement dans votre
            boîte mail.
          </p>

          <form
            onSubmit={onSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch"
            noValidate
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Adresse e-mail
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (submitted) setSubmitted(false)
              }}
              placeholder="votre@email.com"
              autoComplete="email"
              className="min-h-12 flex-1 rounded-sm border border-line bg-white/[0.04] px-4 text-sm text-sand placeholder:text-mist/60 outline-none transition-[border-color,box-shadow] duration-300 focus:border-ember/50 focus:shadow-[0_0_0_3px_rgba(241,90,36,0.15)]"
            />
            <button
              type="submit"
              className="group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-sm bg-ember px-6 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember-soft"
            >
              <span className="relative z-10">S&apos;inscrire</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 group-hover:translate-x-[100%]"
              />
            </button>
          </form>

          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-sm text-ember-soft"
              role="status"
            >
              Merci — votre inscription a bien été prise en compte.
            </motion.p>
          )}
        </motion.div>

        {/* Grille footer */}
        <div className="mt-16 grid gap-10 border-t border-line pt-12 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              Accélérer la tech et l’IA au Niger pour faire émerger une nouvelle
              génération d’innovateurs.
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-sand">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist transition-colors duration-300 hover:text-sand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-sand">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-mist">
              <li>
                <a
                  href="mailto:hello@sahelhub.ne"
                  className="transition-colors duration-300 hover:text-sand"
                >
                  hello@sahelhub.ne
                </a>
              </li>
              <li>
                <a
                  href="tel:+22790000000"
                  className="transition-colors duration-300 hover:text-sand"
                >
                  +227 90 00 00 00
                </a>
              </li>
              <li className="leading-relaxed">
                Niamey, Niger
                <br />
                Afrique de l&apos;Ouest
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-sand">
              Réseaux
            </p>
            <ul className="mt-4 space-y-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-mist transition-colors duration-300 hover:text-ember"
                  >
                    {social.label}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-3 w-3 opacity-60"
                      aria-hidden="true"
                    >
                      <path
                        d="M7 17L17 7M17 7H9M17 7v8"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sahel Hub. Tous droits réservés.</p>
          <p className="font-display tracking-[0.18em] uppercase text-mist/70">
            Niger · Sahel · Afrique
          </p>
        </div>
      </div>
    </footer>
  )
}
