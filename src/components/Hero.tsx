import { motion } from 'framer-motion'
import { HeroBackground } from './HeroBackground'

const easeOut = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: easeOut, delay },
  }),
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-end overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-28 md:items-center md:pb-24 md:pt-24"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl">
          <motion.p
            custom={0.35}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display text-[2.55rem] font-extrabold leading-[1.05] tracking-tight text-sand sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Sahel{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              Hub
            </span>
          </motion.p>

          <motion.h1
            custom={0.55}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-4 max-w-2xl font-display text-xl font-semibold leading-snug tracking-tight text-sand/95 sm:mt-6 sm:text-2xl md:text-[2.15rem] md:leading-[1.2]"
          >
            L&apos;avenir technologique du Sahel commence ici.
          </motion.h1>

          <motion.p
            custom={0.72}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-mist sm:mt-5 sm:text-base md:text-lg"
          >
            Nous construisons une nouvelle génération d&apos;innovateurs grâce à
            la technologie, l&apos;intelligence artificielle et la collaboration.
          </motion.p>

          <motion.div
            custom={0.9}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#rejoindre"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-ember px-5 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember-soft sm:w-auto sm:px-6"
            >
              Rejoindre la communauté
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>

            <a
              href="#pourquoi"
              className="inline-flex w-full items-center justify-center rounded-sm border border-sand/25 bg-transparent px-5 py-3.5 text-sm font-semibold text-sand transition-colors duration-300 hover:border-sand/50 hover:bg-sand/5 sm:w-auto sm:px-6"
            >
              Découvrir Sahel Hub
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[0.65rem] uppercase tracking-[0.28em] text-mist/70">
            Explorer
          </span>
          <motion.span
            className="h-8 w-px origin-top bg-gradient-to-b from-ember to-transparent"
            animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
