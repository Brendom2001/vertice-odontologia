import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import PageHero from '../components/PageHero'
import CtaFinal from '../components/sections/CtaFinal'
import { SignatureLineScroll } from '../components/SignatureLine'

const timeline = [
  { year: '2009', title: 'Fundação', desc: 'Helena Vasconcellos abre a Vértice com dois consultórios e um princípio: nenhum tratamento começa sem planejamento digital. Na época, scanner intraoral ainda era raridade no Brasil.' },
  { year: '2013', title: 'Expansão para reabilitação', desc: 'Chegada do protocolo de implantes guiados. A clínica passa a atender casos de reabilitação oral complexa que outras clínicas não se sentiam preparadas para realizar.' },
  { year: '2016', title: 'DSD e estética digital', desc: 'Integração do Design do Sorriso Digital ao protocolo padrão. Pela primeira vez, todos os pacientes de estética aprovam o resultado visualmente antes da execução.' },
  { year: '2019', title: 'Invisalign Diamond Provider', desc: 'Com a entrada de Dr. Rafael Monteiro, a Vértice atinge o status Diamond Provider Invisalign — concedido a menos de 1% das clínicas no Brasil por volume e resultados.' },
  { year: '2022', title: 'Estrutura atual', desc: 'Reforma completa do espaço. Quatro consultórios integrados, sala de planejamento digital e protocolo de atendimento revisado para uma experiência sem espera e sem surpresas.' },
]

const technologies = [
  {
    icon: '◎',
    name: 'Scanner Intraoral iTero Element 5D',
    desc: 'Escaneamento sem moldeira em menos de 4 minutos. Detecção de lesões interproximais por fluorescência. Base para todo o planejamento digital.',
  },
  {
    icon: '◉',
    name: 'Tomografia Cone Beam 3D',
    desc: 'Imagem volumétrica de alta resolução com baixa dose de radiação. Essencial para planejamento de implantes e avaliação periodontal profunda.',
  },
  {
    icon: '◈',
    name: 'Fluxo CAD/CAM',
    desc: 'Design e fresagem de coroas e restaurações em cerâmica. Peças definitivas produzidas com precisão de 10 micrometros, em sessão única quando indicado.',
  },
  {
    icon: '◇',
    name: 'Design do Sorriso Digital (DSD)',
    desc: 'Simulação fotorrealista do resultado estético sobre a face real do paciente. Aprovação antes de qualquer preparo dental. Elimina surpresas.',
  },
]

const values = [
  { title: 'Planejamento antes de execução', desc: 'Nenhum procedimento irreversível é realizado sem diagnóstico digital completo e aprovação prévia do paciente.' },
  { title: 'Materiais de evidência', desc: 'Usamos apenas materiais com histórico clínico documentado — implantes Straumann e Nobel, cerâmicas Ivoclar, alinhadores Invisalign.' },
  { title: 'Tempo respeitado', desc: 'Consultas com horário honrado, sem encaixe. Você não espera por outro paciente — e o tratamento não se prolonga além do necessário.' },
  { title: 'Transparência total', desc: 'Plano de tratamento com todos os valores, etapas e prazos por escrito. Sem surpresas no meio do tratamento.' },
]

function TimelineItem({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      className={`flex gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-start`}
    >
      <div className={`flex-1 pb-10 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
        <span className="eyebrow text-copper/70 mb-2 block">{item.year}</span>
        <h3 className="font-display text-xl font-medium text-ink mb-2">{item.title}</h3>
        <p className="font-body text-sm text-ink/65 leading-relaxed">{item.desc}</p>
      </div>
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-3 h-3 rounded-full bg-copper" />
        {index < timeline.length - 1 && (
          <motion.div
            className="w-px bg-copper/30 flex-1 mt-1"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ transformOrigin: 'top', minHeight: '60px' }}
          />
        )}
      </div>
      <div className="flex-1" />
    </motion.div>
  )
}

export default function Clinica() {
  const spaceRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: spaceRef, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const valuesRef = useRef(null)
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.1 })

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Nossa história"
        title="Uma clínica construída em torno da precisão diagnóstica"
        subtitle="Desde 2009 nos Jardins, com um protocolo que não abre mão de planejamento digital antes de qualquer execução."
        breadcrumb={[{ label: 'A Clínica' }]}
      />

      {/* Timeline */}
      <section
        className="section-ivory py-16 md:py-24 overflow-x-hidden"
        aria-label="História da clínica"
      >
        <div className="max-w-[800px] mx-auto px-6 md:px-12">
          <p className="eyebrow mb-4">Linha do tempo</p>
          <h2 className="font-display text-3xl font-medium text-ink mb-14 text-balance">
            Quinze anos de escolhas deliberadas
          </h2>
          <div>
            {timeline.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Space tour */}
      <section
        ref={spaceRef}
        className="section-ivory-alt py-16 md:py-20 overflow-hidden"
        aria-label="Nosso espaço"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="eyebrow mb-4">O espaço</p>
          <h2 className="font-display text-3xl font-medium text-ink mb-10 text-balance max-w-lg">
            Projetado para que você se sinta em outro lugar
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80', alt: 'Recepção da clínica', className: 'col-span-2 row-span-2' },
              { src: 'https://images.unsplash.com/photo-1609840112990-a58db3213f8b?w=600&q=80', alt: 'Consultório de atendimento' },
              { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80', alt: 'Sala de planejamento digital' },
              { src: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&q=80', alt: 'Área de esterilização' },
              { src: 'https://images.unsplash.com/photo-1588776814546-1ffedbbe94b4?w=600&q=80', alt: 'Scanner intraoral' },
            ].map((img, i) => (
              <motion.div
                key={i}
                className={`overflow-hidden bg-ivory ${img.className || ''}`}
                style={i === 0 ? { y: y1 } : undefined}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover aspect-square hover:scale-[1.04] transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section
        className="section-ivory py-16 md:py-24"
        aria-label="Tecnologias da clínica"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="eyebrow mb-4">Infraestrutura</p>
          <h2 className="font-display text-3xl font-medium text-ink mb-12 text-balance max-w-xl">
            Tecnologia que transforma diagnóstico em previsibilidade
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {technologies.map((tech, i) => {
              const ref = useRef(null)
              const inView = useInView(ref, { once: true, amount: 0.3 })
              return (
                <motion.div
                  key={i}
                  ref={ref}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.1 + i * 0.08 }}
                  className="flex gap-5 p-7 bg-ivory-alt"
                >
                  <span className="text-copper text-2xl flex-shrink-0 opacity-70" aria-hidden="true">{tech.icon}</span>
                  <div>
                    <h3 className="font-body text-base font-medium text-ink mb-2">{tech.name}</h3>
                    <p className="font-body text-sm text-ink/65 leading-relaxed">{tech.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="section-petrol py-16 md:py-24"
        aria-label="Valores da clínica"
      >
        <div ref={valuesRef} className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p className="eyebrow mb-4 text-copper">Nossos valores</p>
          <h2 className="font-display text-3xl font-medium text-ivory mb-12 text-balance max-w-xl">
            O que não abre negociação
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
                className="border-t border-ivory/20 pt-6"
              >
                <h3 className="font-display text-lg font-medium text-ivory mb-3">{v.title}</h3>
                <p className="font-body text-sm text-ivory/60 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaFinal />
    </main>
  )
}
