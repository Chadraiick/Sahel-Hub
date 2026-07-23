import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

const projects = [
  {
    id: 'ia',
    title: 'Applications IA',
    tag: 'Intelligence artificielle',
    description:
      'Modèles et outils conçus pour l’agriculture, la santé et l’éducation — pensés pour le terrain nigérien.',
    image: '/images/projets/ia.jpg',
    meta: '12 prototypes actifs',
  },
  {
    id: 'numerique',
    title: 'Solutions numériques',
    tag: 'Produit & plateforme',
    description:
      'Interfaces, APIs et services qui digitalisent les parcours locaux : paiements, accès à l’info, coordination.',
    image: '/images/projets/numerique.jpg',
    meta: '8 produits en test',
  },
  {
    id: 'startups',
    title: 'Startups accompagnées',
    tag: 'Incubation',
    description:
      'Équipes early-stage soutenues en mentorat, design produit et go-to-market pour passer de l’idée au marché.',
    image: '/images/projets/startups.jpg',
    meta: '15 startups suivies',
  },
] as const

export function Projets() {
  return (
    <section
      id="projets"
      className="relative overflow-hidden border-t border-line bg-void py-20 sm:py-28 md:py-32"
    >
      <div
        className="pointer-events-none absolute -right-1/4 top-1/3 h-[50%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.1),transparent_65%)] blur-3xl"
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
            06 — Projets
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: easeOut, delay: 0.08 }}
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-sand sm:text-4xl md:text-5xl"
          >
            Les innovations qui{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              construisent demain
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.15 }}
            className="mt-5 text-base leading-relaxed text-mist sm:text-lg"
          >
            Des projets concrets nés au cœur de l’écosystème — de l’idée au
            prototype, jusqu’à l’impact sur le terrain.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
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
              <div className="relative h-48 overflow-hidden sm:h-52">
                <img
                  src={project.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-void/15" />

                <span className="absolute left-5 top-5 rounded-sm border border-white/15 bg-white/10 px-3 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-sand backdrop-blur-md transition-colors duration-300 group-hover:border-ember/40 group-hover:bg-ember/15 group-hover:text-ember-soft">
                  {project.tag}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col p-5 sm:p-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ember/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <p className="relative font-display text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ember">
                  0{index + 1}
                </p>

                <h3 className="relative mt-2 font-display text-xl font-bold tracking-tight text-sand transition-colors duration-300 group-hover:text-ember-soft sm:text-2xl">
                  {project.title}
                </h3>

                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-mist sm:text-[0.95rem]">
                  {project.description}
                </p>

                <div className="relative mt-5 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-xs text-mist">{project.meta}</span>
                  <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-ember transition-colors duration-300 group-hover:text-ember-soft">
                    Découvrir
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
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
