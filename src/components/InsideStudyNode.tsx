import { motion, type Variants } from 'framer-motion'
import { StudyNodePreview } from './StudyNodePreview'

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
}

export function InsideStudyNode() {
  return (
    <section
      id="product"
      data-section="inside-studynode"
      aria-labelledby="inside-studynode-title"
      className="relative isolate overflow-hidden pt-20 pb-28 sm:pt-28 sm:pb-36"
    >
      {/* Warm ambient background lighting */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background: [
            'radial-gradient(ellipse 60% 45% at 50% 20%, rgba(193,125,44,0.08) 0%, transparent 60%)',
            'radial-gradient(ellipse 70% 50% at 85% 60%, rgba(242,220,180,0.15) 0%, transparent 55%)',
          ].join(', '),
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header with Upper and Lower Horizontal Lines */}
        <div className="border-y border-[#E6DFD4] py-12 sm:py-16 mb-12 sm:mb-16">
          <motion.div
            className="mx-auto flex max-w-4xl flex-col items-center text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {/* Eyebrow badge with trailing dash */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 font-mono text-[0.68rem] sm:text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--sn-primary)]"
            >
              <span>INSIDE STUDYNODE</span>
              <span className="inline-block w-5 h-[1.5px] bg-[var(--sn-primary)] opacity-70" />
            </motion.div>

            {/* Heading */}
            <motion.h2
              id="inside-studynode-title"
              variants={itemVariants}
              className="mt-4 font-bold tracking-[-0.04em] text-[var(--sn-ink-pure)] text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.06]"
            >
              <div>
                The <span className="text-[var(--sn-primary)]">study space</span>
              </div>
              <div className="mt-1 font-bold text-[#B8B2A8]">
                after the book opens.
              </div>
            </motion.h2>
          </motion.div>
        </div>

        {/* 3-Column Interactive Reader Preview */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <StudyNodePreview />
        </motion.div>
      </div>
    </section>
  )
}
