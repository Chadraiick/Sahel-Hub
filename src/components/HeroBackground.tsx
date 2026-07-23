import { motion } from 'framer-motion'
import { NIGER_MAP_PATH, NIGER_MAP_VIEWBOX } from '../data/nigerPath'

/** Villes principales positionnées sur la carte SVG réelle du Niger. */
const cities = [
  { name: 'Niamey', cx: 92, cy: 708, r: 5.5, hub: true },
  { name: 'Tillabéri', cx: 70, cy: 640, r: 3.2 },
  { name: 'Dosso', cx: 155, cy: 725, r: 3.4 },
  { name: 'Tahoua', cx: 275, cy: 545, r: 3.8 },
  { name: 'Maradi', cx: 395, cy: 695, r: 4 },
  { name: 'Zinder', cx: 520, cy: 655, r: 4.2 },
  { name: 'Diffa', cx: 740, cy: 590, r: 3.6 },
  { name: 'Agadez', cx: 470, cy: 360, r: 4.5, hub: true },
  { name: 'Arlit', cx: 430, cy: 175, r: 3.2 },
]

const network = [
  [0, 1],
  [0, 2],
  [0, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [3, 7],
  [5, 7],
  [7, 8],
  [4, 7],
  [2, 4],
]

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_72%_48%,rgba(241,90,36,0.22),transparent_58%),radial-gradient(ellipse_50%_40%_at_15%_85%,rgba(241,90,36,0.07),transparent_50%),linear-gradient(180deg,#050505_0%,#0a0a0a_50%,#050505_100%)]" />

      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Carte réelle du Niger — adaptée mobile / tablette / desktop */}
      <motion.div
        className="absolute inset-x-0 top-[8%] flex h-[52%] items-center justify-center sm:top-[6%] sm:h-[55%] md:inset-y-0 md:right-[-2%] md:left-auto md:top-auto md:h-full md:w-[68%] lg:w-[62%]"
        initial={{ opacity: 0, scale: 0.96, x: 24 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] as const }}
      >
        <svg
          viewBox={NIGER_MAP_VIEWBOX}
          className="h-full w-[115%] max-w-none opacity-50 drop-shadow-[0_0_60px_rgba(241,90,36,0.18)] sm:w-[105%] sm:opacity-70 md:h-[88%] md:w-full md:opacity-100"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="niger-fill" x1="15%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#F15A24" stopOpacity="0.16" />
              <stop offset="45%" stopColor="#F15A24" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="niger-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF7A45" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="pulse-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F15A24" stopOpacity="0" />
              <stop offset="50%" stopColor="#FF7A45" stopOpacity="1" />
              <stop offset="100%" stopColor="#F15A24" stopOpacity="0" />
            </linearGradient>
            <filter id="map-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="node-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="niger-clip">
              <path d={NIGER_MAP_PATH} />
            </clipPath>
          </defs>

          {/* Halo derrière la carte */}
          <motion.path
            d={NIGER_MAP_PATH}
            fill="#F15A24"
            opacity={0.07}
            filter="url(#map-glow)"
            transform="translate(8 10)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.07 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          />

          {/* Contour réel du Niger */}
          <motion.path
            d={NIGER_MAP_PATH}
            fill="url(#niger-fill)"
            stroke="url(#niger-stroke)"
            strokeWidth={2.2}
            strokeLinejoin="round"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] as const, delay: 0.25 }}
          />

          {/* Grille interne légère (effet tech) */}
          <g opacity={0.12} clipPath="url(#niger-clip)">
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1={40}
                y1={60 + i * 52}
                x2={960}
                y2={60 + i * 52}
                stroke="#F4EFE6"
                strokeWidth={0.6}
              />
            ))}
            {Array.from({ length: 16 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={60 + i * 58}
                y1={40}
                x2={60 + i * 58}
                y2={760}
                stroke="#F4EFE6"
                strokeWidth={0.6}
              />
            ))}
          </g>

          {/* Liens réseau entre villes */}
          {network.map(([a, b], i) => {
            const from = cities[a]
            const to = cities[b]
            return (
              <motion.line
                key={`${from.name}-${to.name}`}
                x1={from.cx}
                y1={from.cy}
                x2={to.cx}
                y2={to.cy}
                stroke="rgba(241,90,36,0.45)"
                strokeWidth={1.4}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 1.1 + i * 0.07, ease: 'easeOut' }}
              />
            )
          })}

          {/* Pulse Niamey → Agadez → Diffa */}
          <motion.polyline
            points={`${cities[0].cx},${cities[0].cy} ${cities[7].cx},${cities[7].cy} ${cities[6].cx},${cities[6].cy}`}
            fill="none"
            stroke="url(#pulse-line)"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />

          {/* Nœuds villes */}
          {cities.map((city, i) => (
            <g key={city.name} filter="url(#node-glow)">
              <motion.circle
                cx={city.cx}
                cy={city.cy}
                r={city.r * 2.8}
                fill="none"
                stroke="#F15A24"
                strokeWidth={1}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0.5, 0], scale: [0.5, 1.4, 1.7] }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: 1.6 + i * 0.18,
                  ease: 'easeOut',
                }}
              />
              <motion.circle
                cx={city.cx}
                cy={city.cy}
                r={city.r}
                fill={city.hub ? '#FF7A45' : '#F15A24'}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 1.25 + i * 0.06 }}
              />
              <motion.text
                x={city.cx + (city.hub ? 12 : 10)}
                y={city.cy + 4}
                fill="#F4EFE6"
                fontSize={city.hub ? 18 : 14}
                fontFamily="Outfit, sans-serif"
                fontWeight={city.hub ? 600 : 400}
                className={city.hub ? undefined : 'max-md:hidden'}
                initial={{ opacity: 0 }}
                animate={{ opacity: city.hub ? 0.8 : 0.72 }}
                transition={{ delay: 1.5 + i * 0.05 }}
              >
                {city.name}
              </motion.text>
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Particules */}
      <div className="absolute inset-0">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-sand/35"
            style={{
              left: `${10 + ((i * 19) % 80)}%`,
              top: `${14 + ((i * 27) % 72)}%`,
            }}
            animate={{
              y: [0, -16 - (i % 4) * 3, 0],
              opacity: [0.12, 0.5, 0.12],
            }}
            transition={{
              duration: 5 + (i % 4),
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.18,
            }}
          />
        ))}
      </div>

      {/* Vignette — plus forte en bas sur mobile pour le texte */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.35)_0%,rgba(5,5,5,0.2)_28%,rgba(5,5,5,0.75)_58%,rgba(5,5,5,0.96)_100%)] md:bg-[linear-gradient(90deg,rgba(5,5,5,0.97)_0%,rgba(5,5,5,0.82)_28%,rgba(5,5,5,0.35)_52%,rgba(5,5,5,0.15)_72%,rgba(5,5,5,0.45)_100%),linear-gradient(180deg,rgba(5,5,5,0.55)_0%,transparent_22%,transparent_72%,rgba(5,5,5,0.92)_100%)]" />
    </div>
  )
}
