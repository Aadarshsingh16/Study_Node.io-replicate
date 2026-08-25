import { BrainCircuit, Library, BookOpenCheck, ClipboardCheck } from 'lucide-react'

const features = [
  {
    category: 'AI STUDY',
    title: 'AI that teaches from the page.',
    desc: 'Choose Explain, Guide Me, or Step by Step without leaving the reader.',
    tag: 'INLINE RESPONSE STYLE PICKER',
    icon: BrainCircuit,
  },
  {
    category: 'STUDY SPACES',
    title: 'Personal study and class materials stay distinct.',
    desc: 'Learners write in personal spaces. School classes stay managed and protected.',
    tag: 'WRITABLE PERSONAL, LOCKED CLASS',
    icon: Library,
  },
  {
    category: 'QUIZZES',
    title: 'Practice stays tied to the book.',
    desc: 'Practice questions stay tuned to the material learners are reading.',
    tag: 'SELF-PRACTICE, NOT FORMAL ASSIGNMENT',
    icon: BookOpenCheck,
  },
  {
    category: 'ASSESSMENTS',
    title: 'Assessments are formal by design.',
    desc: 'Teachers assign quizzes and homework with class rosters and scoring.',
    tag: 'ASSIGNABLE, GRADABLE, TEACHER-OWNED',
    icon: ClipboardCheck,
  },
]

export function FeaturePillars() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--sn-bg)] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      id="features"
      aria-labelledby="features-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14 xl:gap-16 items-start">
          {/* Left: sticky heading (Smaller, strictly 3 lines) */}
          <div className="lg:sticky lg:top-32 lg:h-fit pt-2">
            <div className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[var(--sn-primary)] mb-5">
              <span>03 — FEATURE PILLARS</span>
              <span className="inline-block w-6 h-[1.5px] bg-[var(--sn-primary)] opacity-60" />
            </div>
            <h2
              id="features-title"
              className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.035em] text-[var(--sn-ink-pure)] leading-[1.08]"
            >
              <span className="block whitespace-nowrap">Serious tools,</span>
              <span className="block whitespace-nowrap text-[#A8A29A] font-normal">kept close</span>
              <span className="block whitespace-nowrap text-[#A8A29A] font-normal">
                to the <span className="text-[var(--sn-primary)] font-bold">page.</span>
              </span>
            </h2>
          </div>

          {/* Right: Pure white cards with outline only */}
          <div className="space-y-4 sm:space-y-5">
            {features.map((feat) => {
              const Icon = feat.icon
              return (
                <article
                  key={feat.category}
                  className="rounded-[24px] border border-[#E2DAD0] bg-white p-5 sm:p-7 shadow-[0_2px_12px_rgba(28,26,23,0.02)] hover:border-[#D5CCC0] transition-all duration-200"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                      {/* Left icon badge */}
                      <div className="flex size-14 sm:size-16 shrink-0 items-center justify-center rounded-[18px] bg-[#F5EFE6]">
                        <Icon size={24} className="text-[#C17D2C]" aria-hidden="true" />
                      </div>

                      {/* Middle content */}
                      <div>
                        <p className="font-mono text-[0.65rem] sm:text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#9E9890]">
                          {feat.category}
                        </p>
                        <h3 className="mt-1 text-base sm:text-lg font-bold text-[#1C1A17]">
                          {feat.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[0.84rem] leading-relaxed text-[#6B6560] max-w-xl font-normal">
                          {feat.desc}
                        </p>
                      </div>
                    </div>

                    {/* Right pill tag */}
                    <div className="self-start sm:self-center shrink-0">
                      <span className="inline-block rounded-full border border-[#E2DAD0] bg-white px-3.5 py-1.5 font-mono text-[0.62rem] sm:text-[0.66rem] font-medium uppercase tracking-[0.15em] text-[#C17D2C] whitespace-nowrap">
                        {feat.tag}
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
