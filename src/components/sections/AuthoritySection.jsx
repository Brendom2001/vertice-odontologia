import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'

const credentials = [
  'FOUSP — Faculdade de Odontologia da USP',
  'Especialização em Implantodontia — Univ. Berna, CH',
  'Fellow da Academia Europeia de Osseointegração',
  'Certificação DSD — Design do Sorriso Digital',
]

export default function AuthoritySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section
      ref={ref}
      className="section-ivory-alt py-20 md:py-28 overflow-hidden"
      aria-label="Sobre a fundadora"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image with parallax */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
              <motion.img
                style={{ y: imgY }}
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80"
                alt="Dra. Helena Vasconcellos — fundadora da Vértice Odontologia"
                loading="lazy"
                width={600}
                height={750}
                className="w-full h-[110%] object-cover object-top -mt-[5%]"
              />
            </div>
            {/* Decorative copper border */}
            <div
              className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border border-copper/30 -z-10"
              aria-hidden="true"
            />
            {/* Stats badge */}
            <div className="absolute bottom-8 -right-2 md:right-8 bg-petrol text-ivory px-6 py-4">
              <p className="font-display text-2xl font-medium">15+</p>
              <p className="font-body text-xs text-ivory/60 tracking-wide mt-0.5">anos de prática</p>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.p
              className="eyebrow mb-4"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              A fundadora
            </motion.p>
            <motion.h2
              className="font-display text-3xl md:text-4xl font-medium text-ink leading-tight mb-5 text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            >
              Dra. Helena Vasconcellos
            </motion.h2>
            <motion.p
              className="font-body text-base text-ink/70 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Formada pela FOUSP e especialista em implantodontia pela Universidade de Berna,
              Helena fundou a Vértice com uma convicção simples: o resultado de um tratamento
              deve ser previsto antes de começar, não descoberto ao longo do caminho.
            </motion.p>
            <motion.p
              className="font-body text-base text-ink/70 leading-relaxed mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              Em 15 anos, coordenou mais de 2.400 casos de reabilitação oral complexa.
              Seu trabalho é pautado por um princípio que não negocia: só é bonito se funcionar.
            </motion.p>

            <motion.ul
              className="space-y-3 mb-8"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              {credentials.map((c, i) => (
                <li key={i} className="flex items-start gap-3 font-body text-sm text-ink/70">
                  <span className="mt-1 w-4 h-px bg-copper flex-shrink-0" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <Link to="/equipe" className="btn-primary bg-petrol hover:bg-petrol-deep text-sm">
                Conhecer a equipe completa
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
