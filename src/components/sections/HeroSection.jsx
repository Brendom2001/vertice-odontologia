import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import SignatureLine from '../SignatureLine'
import MagneticButton from '../MagneticButton'

function AnimatedCounter({ target, suffix = '', duration = 2.2, delay = 0 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const startTime = performance.now() + delay * 1000
    let raf

    const tick = (now) => {
      if (now < startTime) { raf = requestAnimationFrame(tick); return }
      const elapsed = now - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started, target, duration, delay])

  return <span ref={ref}>{count.toLocaleString('pt-BR')}{suffix}</span>
}

const headline = 'Odontologia de precisão para sorrisos que falam por você'

export default function HeroSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const words = headline.split(' ')

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-petrol flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #F7F4EE 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Parallax image (right side) */}
      <motion.div
        style={{ y: bgY }}
        className="absolute right-0 top-0 w-full md:w-1/2 h-full"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-petrol via-petrol/70 to-petrol/20 z-10" />
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&q=85"
          alt=""
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>

      {/* Signature SVG line */}
      <div className="absolute bottom-[20%] left-0 w-full z-10 pointer-events-none" aria-hidden="true">
        <SignatureLine
          variant="hero"
          className="w-full max-w-[900px] opacity-60"
          delay={1.0}
          duration={1.8}
        />
      </div>

      <div className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-12 pt-24 pb-20 w-full">
        <div className="max-w-[680px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="eyebrow mb-6 text-copper"
          >
            Jardins, São Paulo — desde 2009
          </motion.p>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-ivory leading-[1.05] mb-8 text-balance">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.1 + i * 0.055,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="inline-block mr-[0.25em] last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="font-body text-base md:text-lg text-ivory/65 leading-relaxed max-w-[480px] mb-10"
          >
            Tecnologia de escaneamento 3D, planejamento digital e materiais cerâmicos de elite —
            a serviço de um resultado que é seu, não de uma formula.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <MagneticButton
              as={Link}
              to="/contato"
              className="btn-primary text-sm"
            >
              Agendar Avaliação Digital
            </MagneticButton>
            <Link to="/tratamentos" className="btn-ghost text-sm">
              Ver Tratamentos
            </Link>
          </motion.div>

          {/* Counters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-wrap gap-8 md:gap-12 border-t border-ivory/10 pt-8"
          >
            {[
              { value: 2400, suffix: '+', label: 'sorrisos transformados' },
              { value: 15, suffix: ' anos', label: 'de excelência clínica' },
              { value: 98, suffix: '%', label: 'índice de satisfação' },
            ].map((stat, i) => (
              <div key={i} className="min-w-[120px]">
                <p className="font-display text-2xl md:text-3xl font-medium text-ivory">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} delay={1.1 + i * 0.15} />
                </p>
                <p className="font-body text-xs text-ivory/50 mt-1 tracking-wide">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-body text-[10px] text-ivory/30 tracking-widest uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-copper/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}
