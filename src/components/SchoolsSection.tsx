import { Users, BrainCircuit, ClipboardCheck, BookOpen, ArrowRight } from 'lucide-react'

const schoolCards = [
  {
    icon: Users,
    title: "See every student's progress",
    desc: "Know which students are keeping up and who's falling behind — before exam day. Class-level and individual views in one place.",
  },
  {
    icon: BrainCircuit,
    title: 'AI builds the test from your material',
    desc: 'Upload a chapter, get a quiz. Teachers stop spending evenings writing MCQs — the AI drafts it, they approve it.',
  },
  {
    icon: ClipboardCheck,
    title: 'Assign to your whole class instantly',
    desc: 'One click pushes content, assessments, or reading material to every student in a class. No email chains, no shared drives.',
  },
  {
    icon: BookOpen,
    title: 'Students study what you assigned',
    desc: "Class materials are locked and curated by teachers. Students open the app and see exactly what's meant for them — nothing more.",
  },
]

export function SchoolsSection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#26201B] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 text-white"
      id="schools"
      aria-labelledby="schools-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_1.2fr] lg:gap-16 items-start">
          {/* Left Column: Heading, description, and CTA button */}
          <div className="pt-2">
            {/* Eyebrow badge */}
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#E09848] mb-6">
              <span>04 — FOR SCHOOLS</span>
              <span className="inline-block w-6 h-[1.5px] bg-[#E09848] opacity-70" />
            </div>

            {/* Headline */}
            <h2
              id="schools-title"
              className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.04em] leading-[1.06]"
            >
              <span className="block text-white">A calm</span>
              <span className="block text-[#E09848]">learner surface</span>
              <span className="block text-[#A8A096]">with school</span>
              <span className="block text-[#A8A096]">controls</span>
              <span className="block text-[#A8A096]">underneath.</span>
            </h2>

            {/* Description */}
            <p className="mt-8 text-base sm:text-[1.02rem] leading-[1.7] text-[#C2BAB0] max-w-md">
              Schools get their own space. Students open the app and see exactly
              what their class is studying. Teachers run assessments and track
              every student — without the tech overhead.
            </p>

            {/* Set up your school CTA button */}
            <div className="mt-9">
              <a
                href="#schools"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#C17D2C] hover:bg-[#B06F24] px-7 py-3 text-sm sm:text-base font-semibold text-white transition-colors duration-150 shadow-[0_4px_16px_rgba(193,125,44,0.25)] focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Set up your school</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: 2x2 Dark Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {schoolCards.map((card) => {
              const Icon = card.icon
              return (
                <article
                  key={card.title}
                  className="flex flex-col justify-start rounded-[24px] bg-[#312A23] border border-[rgba(255,255,255,0.07)] p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:border-[rgba(224,152,72,0.25)] transition-colors duration-200"
                >
                  {/* Icon */}
                  <div className="mb-5">
                    <Icon size={20} className="text-[#E09848]" aria-hidden="true" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-xs sm:text-[0.84rem] leading-[1.65] text-[#A8A096]">
                    {card.desc}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
