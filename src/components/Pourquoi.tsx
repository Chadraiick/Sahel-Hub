import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const easeOut = [0.22, 1, 0.36, 1] as const

const pillars = [
  {
    title: 'Un écosystème manquant',
    text: 'Les talents existent. Ce qui manque, ce sont les espaces pour apprendre, créer et coller les idées au réel.',
    image: '/images/pourquoi/ecosysteme.jpg',
    alt: 'Développeur travaillant sur un ordinateur portable',
  },
  {
    title: 'Une réponse locale',
    text: 'Sahel Hub construit au Niger un environnement où la tech et l’IA répondent d’abord aux défis du terrain.',
    image: '/images/pourquoi/local.jpg',
    alt: 'Professionnelle africaine dans un environnement de travail moderne',
  },
  {
    title: 'Une génération à faire émerger',
    text: 'Événements, formations, communauté et projets : tout converge pour accélérer les innovateurs d’ici.',
    image: '/images/pourquoi/generation.jpg',
    alt: 'Équipe collaborative travaillant ensemble sur un projet',
  },
]

export function Pourquoi() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      id="pourquoi"
      ref={ref}
      className="relative overflow-hidden border-t border-line bg-void py-20 sm:py-28 md:py-32"
    >
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -left-1/4 top-1/4 h-[50%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.14),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(244,239,230,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,230,0.5) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        {/* En-tête */}
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="font-display text-xs font-semibold uppercase tracking-[0.32em] text-ember"
          >
            02 — Pourquoi
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: easeOut, delay: 0.08 }}
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-sand sm:text-4xl md:text-5xl"
          >
            Pourquoi{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              Sahel Hub
            </span>{' '}
            ?
          </motion.h2>
        </div>

        {/* Image principale */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: easeOut, delay: 0.12 }}
          className="relative mt-10 overflow-hidden rounded-sm border border-line sm:mt-12"
        >
          <div className="relative aspect-[16/7] overflow-hidden sm:aspect-[21/9]">
            <motion.img
              src="/images/pourquoi/hero.jpg"
              alt="Équipe collaborant autour d'une table de travail"
              style={{ y: imageY }}
              className="absolute inset-0 h-[115%] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-void/80 via-void/20 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 md:p-10">
              <p className="max-w-2xl text-base leading-relaxed text-sand/90 sm:text-lg md:text-xl">
                L&apos;Afrique possède un immense potentiel humain, mais manque
                encore d&apos;écosystèmes permettant aux talents technologiques
                de se développer.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Narrative + réponse */}
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="relative border-l border-ember/40 pl-5 sm:pl-6"
          >
            <p className="font-display text-xl font-semibold leading-snug text-sand sm:text-2xl md:text-[1.65rem] md:leading-snug">
              Sahel Hub est la réponse : un écosystème qui connecte les jeunes
              talents, les passionnés, les entrepreneurs et les chercheurs autour
              de l&apos;IA et de l&apos;innovation.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
            className="text-base leading-relaxed text-mist sm:text-lg"
          >
            Accélérer l&apos;essor de la technologie au Niger pour faire émerger
            une nouvelle génération d&apos;innovateurs — du Sahel vers le monde.
          </motion.p>
        </div>

        {/* Piliers avec images */}
        <ul className="mt-14 grid gap-5 sm:mt-16 sm:gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <motion.li
              key={pillar.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                ease: easeOut,
                delay: 0.1 + index * 0.1,
              }}
              className="group overflow-hidden rounded-sm border border-line bg-ink/40 transition-colors duration-300 hover:border-ember/30"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
                <span className="absolute left-4 top-4 font-display text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-ember">
                  0{index + 1}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold tracking-tight text-sand transition-colors duration-300 group-hover:text-ember-soft sm:text-xl">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist sm:text-[0.95rem]">
                  {pillar.text}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
