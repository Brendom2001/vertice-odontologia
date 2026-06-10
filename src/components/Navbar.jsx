import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import MagneticButton from './MagneticButton'

const navLinks = [
  { to: '/', label: 'Início' },
  { to: '/clinica', label: 'A Clínica' },
  { to: '/tratamentos', label: 'Tratamentos' },
  { to: '/equipe', label: 'Equipe' },
  { to: '/resultados', label: 'Resultados' },
  { to: '/contato', label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navBg = isHome
    ? scrolled
      ? 'bg-ivory/90 backdrop-blur-[16px] shadow-sm'
      : 'bg-transparent'
    : 'bg-ivory/90 backdrop-blur-[16px] shadow-sm'

  const linkColor = isHome && !scrolled ? 'text-ivory/80 hover:text-ivory' : 'text-ink/70 hover:text-ink'
  const logoColor = isHome && !scrolled ? 'text-ivory' : 'text-petrol'

  return (
    <>
      <header
        className={`fixed top-[3px] left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
        role="banner"
      >
        <nav
          className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between"
          aria-label="Navegação principal"
        >
          <Link
            to="/"
            className={`font-display text-xl md:text-2xl font-medium tracking-tight transition-colors duration-300 ${logoColor}`}
          >
            Vértice
            <span className="text-copper">.</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `font-body text-[13px] tracking-wide transition-colors duration-200 relative group ${
                      isActive ? 'text-copper' : linkColor
                    }`
                  }
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-copper transition-all duration-300 group-hover:w-full" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <MagneticButton
              as={Link}
              to="/contato"
              className="btn-primary text-[13px] font-medium"
            >
              Agendar Avaliação
            </MagneticButton>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden flex flex-col gap-[5px] p-2 min-h-[44px] min-w-[44px] items-center justify-center transition-colors ${
              isHome && !scrolled ? 'text-ivory' : 'text-ink'
            }`}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block w-5 h-px bg-current origin-center transition-transform"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-5 h-px bg-current"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block w-5 h-px bg-current origin-center"
            />
          </button>
        </nav>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-petrol-deep lg:hidden flex flex-col items-center justify-center"
          >
            <nav aria-label="Menu mobile">
              <ul className="flex flex-col items-center gap-2" role="list">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `block py-3 font-display text-3xl font-medium text-center transition-colors ${
                          isActive ? 'text-copper' : 'text-ivory/80 hover:text-ivory'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                className="mt-10 flex flex-col items-center gap-4"
              >
                <Link
                  to="/contato"
                  className="btn-primary text-base px-10 py-4"
                >
                  Agendar Avaliação
                </Link>
                <a
                  href="tel:+551130458900"
                  className="font-body text-sm text-ivory/50 hover:text-ivory/80 transition-colors"
                >
                  (11) 3045-8900
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
