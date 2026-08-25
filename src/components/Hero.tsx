import { useState, useEffect } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const WORDS = ['student.', 'chapter.', 'subject.', 'concept.']

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
}

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length)
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      data-section="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 text-center sm:px-6 lg:px-8"
    >
      {/* ── Warm radial background gradients matching reference ── */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background: [
            'radial-gradient(ellipse 75% 60% at 15% 25%, rgba(193,125,44,0.12) 0%, transparent 65%)',
            'radial-gradient(ellipse 65% 55% at 85% 15%, rgba(242,220,180,0.25) 0%, transparent 60%)',
            'radial-gradient(ellipse 55% 50% at 50% 80%, rgba(193,125,44,0.07) 0%, transparent 65%)',
          ].join(', '),
        }}
      />

      {/* Subtle noise overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025] mix-blend-multiply"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* ── Hero content shifted slightly above center ── */}
      <motion.div
        className="mx-auto flex w-full max-w-6xl flex-col items-center pt-10 sm:pt-14 pb-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main heading — Extra large scale */}
        <motion.h1
          id="hero-title"
          variants={itemVariants}
          className="w-full font-bold tracking-[-0.045em] text-[var(--sn-ink-pure)] text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[7.8rem] leading-[0.98]"
        >
          {/* Line 1: Every + animated word with seamless baseline alignment */}
          <div className="flex flex-wrap items-baseline justify-center gap-x-[0.2em]">
            <span>Every</span>
            <span className="relative inline-block text-[var(--sn-primary)] text-left min-w-[3.6ch]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={WORDS[wordIndex]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          {/* Line 2: One study space. */}
          <div className="mt-1 block font-bold text-[#B8B2A8]">
            One study space.
          </div>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 sm:mt-7 max-w-xl text-center text-sm sm:text-base md:text-[1.05rem] leading-[1.65] text-[var(--sn-fg-body)]"
        >
          Books, notes, questions, and classes stay in one quiet place.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="mt-7 sm:mt-8 flex flex-col items-center gap-4"
        >
          {/* Primary CTA */}
          <a
            href="/auth/signup"
            className="group relative inline-flex min-h-[48px] sm:min-h-[52px] items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[var(--sn-primary)] px-8 text-sm sm:text-base font-bold tracking-[-0.01em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sn-primary)] transition-[transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[var(--sn-primary-hover)] active:scale-[0.98]"
            style={{
              boxShadow: '0 1px 0 rgba(255,255,255,0.2) inset, 0 4px 20px rgba(193,125,44,0.32)',
            }}
          >
            <span className="relative">Get started</span>
            <ArrowRight
              size={16}
              className="relative transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          {/* Secondary CTA with underline indicator */}
          <div className="flex flex-col items-center gap-1 mt-1">
            <a
              href="#inside-studynode"
              className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-[var(--sn-fg-muted)] transition-colors duration-150 hover:text-[var(--sn-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sn-primary)]"
            >
              See it in action
            </a>
            <div className="h-[1.5px] w-12 bg-[#D8D0C4]" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
