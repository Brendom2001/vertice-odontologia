import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SignatureLineScroll } from './SignatureLine'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export default function PageHero({ eyebrow, title, subtitle, breadcrumb = [] }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section
      className="bg-petrol pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden"
      aria-label={`Hero — ${title}`}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #F7F4EE 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative">
        {/* Breadcrumb */}
        {breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-body text-xs text-ivory/40">
              <li>
                <Link to="/" className="hover:text-copper transition-colors">Início</Link>
              </li>
              {breadcrumb.map((crumb, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span aria-hidden="true">—</span>
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-copper transition-colors">{crumb.label}</Link>
                  ) : (
                    <span className="text-ivory/70">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="eyebrow mb-4"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
          className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-ivory leading-tight max-w-2xl text-balance"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
            className="font-body text-base md:text-lg text-ivory/60 mt-4 max-w-xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        <div ref={ref} className="mt-8 -ml-2">
          <SignatureLineScroll variant="divider" inView={inView} />
        </div>
      </div>
    </section>
  )
}
