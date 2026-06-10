import { Link } from 'react-router-dom'
import { SignatureLineScroll } from './SignatureLine'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const navLinks = [
  { to: '/', label: 'Início' },
  { to: '/clinica', label: 'A Clínica' },
  { to: '/tratamentos', label: 'Tratamentos' },
  { to: '/equipe', label: 'Equipe' },
  { to: '/resultados', label: 'Resultados' },
  { to: '/contato', label: 'Contato' },
]

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <footer className="bg-petrol-deep text-ivory/70" role="contentinfo">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-16 pb-8">
        {/* Signature line */}
        <div ref={ref} className="mb-12 opacity-20">
          <SignatureLineScroll variant="footer" inView={inView} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-display text-2xl font-medium text-ivory block mb-4">
              Vértice<span className="text-copper">.</span>
            </Link>
            <p className="font-body text-sm leading-relaxed text-ivory/60 max-w-[220px]">
              Odontologia de precisão para sorrisos que falam por você.
            </p>
            <div className="mt-6 flex gap-4">
              {['Instagram', 'Facebook', 'LinkedIn'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-8 h-8 flex items-center justify-center border border-ivory/20 hover:border-copper hover:text-copper transition-all duration-200 text-xs font-body"
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="eyebrow mb-5 text-copper/70">Navegação</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-body text-sm text-ivory/60 hover:text-ivory transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-5 text-copper/70">Contato</p>
            <address className="not-italic space-y-2.5">
              <p className="font-body text-sm text-ivory/60">
                Al. Casa Branca, 1200, conj. 82<br />
                Jardins — São Paulo, SP<br />
                CEP 01408-001
              </p>
              <a
                href="tel:+551130458900"
                className="block font-body text-sm text-ivory/60 hover:text-ivory transition-colors"
              >
                (11) 3045-8900
              </a>
              <a
                href="mailto:contato@verticeodontologia.com.br"
                className="block font-body text-sm text-ivory/60 hover:text-ivory transition-colors break-all"
              >
                contato@verticeodontologia.com.br
              </a>
            </address>
          </div>

          {/* Hours */}
          <div>
            <p className="eyebrow mb-5 text-copper/70">Horários</p>
            <dl className="space-y-2">
              <div className="flex justify-between font-body text-sm">
                <dt className="text-ivory/60">Segunda a Sexta</dt>
                <dd className="text-ivory/80">08h–19h</dd>
              </div>
              <div className="flex justify-between font-body text-sm">
                <dt className="text-ivory/60">Sábado</dt>
                <dd className="text-ivory/80">08h–14h</dd>
              </div>
              <div className="flex justify-between font-body text-sm">
                <dt className="text-ivory/60">Domingo</dt>
                <dd className="text-ivory/50">Fechado</dd>
              </div>
            </dl>
            <p className="mt-5 font-body text-xs text-ivory/40">
              CRO-SP 78.432 — Dra. Helena Vasconcellos<br />
              CNPJ 38.421.900/0001-72
            </p>
          </div>
        </div>

        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="font-body text-xs text-ivory/40">
            © 2024 Vértice Odontologia. Todos os direitos reservados.
          </p>
          <p className="font-body text-xs text-ivory/40">
            Site por{' '}
            <a href="#" className="hover:text-copper transition-colors">Seixas Agency</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
