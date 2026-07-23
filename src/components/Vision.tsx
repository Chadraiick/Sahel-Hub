import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useRef, useState } from 'react'

const easeOut = [0.22, 1, 0.36, 1] as const

const stages = [
  {
    id: 'niger',
    label: 'Niger',
    text: 'Le point de départ — talents, idées et ambition locale.',
    radius: 48,
  },
  {
    id: 'sahel',
    label: 'Sahel',
    text: 'Un réseau qui relie les hubs d’innovation de la région.',
    radius: 92,
  },
  {
    id: 'afrique',
    label: 'Afrique',
    text: 'Des collaborations continentales pour scaler l’impact.',
    radius: 142,
  },
  {
    id: 'monde',
    label: 'Monde',
    text: 'Une voix africaine dans la tech et l’IA globale.',
    radius: 198,
  },
] as const

export function Vision() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const pulse = useTransform(scrollYProgress, [0.2, 0.8], [0.92, 1.08])
  const ringOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0.35, 1])

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (value < 0.28) setActiveIndex(0)
    else if (value < 0.42) setActiveIndex(1)
    else if (value < 0.56) setActiveIndex(2)
    else setActiveIndex(3)
  })

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="relative overflow-hidden border-t border-line bg-ink py-20 sm:py-28 md:py-36"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(241,90,36,0.14),transparent_60%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(244,239,230,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,230,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="font-display text-xs font-semibold uppercase tracking-[0.32em] text-ember"
          >
            07 — Vision
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: easeOut, delay: 0.08 }}
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-sand sm:text-4xl md:text-6xl"
          >
            Du Niger vers le{' '}
            <span className="bg-gradient-to-r from-ember-soft to-ember bg-clip-text text-transparent">
              monde.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.15 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
          >
            Une trajectoire claire : ancrer l’innovation au Niger, rayonner dans
            le Sahel, connecter l’Afrique, dialoguer avec le monde.
          </motion.p>
        </div>

        {/* Animation immersive — anneaux concentriques */}
        <div className="relative mx-auto mt-14 flex max-w-3xl flex-col items-center sm:mt-20">
          <div className="relative aspect-square w-full max-w-[28rem] sm:max-w-[34rem]">
            <motion.svg
              viewBox="0 0 440 440"
              className="h-full w-full"
              style={{ scale: pulse, opacity: ringOpacity }}
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="vision-core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f15a24" stopOpacity="0.55" />
                  <stop offset="55%" stopColor="#f15a24" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#f15a24" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="220" cy="220" r="210" fill="url(#vision-core)" />

              {stages.map((stage, index) => {
                const isActive = index <= activeIndex
                return (
                  <motion.circle
                    key={stage.id}
                    cx="220"
                    cy="220"
                    r={stage.radius}
                    fill="none"
                    stroke={isActive ? '#f15a24' : 'rgba(244,239,230,0.18)'}
                    strokeWidth={isActive ? 1.6 : 1}
                    strokeDasharray={isActive ? '0' : '4 8'}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.9,
                      ease: easeOut,
                      delay: 0.15 + index * 0.18,
                    }}
                    style={{ transformOrigin: '220px 220px' }}
                  />
                )
              })}

              {/* Points orbitaux */}
              {stages.map((stage, index) => {
                const angle = (-90 + index * 90) * (Math.PI / 180)
                const x = 220 + Math.cos(angle) * stage.radius
                const y = 220 + Math.sin(angle) * stage.radius
                const isActive = index === activeIndex
                return (
                  <motion.circle
                    key={`${stage.id}-dot`}
                    cx={x}
                    cy={y}
                    r={isActive ? 5.5 : 3.5}
                    fill={index <= activeIndex ? '#f15a24' : '#f4efe6'}
                    animate={{
                      opacity: index <= activeIndex ? 1 : 0.35,
                      scale: isActive ? [1, 1.25, 1] : 1,
                    }}
                    transition={{
                      duration: isActive ? 1.6 : 0.4,
                      repeat: isActive ? Infinity : 0,
                      ease: 'easeInOut',
                    }}
                  />
                )
              })}

              {/* Noyau Niger */}
              <circle cx="220" cy="220" r="10" fill="#f15a24" />
              <circle
                cx="220"
                cy="220"
                r="18"
                fill="none"
                stroke="#ff7a45"
                strokeWidth="1"
                opacity="0.5"
              />
            </motion.svg>

            {/* Label flottant au centre */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div
                key={stages[activeIndex].id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: easeOut }}
                className="rounded-sm border border-line bg-void/70 px-4 py-2 text-center backdrop-blur-md"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-ember">
                  {stages[activeIndex].label}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Timeline narrative */}
          <ol className="mt-10 grid w-full gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {stages.map((stage, index) => {
              const isActive = index === activeIndex
              const isPast = index < activeIndex
              return (
                <motion.li
                  key={stage.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    ease: easeOut,
                    delay: 0.1 + index * 0.08,
                  }}
                  className={`relative border-l-2 pl-4 transition-colors duration-500 sm:border-l-0 sm:border-t-2 sm:pl-0 sm:pt-4 ${
                    isActive || isPast ? 'border-ember' : 'border-line'
                  }`}
                >
                  <p
                    className={`font-display text-[0.65rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-400 ${
                      isActive ? 'text-ember' : 'text-mist'
                    }`}
                  >
                    0{index + 1}
                  </p>
                  <p
                    className={`mt-1.5 font-display text-lg font-bold tracking-tight transition-colors duration-400 ${
                      isActive ? 'text-sand' : 'text-sand/60'
                    }`}
                  >
                    {stage.label}
                  </p>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed transition-colors duration-400 ${
                      isActive ? 'text-mist' : 'text-mist/60'
                    }`}
                  >
                    {stage.text}
                  </p>
                  {index < stages.length - 1 && (
                    <span
                      className="absolute -right-3 top-1/2 hidden font-display text-ember/50 lg:block"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
