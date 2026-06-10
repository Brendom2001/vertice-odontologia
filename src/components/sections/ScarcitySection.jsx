import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ScarcitySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section
      ref={ref}
      className="section-ivory border-y border-ivory-alt py-10 md:py-12"
      aria-label="Disponibilidade de agenda"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-copper flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="font-body text-base font-medium text-ink">
                Agenda de novembro com últimas vagas disponíveis
              </p>
              <p className="font-body text-sm text-ink/55 mt-1">
                Avaliações de novos pacientes estão com janelas limitadas este mês.
              </p>
            </div>
          </div>
          <Link
            to="/contato"
            className="flex-shrink-0 font-body text-sm text-copper border border-copper/40 px-6 py-2.5 hover:bg-copper hover:text-ivory transition-all duration-300"
          >
            Verificar disponibilidade
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
