import { LockKeyhole, FileText, Check } from 'lucide-react'

const steps = [
  {
    num: '01',
    title: 'Open a study space.',
    desc: 'Personal study spaces stay writable. Class spaces carry school materials, assessments, and class context.',
    ui: (
      <div className="mt-6 space-y-2.5">
        <div className="flex min-h-10 items-center justify-between rounded-xl border border-[#E2DAD0] bg-white px-3.5 text-xs sm:text-[0.82rem] font-medium text-[var(--sn-fg-heading)] shadow-sm">
          <span>10-A Physics</span>
          <LockKeyhole size={13} className="text-[#C17D2C]" aria-hidden="true" />
        </div>
        <div className="flex min-h-10 items-center justify-between rounded-xl border border-[#E2DAD0] bg-white px-3.5 text-xs sm:text-[0.82rem] font-medium text-[var(--sn-fg-heading)] shadow-sm">
          <span>JEE Prep</span>
        </div>
        <div className="flex min-h-10 items-center justify-between rounded-xl border border-[#E2DAD0] bg-white px-3.5 text-xs sm:text-[0.82rem] font-medium text-[var(--sn-fg-heading)] shadow-sm">
          <span>Chemistry Lab</span>
        </div>
      </div>
    ),
  },
  {
    num: '02',
    title: 'Read the book.',
    desc: 'The PDF reader, notes, highlights, and continue-studying state all stay attached to the material.',
    ui: (
      <div className="mt-6">
        <div className="rounded-2xl border border-[#E2DAD0] bg-white p-4 shadow-sm min-h-[128px] flex flex-col justify-between">
          <FileText size={16} className="text-[#C17D2C]" aria-hidden="true" />
          <div className="mt-3 space-y-2">
            <div className="h-2 rounded-full bg-[#E8E1D5]" />
            <div className="h-2 w-5/6 rounded-full bg-[#E8E1D5]" />
            <div className="h-5 w-4/5 rounded-md bg-[#F4E3CB]" />
          </div>
        </div>
      </div>
    ),
  },
  {
    num: '03',
    title: 'Ask for the kind of help you need.',
    desc: 'Explain gives clarity. Guide Me asks back. Step by Step slows the reasoning down.',
    ui: (
      <div className="mt-6">
        <div className="rounded-2xl border border-[#E2DAD0] bg-white p-2.5 shadow-sm space-y-1">
          <div className="flex min-h-9 items-center justify-between rounded-xl bg-[#F5ECDC] px-3 text-xs font-semibold text-[var(--sn-fg-heading)]">
            <span>Explain</span>
            <Check size={14} className="text-[#C17D2C]" aria-hidden="true" />
          </div>
          <div className="flex min-h-9 items-center px-3 text-xs font-medium text-[var(--sn-fg-body)]">
            <span>Guide Me</span>
          </div>
          <div className="flex min-h-9 items-center px-3 text-xs font-medium text-[var(--sn-fg-body)]">
            <span>Step by Step</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    num: '04',
    title: 'Practice or assign.',
    desc: 'Learners generate self-practice. Teachers build formal assessments for classes.',
    ui: (
      <div className="mt-6">
        <div className="rounded-2xl border border-[#E2DAD0] bg-white p-3.5 shadow-sm">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#C17D2C] mb-2.5">
            ASSIGNED
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#F5ECDC] p-3">
              <p className="text-xs sm:text-sm font-bold text-[#A8661C]">Class list</p>
              <p className="text-[0.68rem] text-[var(--sn-fg-muted)]">students</p>
            </div>
            <div className="rounded-xl bg-[#E4EEF4] p-3">
              <p className="text-sm sm:text-base font-bold text-[#2A4B63]">MCQ</p>
              <p className="text-[0.68rem] text-[#6C8598]">class ready</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
]

export function HowItWorks() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--sn-bg)] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      id="how-it-works"
      aria-labelledby="how-title"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Header Row with Subtle Divider Lines matching reference */}
        <div className="border-y border-[#E6DFD4] py-10 sm:py-14 mb-12 sm:mb-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] items-center">
            {/* Left Header */}
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--sn-primary)] mb-4">
                <span>02 — HOW IT WORKS</span>
                <span className="inline-block w-6 h-[1.5px] bg-[var(--sn-primary)] opacity-70" />
              </div>
              <h2
                id="how-title"
                className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.04em] text-[var(--sn-ink-pure)] leading-[1.05]"
              >
                <div>
                  A <span className="text-[var(--sn-primary)]">study loop</span>,
                </div>
                <div className="text-[#B8B2A8]">
                  not a pile
                </div>
                <div className="text-[#B8B2A8]">
                  of tools.
                </div>
              </h2>
            </div>

            {/* Right Description */}
            <div className="lg:pl-8">
              <p className="text-base sm:text-lg leading-[1.75] text-[var(--sn-fg-body)] max-w-lg">
                The path is deliberately short: open a study space, read the book, ask for
                help, then practice or assign from the same system.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Step Cards in a 4-Column Horizontal Layout with Alternating Stagger */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 items-start">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`transition-transform duration-300 ${
                i % 2 === 1 ? 'lg:translate-y-6' : ''
              }`}
            >
              <article className="flex flex-col justify-between h-full rounded-[26px] border border-[#E2DAD0] bg-white p-5 sm:p-6 shadow-[0_4px_24px_rgba(28,26,23,0.04)] hover:shadow-[0_8px_32px_rgba(28,26,23,0.08)] transition-all duration-200">
                <div>
                  <p className="font-mono text-xs font-bold text-[var(--sn-primary)]">
                    {step.num}
                  </p>
                  <h3 className="mt-3 text-lg sm:text-xl font-bold tracking-[-0.025em] text-[var(--sn-fg-heading)] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[0.82rem] leading-relaxed text-[var(--sn-fg-body)]">
                    {step.desc}
                  </p>
                </div>
                {step.ui}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
