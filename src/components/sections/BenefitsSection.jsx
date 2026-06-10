import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fears = [
  {
    icon: '♡',
    fear: 'Tenho medo de dentista.',
    answer: 'Levamos isso a sério. Nosso protocolo começa com anestesia tópica antes de qualquer injeção, passa pelo ritmo que você define e, quando necessário, inclui sedação consciente com anestesista. Ninguém é pressionado.',
  },
  {
    icon: '◎',
    fear: 'Quanto vai custar?',
    answer: 'Avaliação digital gratuita, plano de tratamento detalhado com todos os valores antes de qualquer decisão. Parcelamento em até 24 vezes. Sem cobranças surpresa no meio do tratamento — nunca.',
  },
  {
    icon: '◷',
    fear: 'Não tenho tempo.',
    answer: 'Planejamento digital reduz o número de sessões necessárias. Agenda gerenciada com cuidado — você não espera por encaixe. Resultados como lentes de contato dental ficam prontos em 2 semanas.',
  },
  {
    icon: '◈',
    fear: 'Vai durar?',
    answer: 'Usamos apenas materiais com evidência clínica: implantes Straumann e Nobel, cerâmicas Ivoclar, alinhadores Invisalign. Acompanhamento pós-tratamento incluso. Lentes de contato dental com durabilidade documentada de 15 a 20 anos.',
  },
]

export default function BenefitsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      className="section-ivory py-20 md:py-28"
      aria-label="Respostas para suas dúvidas"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-14">
          <p className="eyebrow mb-3">Sem rodeios</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-ink text-balance max-w-lg">
            O que você precisa saber antes de agendar
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ivory-alt">
          {fears.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
              className="bg-ivory p-8 md:p-10 group"
            >
              <span
                className="text-copper text-xl mb-5 block opacity-70 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h3 className="font-display text-xl font-medium text-ink mb-4 italic">
                "{item.fear}"
              </h3>
              <p className="font-body text-sm text-ink/65 leading-relaxed">
                {item.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
