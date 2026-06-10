import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import PageHero from '../components/PageHero'
import { results, testimonials } from '../data/testimonials'
import CtaFinal from '../components/sections/CtaFinal'

function ComparisonSlider({ before, after, label }) {
  const [value, setValue] = useState(50)

  return (
    <div
      className="relative aspect-[16/10] overflow-hidden bg-petrol select-none"
      aria-label={`Comparação antes e depois — ${label}`}
    >
      <img
        src={after}
        alt={`Depois — ${label}`}
        loading="lazy"
        width={800}
        height={500}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${value}%` }}
      >
        <img
          src={before}
          alt={`Antes — ${label}`}
          loading="lazy"
          width={800}
          height={500}
          className="w-full h-full object-cover"
          style={{ minWidth: `${10000 / value}%`, maxWidth: 'none' }}
        />
      </div>
      <div
        className="absolute top-0 bottom-0 w-px bg-ivory/80"
        style={{ left: `${value}%` }}
        aria-hidden="true"
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-ivory flex items-center justify-center shadow-lg">
          <span className="text-petrol text-xs font-body select-none">⟷</span>
        </div>
      </div>
      <span className="absolute top-3 left-3 font-body text-[10px] text-ivory bg-petrol/60 backdrop-blur-sm px-2.5 py-1 tracking-widest uppercase">Antes</span>
      <span className="absolute top-3 right-3 font-body text-[10px] text-ivory bg-petrol/60 backdrop-blur-sm px-2.5 py-1 tracking-widest uppercase">Depois</span>
      <input
        type="range"
        min={5}
        max={95}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        onPointerDown={(e) => e.stopPropagation()}
        className="comparison-slider"
        aria-label={`Arrastar para comparar — ${label}`}
      />
    </div>
  )
}

function ResultCard({ result, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1 + (index % 2) * 0.1, ease: [0.76, 0, 0.24, 1] }}
      className="bg-ivory"
    >
      <ComparisonSlider before={result.before} after={result.after} label={result.label} />
      <div className="p-6">
        <p className="eyebrow mb-2 text-copper/70">{result.label}</p>
        <dl className="space-y-1.5">
          <div>
            <dt className="font-body text-[10px] text-ink/40 uppercase tracking-wide">Situação inicial</dt>
            <dd className="font-body text-sm text-ink/70 mt-0.5">{result.problem}</dd>
          </div>
          <div>
            <dt className="font-body text-[10px] text-ink/40 uppercase tracking-wide">Solução aplicada</dt>
            <dd className="font-body text-sm font-medium text-ink mt-0.5">{result.solution}</dd>
          </div>
          <div>
            <dt className="font-body text-[10px] text-ink/40 uppercase tracking-wide">Duração</dt>
            <dd className="font-body text-sm text-ink/70 mt-0.5">{result.duration}</dd>
          </div>
        </dl>
      </div>
    </motion.div>
  )
}

export default function Resultados() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Casos reais"
        title="Resultados que mostram o que planejamento preciso entrega"
        subtitle="Arraste as imagens para comparar antes e depois. Cada caso com contexto real."
        breadcrumb={[{ label: 'Resultados' }]}
      />

      <section
        className="section-ivory py-16 md:py-24"
        aria-label="Galeria de resultados"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((result, i) => (
              <ResultCard key={result.id} result={result} index={i} />
            ))}
          </div>

          <p className="font-body text-xs text-ink/40 mt-10 max-w-xl">
            * Os resultados apresentados são de casos reais realizados na Vértice Odontologia.
            Os resultados individuais podem variar de acordo com as características clínicas de cada paciente.
            Imagens autorizadas pelos pacientes mediante assinatura de termo de consentimento.
          </p>
        </div>
      </section>

      {/* Intercalated testimonials */}
      <section
        className="section-ivory-alt py-16 md:py-20"
        aria-label="Depoimentos sobre os resultados"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="eyebrow mb-8">Na voz de quem viveu</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 2).map((t, i) => {
              const ref = useRef(null)
              const inView = useInView(ref, { once: true, amount: 0.3 })
              return (
                <motion.blockquote
                  key={t.id}
                  ref={ref}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  className="bg-ivory p-8"
                >
                  <span className="block text-copper text-3xl leading-none mb-2 font-display" aria-hidden="true">"</span>
                  <p className="font-display text-lg font-medium text-ink/80 leading-relaxed italic mb-5">
                    {t.text}
                  </p>
                  <footer>
                    <p className="font-body text-sm font-medium text-ink">{t.name}</p>
                    <p className="font-body text-xs text-ink/50 mt-0.5">{t.age} anos · {t.treatment}</p>
                  </footer>
                </motion.blockquote>
              )
            })}
          </div>
        </div>
      </section>

      <CtaFinal />
    </main>
  )
}
