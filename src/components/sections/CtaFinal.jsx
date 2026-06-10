import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import MagneticButton from '../MagneticButton'
import SignatureLine from '../SignatureLine'

export default function CtaFinal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section
      ref={ref}
      className="section-petrol py-24 md:py-32 relative overflow-hidden"
      aria-label="Chamada para ação final"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #F7F4EE 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center relative">
        <motion.p
          className="eyebrow mb-4 text-copper"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          O próximo passo
        </motion.p>
        <motion.h2
          className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-ivory leading-tight mb-5 text-balance mx-auto max-w-2xl"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        >
          Seu sorriso já existe. A gente só vai revelá-lo com precisão.
        </motion.h2>
        <motion.p
          className="font-body text-base text-ivory/60 mb-10 max-w-md mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Agende sua Avaliação Digital Completa. Diagnóstico preciso, plano de tratamento claro,
          sem compromisso.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <MagneticButton
            as={Link}
            to="/contato"
            className="btn-primary bg-copper hover:bg-copper-light text-sm px-10 py-4"
          >
            Agendar Avaliação Gratuita
          </MagneticButton>
        </motion.div>

        <div className="mt-12 flex justify-center opacity-30" aria-hidden="true">
          <SignatureLine variant="divider" delay={0.5} duration={1.4} />
        </div>
      </div>
    </section>
  )
}
