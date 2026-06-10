import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import PageHero from '../components/PageHero'
import FaqSection from '../components/sections/FaqSection'
import { contactFaq } from '../data/faq'
import { treatments } from '../data/treatments'

function FormField({ label, id, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-body text-xs text-ink/60 tracking-wide">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="font-body text-xs text-red-500"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const fieldClass = `
  w-full bg-ivory-alt border border-ivory-alt font-body text-sm text-ink px-4 py-3
  focus:outline-none focus:border-copper focus:bg-ivory transition-all duration-200
  placeholder:text-ink/30
`

export default function Contato() {
  const [fields, setFields] = useState({
    nome: '', telefone: '', email: '', tratamento: '', mensagem: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!fields.nome.trim()) e.nome = 'Nome é obrigatório'
    if (!fields.telefone.trim()) e.telefone = 'Telefone é obrigatório'
    if (!fields.email.trim() || !/\S+@\S+\.\S+/.test(fields.email)) e.email = 'E-mail inválido'
    if (!fields.mensagem.trim()) e.mensagem = 'Mensagem é obrigatória'
    return e
  }

  const handleSubmit = () => {
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setStatus('sending')
    setTimeout(() => setStatus('success'), 1400)
  }

  const formRef = useRef(null)
  const formInView = useInView(formRef, { once: true, amount: 0.2 })
  const infoRef = useRef(null)
  const infoInView = useInView(infoRef, { once: true, amount: 0.2 })

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Fale com a Vértice"
        title="Pronto para dar o primeiro passo?"
        subtitle="Agende sua Avaliação Digital Completa. Nossa equipe responde em até 4 horas em dias úteis."
        breadcrumb={[{ label: 'Contato' }]}
      />

      <section
        className="section-ivory py-16 md:py-24"
        aria-label="Formulário e informações de contato"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-3">
              <motion.div
                ref={formRef}
                initial={{ opacity: 0, y: 24 }}
                animate={formInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              >
                <h2 className="font-display text-2xl font-medium text-ink mb-8">
                  Envie uma mensagem
                </h2>

                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                      className="bg-ivory-alt p-10 text-center border border-copper/20"
                    >
                      <div className="w-12 h-12 bg-copper/10 flex items-center justify-center mx-auto mb-4">
                        <span className="text-copper text-xl" aria-hidden="true">✓</span>
                      </div>
                      <h3 className="font-display text-xl font-medium text-ink mb-2">
                        Mensagem recebida
                      </h3>
                      <p className="font-body text-sm text-ink/65">
                        Nossa equipe entrará em contato em até 4 horas em dias úteis.
                        Obrigado, {fields.nome.split(' ')[0]}.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div key="form" className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <FormField label="Nome completo *" id="nome" error={errors.nome}>
                          <input
                            id="nome"
                            type="text"
                            value={fields.nome}
                            onChange={set('nome')}
                            placeholder="Seu nome"
                            className={fieldClass}
                            autoComplete="name"
                          />
                        </FormField>
                        <FormField label="Telefone / WhatsApp *" id="telefone" error={errors.telefone}>
                          <input
                            id="telefone"
                            type="tel"
                            value={fields.telefone}
                            onChange={set('telefone')}
                            placeholder="(11) 99999-0000"
                            className={fieldClass}
                            autoComplete="tel"
                          />
                        </FormField>
                      </div>
                      <FormField label="E-mail *" id="email" error={errors.email}>
                        <input
                          id="email"
                          type="email"
                          value={fields.email}
                          onChange={set('email')}
                          placeholder="seu@email.com"
                          className={fieldClass}
                          autoComplete="email"
                        />
                      </FormField>
                      <FormField label="Tratamento de interesse" id="tratamento" error={errors.tratamento}>
                        <select
                          id="tratamento"
                          value={fields.tratamento}
                          onChange={set('tratamento')}
                          className={`${fieldClass} cursor-pointer`}
                        >
                          <option value="">Selecione um tratamento (opcional)</option>
                          {treatments.map((t) => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                          ))}
                          <option value="outros">Outros / Ainda não sei</option>
                        </select>
                      </FormField>
                      <FormField label="Mensagem *" id="mensagem" error={errors.mensagem}>
                        <textarea
                          id="mensagem"
                          value={fields.mensagem}
                          onChange={set('mensagem')}
                          placeholder="Conte brevemente o que você procura..."
                          rows={4}
                          className={`${fieldClass} resize-none`}
                        />
                      </FormField>
                      <button
                        onClick={handleSubmit}
                        disabled={status === 'sending'}
                        className="btn-primary bg-petrol hover:bg-petrol-deep text-sm w-full md:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {status === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <motion.div
                ref={infoRef}
                initial={{ opacity: 0, y: 24 }}
                animate={infoInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
                className="space-y-8"
              >
                {/* Map */}
                <div className="aspect-[4/3] bg-ivory-alt overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1!2d-46.6626!3d-23.5665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c7f35d4af1%3A0x7d5a5bef7d6a4d25!2sAlameda%20Casa%20Branca%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1699900000000!5m2!1spt-BR!2sbr"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização da Vértice Odontologia — Jardins, São Paulo"
                    className="w-full h-full grayscale opacity-80"
                  />
                </div>

                <address className="not-italic space-y-4">
                  <div>
                    <p className="eyebrow mb-2 text-copper/70">Endereço</p>
                    <p className="font-body text-sm text-ink/70 leading-relaxed">
                      Alameda Casa Branca, 1200, conj. 82<br />
                      Jardins — São Paulo, SP 01408-001
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow mb-2 text-copper/70">Telefone & WhatsApp</p>
                    <a href="tel:+551130458900" className="font-body text-sm text-ink/70 hover:text-copper transition-colors block">
                      (11) 3045-8900
                    </a>
                    <a
                      href="https://wa.me/5511930458900"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-copper hover:text-copper-light transition-colors block mt-1"
                    >
                      WhatsApp →
                    </a>
                  </div>
                  <div>
                    <p className="eyebrow mb-2 text-copper/70">Horários</p>
                    <dl className="space-y-1">
                      <div className="flex justify-between font-body text-sm">
                        <dt className="text-ink/60">Segunda a Sexta</dt>
                        <dd className="text-ink/80">08h–19h</dd>
                      </div>
                      <div className="flex justify-between font-body text-sm">
                        <dt className="text-ink/60">Sábado</dt>
                        <dd className="text-ink/80">08h–14h</dd>
                      </div>
                    </dl>
                  </div>
                </address>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={contactFaq} title="Antes de agendar" />
    </main>
  )
}
