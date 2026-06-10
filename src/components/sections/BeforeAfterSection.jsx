import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const cases = [
  {
    label: 'Caso 01',
    problem: 'Manchas intrínsecas por tetraciclina',
    solution: 'Lentes de contato dental — porcelana feldspática',
    before: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1601049541271-c8786dc7bfdb?w=800&q=80',
  },
  {
    label: 'Caso 02',
    problem: 'Perda de três elementos posteriores',
    solution: 'Implantes guiados com coroas em zircônia',
    before: 'https://images.unsplash.com/photo-1609840112990-a58db3213f8b?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
  },
  {
    label: 'Caso 03',
    problem: 'Desgaste severo por bruxismo',
    solution: 'Reabilitação oral completa — cerâmica de alto desempenho',
    before: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1588776814546-1ffedbbe94b4?w=800&q=80',
  },
]

function ComparisonSlider({ before, after, label }) {
  const [value, setValue] = useState(50)
  const containerRef = useRef(null)

  const handlePointerDown = (e) => {
    e.stopPropagation()
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] overflow-hidden bg-petrol select-none"
      aria-label={`Comparação antes e depois — ${label}`}
    >
      {/* After image (full width, background) */}
      <img
        src={after}
        alt={`Depois — ${label}`}
        loading="lazy"
        width={800}
        height={500}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Before image (clipped) */}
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
        <div className="absolute inset-0 bg-petrol/10" />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-ivory/80"
        style={{ left: `${value}%` }}
        aria-hidden="true"
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-ivory flex items-center justify-center shadow-lg">
          <span className="text-petrol text-xs font-body font-medium select-none">⟷</span>
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 font-body text-[10px] text-ivory bg-petrol/60 backdrop-blur-sm px-2.5 py-1 tracking-widest uppercase">
        Antes
      </span>
      <span className="absolute top-3 right-3 font-body text-[10px] text-ivory bg-petrol/60 backdrop-blur-sm px-2.5 py-1 tracking-widest uppercase">
        Depois
      </span>

      {/* Range input */}
      <input
        type="range"
        min={5}
        max={95}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        onPointerDown={handlePointerDown}
        className="comparison-slider"
        aria-label={`Arrastar para comparar antes e depois — ${label}`}
      />
    </div>
  )
}

export default function BeforeAfterSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      className="section-ivory-alt py-20 md:py-28"
      aria-label="Resultados antes e depois"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <p className="eyebrow mb-3">Resultados reais</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-ink text-balance max-w-xl">
            Três casos. Arraste para comparar.
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
            >
              <ComparisonSlider before={c.before} after={c.after} label={c.label} />
              <div className="bg-ivory p-5">
                <p className="eyebrow mb-2 text-copper/70">{c.label}</p>
                <p className="font-body text-xs text-ink/50 mb-1">{c.problem}</p>
                <p className="font-body text-sm text-ink/80 font-medium">{c.solution}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
