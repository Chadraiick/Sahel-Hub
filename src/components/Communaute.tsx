import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

const profiles = [
  {
    id: 'etudiants',
    label: 'Étudiants',
    text: 'Curieux, motivés, prêts à apprendre sur le terrain.',
    image: '/images/communaute/etudiants.jpg',
    span: 'lg:col-span-2 lg:row-span-2',
    tall: true,
  },
  {
    id: 'developpeurs',
    label: 'Développeurs',
    text: 'Ceux qui transforment les idées en produits utiles.',
    image: '/images/communaute/developpeurs.jpg',
    span: '',
    tall: false,
  },
  {
    id: 'entrepreneurs',
    label: 'Entrepreneurs',
    text: 'Bâtisseurs d’entreprises ancrées dans le réel.',
    image: '/images/communaute/entrepreneurs.jpg',
    span: '',
    tall: false,
  },
  {
    id: 'chercheurs',
    label: 'Chercheurs',
    text: 'Esprits critiques qui questionnent et expérimentent.',
    image: '/images/communaute/chercheurs.jpg',
    span: '',
    tall: false,
  },
  {
    id: 'passionnes',
    label: 'Passionnés IA',
    text: 'Explorateurs des modèles, des données et de l’impact.',
    image: '/images/communaute/passionnes.jpg',
    span: 'lg:col-span-2',
    tall: false,
  },
] as const

const stats = [
  { value: '320+', label: 'Membres actifs' },
  { value: '6', label: 'Villes touchées' },
  { value: '18', label: 'Événements / an' },
  { value: '40+', label: 'Projets lancés' },
] as const

const testimonials = [
  {
    name: 'Aïcha Moussa',
    role: 'Étudiante en informatique — Niamey',
    quote:
      'Sahel Hub m’a donné un espace où je peux apprendre l’IA sans me sentir seule. Les rencontres changent vraiment la donne.',
    image: '/images/communaute/temoin-1.jpg',
  },
  {
    name: 'Ibrahim Sani',
    role: 'Développeur full-stack — Maradi',
    quote:
      'J’ai trouvé des co-équipiers, des mentors et la confiance de lancer mon premier prototype. La communauté pousse à agir.',
    image: '/images/communaute/temoin-2.jpg',
  },
  {
    name: 'Fatoumata Diallo',
    role: 'Entrepreneure tech — Zinder',
    quote:
      'Ce n’est pas juste du networking : on construit ensemble. Chaque atelier m’a rapprochée d’un produit utile pour le terrain.',
    image: '/images/communaute/temoin-3.jpg',
  },
] as const

export function Communaute() {
  return (
    <section
      id="communaute"
      className="relative overflow-hidden border-t border-line bg-ink py-20 sm:py-28 md:py-32"
    >
      {/* Fond subtil — touches de connexion, très discrètes */}
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[55%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.11),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-1/4 bottom-0 h-[40%] w-[45%] rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.06),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        aria-hidden="true"
      >
        <line x1="8%" y1="22%" x2="28%" y2="38%" stroke="#f4efe6" strokeWidth="1" />
        <line x1="72%" y1="18%" x2="92%" y2="34%" stroke="#f4efe6" strokeWidth="1" />
        <line x1="15%" y1="78%" x2="40%" y2="88%" stroke="#f4efe6" strokeWidth="1" />
        <circle cx="8%" cy="22%" r="2.5" fill="#f15a24" />
        <circle cx="28%" cy="38%" r="2" fill="#f4efe6" />
        <circle cx="72%" cy="18%" r="2" fill="#f4efe6" />
        <circle cx="92%" cy="34%" r="2.5" fill="#f15a24" />
        <circle cx="15%" cy="78%" r="2" fill="#f4efe6" />
        <circle cx="40%" cy="88%" r="2.5" fill="#f15a24" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        {/* En-tête */}
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="font-display text-xs font-semibold uppercase tracking-[0.32em] text-ember"
          >
            05 — Communauté
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: easeOut, delay: 0.08 }}
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-sand sm:text-4xl md:text-5xl"
          >
            Une communauté de{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              bâtisseurs.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.15 }}
            className="mt-5 text-base leading-relaxed text-mist sm:text-lg"
          >
            Des visages, des parcours, une même envie : apprendre, créer et
            faire avancer la tech au Niger — ensemble.
          </motion.p>
        </div>

        {/* Collage immersif des profils */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          {profiles.map((profile, index) => (
            <motion.figure
              key={profile.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: easeOut,
                delay: 0.08 + index * 0.08,
              }}
              className={`group relative overflow-hidden rounded-sm border border-line ${profile.span} ${
                profile.tall
                  ? 'aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:min-h-[28rem]'
                  : 'aspect-[4/3] sm:aspect-[5/4]'
              }`}
            >
              <img
                src={profile.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/45 to-void/10" />
              <div className="absolute inset-0 bg-gradient-to-br from-ember/0 to-ember/0 transition-colors duration-500 group-hover:from-ember/10 group-hover:to-transparent" />

              <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <p className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ember sm:text-xs">
                  0{index + 1}
                </p>
                <p
                  className={`mt-1.5 font-display font-bold tracking-tight text-sand ${
                    profile.tall
                      ? 'text-xl sm:text-2xl md:text-3xl'
                      : 'text-base sm:text-lg'
                  }`}
                >
                  {profile.label}
                </p>
                <p
                  className={`mt-1 text-mist ${
                    profile.tall
                      ? 'max-w-sm text-sm sm:text-base'
                      : 'hidden text-xs sm:block sm:text-sm'
                  }`}
                >
                  {profile.text}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Bande humaine — moment collectif */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="relative mt-3 overflow-hidden rounded-sm border border-line sm:mt-4 lg:mt-5"
        >
          <div className="relative aspect-[21/7] sm:aspect-[21/6]">
            <img
              src="/images/communaute/collage.jpg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void via-void/55 to-void/25" />
            <div className="absolute inset-0 flex items-end p-5 sm:p-8 md:p-10">
              <p className="max-w-xl font-display text-lg font-semibold leading-snug text-sand sm:text-xl md:text-2xl">
                Une génération qui se connecte pour bâtir l&apos;avenir tech du
                Sahel.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bande de stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: easeOut }}
          className="relative mt-14 overflow-hidden border-y border-line sm:mt-20"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(241,90,36,0.06),transparent)]"
            aria-hidden="true"
          />
          <ul className="relative grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
            {stats.map((stat, index) => (
              <motion.li
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.55,
                  ease: easeOut,
                  delay: 0.08 + index * 0.08,
                }}
                className={`px-4 py-8 text-center sm:px-6 sm:py-10 ${
                  index < 2 ? 'border-b border-line md:border-b-0' : ''
                } ${index % 2 === 0 ? 'border-r border-line md:border-r-0' : ''}`}
              >
                <p className="font-display text-3xl font-bold tracking-tight text-sand sm:text-4xl md:text-5xl">
                  <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                </p>
                <p className="mt-2 font-display text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-mist sm:text-xs">
                  {stat.label}
                </p>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Témoignages */}
        <div className="mt-14 sm:mt-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="font-display text-xs font-semibold uppercase tracking-[0.32em] text-ember"
          >
            Voix de la communauté
          </motion.p>

          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {testimonials.map((t, index) => (
              <motion.blockquote
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  ease: easeOut,
                  delay: 0.1 + index * 0.1,
                }}
                className="relative border-l border-ember/40 pl-5 sm:pl-6"
              >
                <p className="text-base leading-relaxed text-sand/90 sm:text-[1.05rem]">
                  « {t.quote} »
                </p>
                <footer className="mt-5 flex items-center gap-3">
                  <img
                    src={t.image}
                    alt=""
                    className="h-11 w-11 rounded-full object-cover ring-1 ring-line"
                    loading="lazy"
                  />
                  <div>
                    <cite className="not-italic font-display text-sm font-bold text-sand">
                      {t.name}
                    </cite>
                    <p className="mt-0.5 text-xs text-mist">{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
