import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { treatments } from '../../data/treatments'
import { SignatureLineScroll } from '../SignatureLine'

const featured = treatments.slice(0, 6)

export default function TreatmentsGrid() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 })

  return (
    <section
      className="section-ivory py-20 md:py-28"
      aria-label="Tratamentos em destaque"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div ref={titleRef} className="max-w-xl mb-14">
          <motion.p
            className="eyebrow mb-3"
            initial={{ opacity: 0, y: 12 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            O que fazemos
          </motion.p>
          <motion.h2
            className="font-display text-3xl md:text-4xl font-medium text-ink leading-tight mb-4 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
          >
            Cada tratamento, um resultado planejado com precisão
          </motion.h2>
          <div className="-ml-1">
            <SignatureLineScroll variant="divider" inView={titleInView} />
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2 + i * 0.08, ease: [0.76, 0, 0.24, 1] }}
            >
              <Link
                to={`/tratamentos#${t.id}`}
                className="group block bg-ivory-alt rounded-none overflow-hidden hover:shadow-[0_8px_40px_-12px_rgba(181,118,74,0.3)] transition-all duration-400"
              >
                <div className="aspect-[4/3] overflow-hidden bg-ivory-alt relative">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-petrol/20 group-hover:bg-petrol/10 transition-colors duration-400" />
                  <span className="absolute top-4 right-4 font-body text-[10px] text-ivory bg-petrol/60 backdrop-blur-sm px-2.5 py-1 tracking-widest uppercase">
                    {t.category}
                  </span>
                </div>
                <div className="p-6">
                  <p className="font-body text-[10px] text-copper tracking-[0.15em] uppercase mb-2">
                    {t.icon} {t.duration}
                  </p>
                  <h3 className="font-display text-lg font-medium text-ink group-hover:text-petrol transition-colors duration-200 mb-2">
                    {t.name}
                  </h3>
                  <p className="font-body text-sm text-ink/60 leading-relaxed line-clamp-2">
                    {t.shortDesc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-4 font-body text-xs text-copper tracking-wide group-hover:gap-2.5 transition-all duration-200">
                    Saiba mais
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/tratamentos"
            className="inline-flex items-center gap-2 font-body text-sm text-copper border border-copper/40 px-8 py-3.5 hover:bg-copper hover:text-ivory transition-all duration-300"
          >
            Ver todos os tratamentos
          </Link>
        </div>
      </div>
    </section>
  )
}
