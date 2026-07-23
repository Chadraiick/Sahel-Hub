import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import { useEffect, useId, useState } from 'react'
import { Logo } from './Logo'

const links = [
  { href: '#pourquoi', label: 'Pourquoi' },
  { href: '#domaines', label: 'Domaines' },
  { href: '#evenements', label: 'Événements' },
  { href: '#communaute', label: 'Communauté' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 24)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.15 }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ${
        scrolled || open
          ? 'border-b border-line bg-void/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[4.5rem] sm:px-6 md:px-10">
        <Logo className="relative z-[60]" />

        {/* Desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-mist transition-colors duration-300 hover:text-sand"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#rejoindre"
            className="group relative hidden items-center overflow-hidden rounded-sm bg-ember px-4 py-2.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember-soft sm:inline-flex"
          >
            <span className="relative z-10">Rejoindre</span>
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 group-hover:translate-x-[100%]"
            />
          </a>

          {/* Bouton hamburger — mobile & tablette */}
          <button
            type="button"
            className="relative z-[60] inline-flex h-11 w-11 items-center justify-center rounded-sm border border-sand/20 text-sand transition-colors hover:border-sand/40 hover:bg-sand/5 lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Fermer' : 'Menu'}</span>
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <motion.span
                className="absolute left-0 top-0 block h-[1.5px] w-full origin-center bg-current"
                animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.28 }}
              />
              <motion.span
                className="absolute left-0 top-[6px] block h-[1.5px] w-full bg-current"
                animate={open ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute left-0 top-[12px] block h-[1.5px] w-full origin-center bg-current"
                animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.28 }}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Menu déroulant mobile / tablette */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Fermer le menu"
              className="fixed inset-0 top-16 z-40 bg-void/70 backdrop-blur-sm sm:top-[4.5rem] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
            />

            <motion.div
              id={menuId}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              className="absolute inset-x-0 top-full z-50 border-b border-line bg-void/95 backdrop-blur-xl lg:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            >
              <ul className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6 md:px-10">
                {links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.05, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="flex items-center justify-between border-b border-line py-4 text-base font-medium text-sand transition-colors hover:text-ember"
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-ember">
                        →
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mx-auto max-w-7xl px-4 pb-6 pt-2 sm:px-6 md:px-10">
                <a
                  href="#rejoindre"
                  onClick={closeMenu}
                  className="inline-flex w-full items-center justify-center rounded-sm bg-ember px-5 py-3.5 text-sm font-semibold text-void transition-colors hover:bg-ember-soft sm:w-auto"
                >
                  Rejoindre la communauté
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
