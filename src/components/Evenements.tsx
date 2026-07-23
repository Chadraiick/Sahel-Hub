import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

const events = [
  {
    id: 'hackathon',
    title: 'AI Hackathon Niger',
    date: '12–14 septembre 2026',
    location: 'Niamey — Centre culturel Franco-Nigérien',
    description:
      '48 heures pour concevoir des solutions d’IA appliquées aux défis locaux : agriculture, santé et éducation.',
    image: '/images/evenements/hackathon.jpg',
    tag: 'Hackathon',
  },
  {
    id: 'meetup',
    title: 'Sahel Tech Meetup',
    date: '3 octobre 2026',
    location: 'Niamey — Plateau, Hub Sahel',
    description:
      'Soirée networking pour développeurs, designers et entrepreneurs. Talks courts, démos live et échanges.',
    image: '/images/evenements/meetup.jpg',
    tag: 'Meetup',
  },
  {
    id: 'workshop',
    title: 'Workshop IA',
    date: '25 octobre 2026',
    location: 'Maradi — Université Dan Dicko Dankoulodo',
    description:
      'Atelier pratique : bases du machine learning, prompts efficaces et premiers prototypes déployables.',
    image: '/images/evenements/workshop.jpg',
    tag: 'Atelier',
  },
  {
    id: 'summit',
    title: 'Sahel Innovation Summit',
    date: '21–22 novembre 2026',
    location: 'Niamey — Palais des Congrès',
    description:
      'Deux jours de conférences et panels sur l’innovation tech au Sahel, avec speakers locaux et régionaux.',
    image: '/images/evenements/summit.jpg',
    tag: 'Summit',
  },
]

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Evenements() {
  return (
    <section
      id="evenements"
      className="relative overflow-hidden border-t border-line bg-void py-20 sm:py-28 md:py-32"
    >
      <div
        className="pointer-events-none absolute -left-1/4 bottom-0 h-[55%] w-[55%] rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.1),transparent_65%)] blur-3xl"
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
            04 — Événements
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: easeOut, delay: 0.08 }}
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-sand sm:text-4xl md:text-5xl"
          >
            Nos prochains{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              événements
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.15 }}
            className="mt-5 text-base leading-relaxed text-mist sm:text-lg"
          >
            Rencontres, hackathons et ateliers pour faire avancer la tech et
            l&apos;IA au Niger — ensemble.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-2">
          {events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: easeOut,
                delay: 0.1 + index * 0.1,
              }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-line bg-white/[0.03] backdrop-blur-md transition-[border-color,box-shadow] duration-500 hover:border-ember/35 hover:shadow-[0_20px_60px_-20px_rgba(241,90,36,0.25)]"
            >
              <div className="relative h-44 overflow-hidden sm:h-48">
                <img
                  src={event.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-void/15" />

                <span className="absolute left-5 top-5 rounded-sm border border-white/15 bg-white/10 px-3 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-sand backdrop-blur-md transition-colors duration-300 group-hover:border-ember/40 group-hover:bg-ember/15 group-hover:text-ember-soft">
                  {event.tag}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col p-5 sm:p-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ember/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <h3 className="relative font-display text-xl font-bold tracking-tight text-sand transition-colors duration-300 group-hover:text-ember-soft sm:text-2xl">
                  {event.title}
                </h3>

                <ul className="relative mt-3 flex flex-col gap-1.5 text-xs text-mist sm:text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-ember">
                      <CalendarIcon />
                    </span>
                    <span>{event.date}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-ember">
                      <PinIcon />
                    </span>
                    <span>{event.location}</span>
                  </li>
                </ul>

                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-mist sm:text-[0.95rem]">
                  {event.description}
                </p>

                <span className="relative mt-5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-ember transition-colors duration-300 group-hover:text-ember-soft">
                  En savoir plus
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
