import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import MagneticButton from '../MagneticButton'
import SignatureLine from '../SignatureLine'

const included = [
  'Escaneamento intraoral 3D sem moldeira',
  'Análise oclusal e periodontal computadorizada',
  'Simulação digital do seu sorriso (DSD)',
  'Plano de tratamento detalhado por escrito',
  'Valores e condições de parcelamento',
  'Consulta de segunda opinião se necessário',
]

export default function OfferSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      ref={ref}
      className="section-petrol py-20 md:py-28 relative overflow-hidden"
      aria-label="Oferta de avaliação digital"
    >
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #F7F4EE 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.p
              className="eyebrow mb-4 text-copper"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Para novos pacientes
            </motion.p>
            <motion.h2
              className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-ivory leading-tight mb-5 text-balance"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            >
              Avaliação Digital Completa
            </motion.h2>
            <motion.p
              className="font-body text-base text-ivory/65 leading-relaxed mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Antes de qualquer decisão, você merece um diagnóstico completo —
              não uma consulta relâmpago. Nossa avaliação inicial inclui tudo que
              um plano de tratamento precisa para ser preciso.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <MagneticButton
                as={Link}
                to="/contato"
                className="btn-primary bg-copper hover:bg-copper-light text-sm"
              >
                Quero agendar minha avaliação
              </MagneticButton>
            </motion.div>

            <div className="mt-10 -ml-2" aria-hidden="true">
              <SignatureLine variant="divider" delay={0.5} duration={1.4} />
            </div>
          </div>

          <motion.ul
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            {included.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.4 + i * 0.07 }}
                className="flex items-start gap-4 py-3 border-b border-ivory/10 last:border-0"
              >
                <span className="mt-0.5 w-1 h-1 rounded-full bg-copper flex-shrink-0" aria-hidden="true" />
                <span className="font-body text-sm text-ivory/75">{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
