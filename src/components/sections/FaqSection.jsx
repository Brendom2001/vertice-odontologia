import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { homeFaq } from '../../data/faq'

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-ink/10 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-body text-base font-medium text-ink group-hover:text-petrol transition-colors duration-200 pr-4">
          {item.q}
        </span>
        <span
          className={`flex-shrink-0 w-5 h-5 border border-ink/30 flex items-center justify-center text-ink/50 group-hover:border-copper group-hover:text-copper transition-all duration-300 mt-0.5 ${
            isOpen ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p className="font-body text-sm text-ink/65 leading-relaxed pb-5">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FaqSection({ items = homeFaq, title = 'Dúvidas frequentes' }) {
  const [open, setOpen] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      className="section-ivory-alt py-20 md:py-28"
      aria-label="Perguntas frequentes"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-ink text-balance leading-tight">
              {title}
            </h2>
          </div>
          <div ref={ref} className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              {items.map((item, i) => (
                <FaqItem
                  key={i}
                  item={item}
                  isOpen={open === i}
                  onToggle={() => setOpen(open === i ? null : i)}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
