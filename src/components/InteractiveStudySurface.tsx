import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, FileEdit, ArrowLeft, ArrowRight, PenLine } from 'lucide-react'

type AIMode = 'Explain' | 'Guide Me' | 'Step by Step'

interface TurnData {
  turnNumber: number
  excerptHighlight: string
  excerptRest: string
  noteText: string
  aiTitle: Record<AIMode, string>
  aiBullets: Record<AIMode, string[]>
  aiParagraph?: Record<AIMode, string>
}

const TURNS: TurnData[] = [
  {
    turnNumber: 1,
    excerptHighlight: 'Constructive',
    excerptRest: 'interference\nappears when the\npath difference is\nan integral multiple\nof the wavelength.',
    noteText: 'Bright fringe: crests arrive together.',
    aiTitle: {
      Explain: 'Why does path difference decide bright fringes?',
      'Guide Me': 'Why does path difference decide bright fringes?',
      'Step by Step': 'Why does path difference decide bright fringes?',
    },
    aiBullets: {
      Explain: [
        'Path difference tells you whether two waves arrive in step.',
        'If the extra distance is a whole wavelength, crest meets crest and the brightness increases.',
      ],
      'Guide Me': [
        'What does one full wavelength mean for the phase of a wave?',
        'If a crest travels one extra wavelength, does it arrive as a crest or a trough?',
        'So what should happen to intensity when both waves arrive as crests?',
      ],
      'Step by Step': [
        '1. Two coherent sources emit in phase.',
        '2. Wave from source 2 travels extra distance Δx = nλ.',
        '3. Peak meets peak, doubling amplitude and quadrupling intensity.',
      ],
    },
  },
  {
    turnNumber: 2,
    excerptHighlight: 'Destructive',
    excerptRest: 'interference\noccurs when the\npath difference is\nan odd half\nwavelength difference.',
    noteText: 'Dark fringe: crest meets trough.',
    aiTitle: {
      Explain: 'Why does destructive interference create dark bands?',
      'Guide Me': 'Why does destructive interference create dark bands?',
      'Step by Step': 'Why does destructive interference create dark bands?',
    },
    aiBullets: {
      Explain: [
        'When the crest of one wave coincides with the trough of another, displacements cancel.',
        'Total resultant intensity reaches minimum or zero.',
      ],
      'Guide Me': [
        'What happens when positive and negative wave displacements add?',
        'If path difference is half a wavelength, what is the phase shift?',
        'Does energy disappear or redistribute to bright fringes?',
      ],
      'Step by Step': [
        '1. Path difference Δx = (2n + 1)λ/2.',
        '2. Phase difference Δφ = π radians (180°).',
        '3. Resultant amplitude A = A₁ - A₂ = 0.',
      ],
    },
  },
  {
    turnNumber: 3,
    excerptHighlight: 'Coherence',
    excerptRest: 'requires constant\nphase difference\nover time for sustained\nobservable patterns.',
    noteText: 'Stable pattern: constant phase lock.',
    aiTitle: {
      Explain: 'Why is coherence essential for fringe visibility?',
      'Guide Me': 'Why is coherence essential for fringe visibility?',
      'Step by Step': 'Why is coherence essential for fringe visibility?',
    },
    aiBullets: {
      Explain: [
        'Independent light sources fluctuate phase millions of times per second.',
        'Without phase lock, the pattern washes out faster than observation allows.',
      ],
      'Guide Me': [
        'How fast do random atomic light emissions change phase?',
        'Can independent sources maintain identical frequencies?',
        'Why does division of wavefront solve this challenge?',
      ],
      'Step by Step': [
        '1. Single wave divided into two paths.',
        '2. Phase jumps happen simultaneously in both paths.',
        '3. Relative phase difference remains strictly constant.',
      ],
    },
  },
]

const MODES: AIMode[] = ['Explain', 'Guide Me', 'Step by Step']

export function InteractiveStudySurface() {
  const [activeMode, setActiveMode] = useState<AIMode>('Guide Me')
  const [currentTurn, setCurrentTurn] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const currentData = TURNS[currentTurn]

  const nextTurn = () => {
    setCurrentTurn((prev) => (prev + 1) % TURNS.length)
  }

  const prevTurn = () => {
    setCurrentTurn((prev) => (prev - 1 + TURNS.length) % TURNS.length)
  }

  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--sn-bg)] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      id="interactive-proof"
      aria-labelledby="interactive-proof-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(360px,1fr)_280px_320px] lg:gap-12 xl:gap-14 items-start">
          {/* Left Column: Heading and description (Top Left, 3 Lines) */}
          <div className="text-left pt-0">
            {/* Eyebrow badge */}
            <div className="flex items-center gap-2.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--sn-primary)] mb-5">
              <span>INTERACTIVE PROOF</span>
              <span className="inline-block w-5 h-[1.5px] bg-[var(--sn-primary)] opacity-70" />
            </div>

            {/* Title (Strictly 3 lines, Top-Left aligned, responsive) */}
            <h2
              id="interactive-proof-title"
              className="text-3xl sm:text-5xl lg:text-[3.6rem] xl:text-[3.8rem] font-bold tracking-[-0.035em] text-[var(--sn-ink-pure)] leading-[1.06]"
            >
              <span className="block sm:whitespace-nowrap">Three modes.</span>
              <span className="block sm:whitespace-nowrap">One anchored</span>
              <span className="block sm:whitespace-nowrap">study surface.</span>
            </h2>

            {/* Subtitle */}
            <p className="mt-6 text-[0.95rem] sm:text-base leading-[1.65] text-[var(--sn-fg-body)] max-w-sm">
              Toggle the teaching mode, step through study turns, and hover the
              excerpt to see a note attach to the book.
            </p>
          </div>

          {/* Middle Column: PDF Reader (Tall Portrait Card) */}
          <div className="flex flex-col justify-between w-full max-w-[280px] mx-auto">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3">
                <div>
                  <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--sn-fg-muted)]">
                    PDF READER
                  </p>
                  <h3 className="text-sm font-bold text-[var(--sn-fg-heading)]">
                    Active excerpt
                  </h3>
                </div>
                <span className="font-mono rounded-full border border-[#E2DAD0] bg-white px-2.5 py-0.5 text-[0.65rem] font-semibold text-[var(--sn-fg-muted)]">
                  {currentTurn + 1} / {TURNS.length}
                </span>
              </div>

              {/* Tall Document Card */}
              <div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative mt-1 flex flex-col justify-between rounded-[24px] bg-[#F5EFE6] border border-[rgba(226,218,208,0.7)] p-6 min-h-[440px] shadow-[0_4px_16px_rgba(28,26,23,0.02)] transition-all duration-200"
              >
                <div>
                  <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--sn-fg-muted)] mb-6">
                    PAGE NOTE
                  </p>

                  {/* Vertical wrapped text */}
                  <div className="text-[0.98rem] leading-[1.8] text-[var(--sn-fg-heading)] font-normal">
                    <p className="font-medium text-[var(--sn-ink-pure)]">
                      {currentData.excerptHighlight}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-[var(--sn-fg-heading)]">
                      {currentData.excerptRest}
                    </p>
                  </div>
                </div>

                {/* Attached Note Card at bottom inside document */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTurn}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0, scale: isHovered ? 1.02 : 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#E2DAD0] bg-white p-3.5 shadow-[0_4px_16px_rgba(28,26,23,0.05)]"
                  >
                    <FileEdit size={15} className="mt-0.5 shrink-0 text-[var(--sn-primary)]" />
                    <span className="text-[0.78rem] font-medium leading-snug text-[var(--sn-fg-heading)]">
                      {currentData.noteText}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Navigation Buttons below card */}
            <div className="mt-3.5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevTurn}
                className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E2DAD0] bg-[#F5EFE6] px-3 text-xs font-semibold text-[var(--sn-fg-heading)] hover:bg-[#EAE2D5] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--sn-primary)]"
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={nextTurn}
                className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1C1A17] px-3 text-xs font-semibold text-white hover:bg-black transition-colors focus-visible:outline-2 focus-visible:outline-[var(--sn-primary)] shadow-sm"
              >
                <span>Next turn</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: AI response style with subtle left border */}
          <div className="flex flex-col justify-between w-full max-w-[320px] mx-auto border-t border-[#E6DFD4] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              {/* Header */}
              <div className="flex items-center gap-2 pb-3">
                <MessageSquare size={16} className="text-[var(--sn-primary)]" />
                <h3 className="text-sm font-bold text-[var(--sn-fg-heading)]">
                  AI response style
                </h3>
              </div>

              {/* 3 Mode Pill Buttons */}
              <div className="mt-1 space-y-2">
                {MODES.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setActiveMode(mode)}
                    className={`flex min-h-[40px] w-full items-center rounded-full px-4 text-xs sm:text-[0.82rem] font-semibold transition-all duration-150 text-left focus-visible:outline-2 focus-visible:outline-[var(--sn-primary)] ${
                      activeMode === mode
                        ? 'border-2 border-[var(--sn-primary)] bg-white text-[var(--sn-fg-heading)] shadow-sm'
                        : 'border border-[#E2DAD0] bg-white text-[var(--sn-fg-body)] hover:border-[#C8C0B4]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {/* AI Response Box (White rounded card with bullets) */}
              <div className="mt-4 rounded-[20px] border border-[#E6DFD4] bg-white p-4 sm:p-5 shadow-[0_4px_16px_rgba(28,26,23,0.03)] min-h-[220px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode + '-' + currentTurn}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h4 className="text-[0.84rem] font-bold leading-snug text-[var(--sn-fg-heading)] mb-3">
                      {currentData.aiTitle[activeMode]}
                    </h4>

                    <div className="space-y-2.5 text-[0.78rem] leading-[1.65] text-[var(--sn-fg-body)]">
                      {currentData.aiBullets[activeMode].map((bullet, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          {activeMode === 'Guide Me' && (
                            <span className="text-[#C17D2C] font-bold text-sm leading-none mt-0.5">•</span>
                          )}
                          <span className="flex-1">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Hint / Tooltip Pill */}
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F5ECDC] px-3.5 py-2.5 text-[0.72rem] font-medium text-[var(--sn-fg-heading)] border border-[rgba(193,125,44,0.12)]">
              <PenLine size={13} className="shrink-0 text-[var(--sn-primary)]" />
              <span>Hover or focus the excerpt to see the annotation attach.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
