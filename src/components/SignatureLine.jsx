import { motion } from 'framer-motion'

export default function SignatureLine({ className = '', delay = 0, duration = 1.8, variant = 'hero' }) {
  const variants = {
    hero: {
      d: 'M 0 80 Q 200 20 400 60 Q 600 100 800 40 Q 900 20 1000 50',
      width: 1000,
      height: 120,
      strokeWidth: 1.5,
    },
    divider: {
      d: 'M 0 20 Q 60 8 120 16 Q 180 24 240 12',
      width: 240,
      height: 40,
      strokeWidth: 1,
    },
    footer: {
      d: 'M 0 30 Q 80 10 160 25 Q 240 40 320 20 Q 400 5 480 28',
      width: 480,
      height: 60,
      strokeWidth: 1,
    },
  }

  const cfg = variants[variant] || variants.hero

  return (
    <motion.svg
      width={cfg.width}
      height={cfg.height}
      viewBox={`0 0 ${cfg.width} ${cfg.height}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d={cfg.d}
        stroke="#B5764A"
        strokeWidth={cfg.strokeWidth}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { duration, delay, ease: [0.76, 0, 0.24, 1] },
          opacity: { duration: 0.3, delay },
        }}
      />
    </motion.svg>
  )
}

export function SignatureLineScroll({ className = '', variant = 'divider', inView = false }) {
  const cfg = {
    hero: { d: 'M 0 80 Q 200 20 400 60 Q 600 100 800 40 Q 900 20 1000 50', width: 1000, height: 120, sw: 1.5 },
    divider: { d: 'M 0 20 Q 60 8 120 16 Q 180 24 240 12', width: 240, height: 40, sw: 1 },
    footer: { d: 'M 0 30 Q 80 10 160 25 Q 240 40 320 20 Q 400 5 480 28', width: 480, height: 60, sw: 1 },
  }[variant] || { d: 'M 0 20 Q 60 8 120 16 Q 180 24 240 12', width: 240, height: 40, sw: 1 }

  return (
    <svg
      width={cfg.width}
      height={cfg.height}
      viewBox={`0 0 ${cfg.width} ${cfg.height}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d={cfg.d}
        stroke="#B5764A"
        strokeWidth={cfg.sw}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{ pathLength: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }, opacity: { duration: 0.3 } }}
      />
    </svg>
  )
}
