import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import PageHero from '../components/PageHero'
import { treatments, categories } from '../data/treatments'
import FaqSection from '../components/sections/FaqSection'
import CtaFinal from '../components/sections/CtaFinal'

function TreatmentCard({ t, isOpen, onToggle }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      id={t.id}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      className="border border-ivory-alt bg-ivory"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-5 p-6 text-left group hover:bg-ivory-alt transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <div className="flex-shrink-0 w-12 h-12 bg-petrol/5 flex items-center justify-center text-copper text-lg group-hover:bg-petrol group-hover:text-ivory transition-all duration-300">
          {t.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <span className="eyebrow text-copper/70">{t.category}</span>
            <span className="font-body text-[10px] text-ink/40 tracking-wide">· {t.duration}</span>
          </div>
          <h3 className="font-display text-lg md:text-xl font-medium text-ink group-hover:text-petrol transition-colors">
            {t.name}
          </h3>
          <p className="font-body text-sm text-ink/55 mt-1 line-clamp-1">{t.shortDesc}</p>
        </div>
        <span
          className={`flex-shrink-0 w-6 h-6 border border-ink/20 flex items-center justify-center text-ink/40 transition-all duration-300 group-hover:border-copper group-hover:text-copper ${
            isOpen ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="border-t border-ivory-alt">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                {/* Image */}
                <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-petrol/30" />
                </div>
                {/* Details */}
                <div className="lg:col-span-2 p-6 md:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p className="eyebrow mb-2 text-copper/70">Sobre o tratamento</p>
                      <p className="font-body text-sm text-ink/70 leading-relaxed mb-4">{t.description}</p>
                      <p className="eyebrow mb-2 text-copper/70">Para quem é indicado</p>
                      <p className="font-body text-sm text-ink/70 leading-relaxed">{t.indications}</p>
                    </div>
                    <div>
                      <p className="eyebrow mb-4 text-copper/70">Como funciona</p>
                      <ol className="space-y-4 mb-6">
                        {t.steps.map((step, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="flex-shrink-0 w-5 h-5 bg-petrol text-ivory font-body text-[10px] flex items-center justify-center mt-0.5">
                              {i + 1}
                            </span>
                            <div>
                              <p className="font-body text-sm font-medium text-ink">{step.title}</p>
                              <p className="font-body text-xs text-ink/55 mt-1 leading-relaxed">{step.desc}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                      <p className="eyebrow mb-3 text-copper/70">Perguntas específicas</p>
                      <div className="space-y-3">
                        {t.faq.map((f, i) => (
                          <div key={i}>
                            <p className="font-body text-xs font-medium text-ink">{f.q}</p>
                            <p className="font-body text-xs text-ink/55 mt-1 leading-relaxed">{f.a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Tratamentos() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [openId, setOpenId] = useState(null)

  const filtered = activeCategory === 'Todos'
    ? treatments
    : treatments.filter((t) => t.category === activeCategory)

  return (
    <main id="main-content">
      <PageHero
        eyebrow="O que oferecemos"
        title="Tratamentos com precisão diagnóstica e materiais de elite"
        subtitle="Da primeira consulta ao resultado final, cada etapa é planejada digitalmente e executada com os melhores materiais disponíveis."
        breadcrumb={[{ label: 'Tratamentos' }]}
      />

      <section
        className="section-ivory py-16 md:py-24"
        aria-label="Lista de tratamentos"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Filter */}
          <div
            className="flex flex-wrap gap-2 mb-10"
            role="group"
            aria-label="Filtrar por categoria"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenId(null) }}
                className={`font-body text-xs tracking-wide px-4 py-2 border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-petrol text-ivory border-petrol'
                    : 'bg-ivory text-ink/60 border-ink/20 hover:border-copper hover:text-copper'
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Treatments */}
          <motion.div layout className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((t) => (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <TreatmentCard
                    t={t}
                    isOpen={openId === t.id}
                    onToggle={() => setOpenId(openId === t.id ? null : t.id)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CtaFinal />
    </main>
  )
}
