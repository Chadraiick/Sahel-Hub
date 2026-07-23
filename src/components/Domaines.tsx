import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

const domains = [
  {
    id: 'ia',
    title: 'Intelligence Artificielle',
    description:
      'Former, expérimenter et déployer l’IA pour résoudre des problèmes concrets au Niger et dans la région.',
    image: '/images/domaines/ia.jpg',
    items: ['Formation IA', 'Projets innovants', 'Recherche appliquée'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'communaute',
    title: 'Communauté Tech',
    description:
      'Rassembler les passionnés de technologie autour d’événements, de défis et de rencontres inspirantes.',
    image: '/images/domaines/communaute.jpg',
    items: ['Événements', 'Hackathons', 'Networking'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'formation',
    title: 'Formation & Éducation',
    description:
      'Transmettre les compétences numériques essentielles et accompagner chaque talent vers l’excellence.',
    image: '/images/domaines/formation.jpg',
    items: ['Ateliers pratiques', 'Initiation au numérique', 'Mentorat'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'innovation',
    title: 'Innovation locale',
    description:
      'Concevoir des solutions pensées pour le terrain africain, avec impact réel sur les communautés.',
    image: '/images/domaines/innovation.jpg',
    items: ['Solutions adaptées aux défis africains'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export function Domaines() {
  return (
    <section
      id="domaines"
      className="relative overflow-hidden border-t border-line bg-ink py-20 sm:py-28 md:py-32"
    >
      <div
        className="pointer-events-none absolute -right-1/4 top-0 h-[60%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.1),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="font-display text-xs font-semibold uppercase tracking-[0.32em] text-ember"
          >
            03 — Domaines
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: easeOut, delay: 0.08 }}
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-sand sm:text-4xl md:text-5xl"
          >
            Nos domaines{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              d&apos;action
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.15 }}
            className="mt-5 text-base leading-relaxed text-mist sm:text-lg"
          >
            Quatre piliers pour bâtir un écosystème technologique complet, de
            l&apos;apprentissage à l&apos;impact sur le terrain.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6">
          {domains.map((domain, index) => (
            <motion.article
              key={domain.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: easeOut,
                delay: 0.1 + index * 0.1,
              }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-sm border border-line bg-white/[0.03] backdrop-blur-md transition-[border-color,box-shadow] duration-500 hover:border-ember/35 hover:shadow-[0_20px_60px_-20px_rgba(241,90,36,0.25)]"
            >
              {/* Image de fond */}
              <div className="relative h-44 overflow-hidden sm:h-48">
                <img
                  src={domain.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />

                {/* Icône glassmorphism */}
                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/10 text-ember backdrop-blur-md transition-colors duration-300 group-hover:border-ember/40 group-hover:bg-ember/15 group-hover:text-ember-soft">
                  {domain.icon}
                </div>
              </div>

              {/* Contenu */}
              <div className="relative p-5 sm:p-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ember/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <h3 className="relative font-display text-xl font-bold tracking-tight text-sand transition-colors duration-300 group-hover:text-ember-soft sm:text-2xl">
                  {domain.title}
                </h3>

                <p className="relative mt-2.5 text-sm leading-relaxed text-mist sm:text-[0.95rem]">
                  {domain.description}
                </p>

                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {domain.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-line bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-sand/80 backdrop-blur-sm transition-colors duration-300 group-hover:border-ember/25 group-hover:text-sand"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
