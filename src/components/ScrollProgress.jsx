import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 28, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[100]"
      aria-hidden="true"
      role="progressbar"
    >
      <div className="h-full w-full bg-gradient-to-r from-petrol via-copper to-copper-light" />
    </motion.div>
  )
}
