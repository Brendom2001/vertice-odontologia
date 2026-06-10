import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials } from '../../data/testimonials'

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = (i) => {
    setDirection(i > active ? 1 : -1)
    setActive(i)
  }
  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length)
  const next = () => goTo((active + 1) % testimonials.length)

  const t = testimonials[active]

  return (
    <section
      className="section-ivory py-20 md:py-28 overflow-hidden"
      aria-label="Depoimentos de pacientes"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <p className="eyebrow mb-3">O que dizem</p>
        <h2 className="font-display text-3xl md:text-4xl font-medium text-ink mb-14 text-balance max-w-lg">
          Quem já passou pela cadeira
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Testimonial text */}
          <div className="lg:col-span-3 relative min-h-[200px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={{
                  enter: (d) => ({ x: d * 60, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (d) => ({ x: d * -60, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
              >
                <blockquote>
                  <span className="block text-copper text-4xl leading-none mb-2 font-display" aria-hidden="true">"</span>
                  <p className="font-display text-xl md:text-2xl font-medium text-ink/80 leading-relaxed mb-6 italic">
                    {t.text}
                  </p>
                  <footer className="flex items-center gap-4">
                    <div>
                      <p className="font-body text-sm font-medium text-ink">{t.name}</p>
                      <p className="font-body text-xs text-ink/50 mt-0.5">
                        {t.age} anos · {t.treatment}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center gap-6 mt-10">
              <button
                onClick={prev}
                aria-label="Depoimento anterior"
                className="w-11 h-11 flex items-center justify-center border border-ink/20 text-ink/50 hover:border-copper hover:text-copper transition-all duration-200"
              >
                ←
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Ir para depoimento ${i + 1}`}
                    className={`transition-all duration-300 rounded-full ${
                      i === active ? 'w-5 h-1.5 bg-copper' : 'w-1.5 h-1.5 bg-ink/20 hover:bg-ink/40'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Próximo depoimento"
                className="w-11 h-11 flex items-center justify-center border border-ink/20 text-ink/50 hover:border-copper hover:text-copper transition-all duration-200"
              >
                →
              </button>
            </div>
          </div>

          {/* Floating cards */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {testimonials.map((t, i) => (
              <motion.button
                key={i}
                onClick={() => goTo(i)}
                className={`p-4 text-left border transition-all duration-300 ${
                  i === active
                    ? 'border-copper bg-copper/5'
                    : 'border-ivory-alt bg-ivory-alt hover:border-copper/40'
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              >
                <p className="font-body text-xs font-medium text-ink mb-1">{t.name}</p>
                <p className="font-body text-[10px] text-ink/50">{t.treatment}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
