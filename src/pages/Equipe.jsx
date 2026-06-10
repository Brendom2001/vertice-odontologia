import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import PageHero from '../components/PageHero'
import { team } from '../data/team'
import CtaFinal from '../components/sections/CtaFinal'

function TeamCard({ member, index }) {
  const [expanded, setExpanded] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: [0.76, 0, 0.24, 1] }}
      className="group bg-ivory"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          width={400}
          height={533}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-petrol/70 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="eyebrow mb-1 text-copper/80">{member.role}</p>
          <h3 className="font-display text-xl font-medium text-ivory">{member.name}</h3>
          <p className="font-body text-xs text-ivory/50 mt-1">{member.cro}</p>
        </div>
      </div>

      <div className="p-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 font-body text-xs text-copper tracking-wide hover:gap-3 transition-all duration-200"
          aria-expanded={expanded}
        >
          {expanded ? 'Fechar' : 'Ver perfil completo'}
          <span aria-hidden="true">{expanded ? '↑' : '↓'}</span>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="pt-5 border-t border-ivory-alt mt-5">
                <p className="font-body text-sm text-ink/70 leading-relaxed mb-5">{member.bio}</p>
                <div className="mb-4">
                  <p className="eyebrow mb-2 text-copper/70">Formação</p>
                  <ul className="space-y-1.5">
                    {member.credentials.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 font-body text-xs text-ink/60">
                        <span className="mt-1.5 w-3 h-px bg-copper/40 flex-shrink-0" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-2 text-copper/70">Foco clínico</p>
                  <p className="font-body text-xs text-ink/60 leading-relaxed">{member.focus}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Equipe() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="As pessoas por trás dos resultados"
        title="Uma equipe formada por especialistas de referência"
        subtitle="Cada profissional foi escolhido não só pela competência técnica, mas pelo compromisso com o atendimento que o paciente merece."
        breadcrumb={[{ label: 'Equipe' }]}
      />

      <section
        className="section-ivory py-16 md:py-24"
        aria-label="Equipe de profissionais"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy section */}
      <section
        className="section-ivory-alt py-16 md:py-24"
        aria-label="Filosofia de atendimento"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow mb-4">Nossa filosofia</p>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-ink text-balance leading-tight mb-6">
              Tecnologia para pensar. Precisão para executar. Humanidade para acompanhar.
            </h2>
            <p className="font-body text-base text-ink/65 leading-relaxed mb-4">
              Cada paciente tem um histórico, uma expectativa e um ritmo. O papel da nossa equipe
              é entender isso antes de qualquer procedimento — e garantir que o plano seja tão
              personalizado quanto o sorriso que estamos construindo.
            </p>
            <p className="font-body text-base text-ink/65 leading-relaxed">
              Reunião de equipe semanal, atualização científica constante, e uma cultura onde dizer
              "não sei, vou pesquisar" é mais respeitado do que uma resposta improvisada.
              Esse é o padrão que mantemos entre nós — e que se reflete no resultado que entregamos.
            </p>
          </div>
        </div>
      </section>

      <CtaFinal />
    </main>
  )
}
