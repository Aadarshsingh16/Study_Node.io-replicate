const pillars = [
  { action: 'Teach', tag: 'Guide the class' },
  { action: 'Study', tag: 'Stay with the book' },
  { action: 'Practice', tag: 'Check understanding' },
]

const testimonials = [
  {
    quote: 'The reader feels calmer than a classroom LMS, but it still understands school permissions.',
    role: 'For teachers',
    subtitle: 'Classroom workflow',
  },
  {
    quote: 'Guide Me makes the AI feel less like an answer machine and more like a tutor.',
    role: 'For learners',
    subtitle: 'Study support',
  },
  {
    quote: 'The difference between practice and formal assessment is finally clear to our team.',
    role: 'For school teams',
    subtitle: 'Assessment workflow',
  },
]

export function DesignedForSection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--sn-bg)] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      id="designed-for"
      aria-labelledby="designed-for-title"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Split Area */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 items-center">
          {/* Left: Soft Quote & Title */}
          <div className="relative">
            {/* Decorative Quote Mark in soft honey */}
            <div
              className="font-serif text-5xl sm:text-6xl font-normal text-[#D98E3A] opacity-75 leading-none mb-3 select-none"
              aria-hidden="true"
            >
              “
            </div>

            {/* Headline with soft, refined weights */}
            <h2
              id="designed-for-title"
              className="text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[var(--sn-ink-pure)]"
            >
              <div>
                Designed for the{' '}
                <span className="text-[var(--sn-primary)] font-semibold">student</span> at the page
              </div>
              <div className="text-[#A8A29A] font-normal">
                and the school
              </div>
              <div className="text-[#A8A29A] font-normal">
                behind the class.
              </div>
            </h2>
          </div>

          {/* Right: Teach / Study / Practice rows with light divider lines */}
          <div className="space-y-0 border-t border-[#ECE6DE] lg:border-t-0">
            {pillars.map((item) => (
              <div
                key={item.action}
                className="flex items-center justify-between border-b border-[#ECE6DE] py-5 sm:py-6"
              >
                <h3 className="text-3xl sm:text-4xl font-semibold text-[var(--sn-primary)] tracking-tight">
                  {item.action}
                </h3>
                <span className="text-xs sm:text-sm font-normal text-[#8A847C]">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 3 Soft Quote Cards */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 gap-5 md:grid-cols-3 sm:gap-6">
          {testimonials.map((t) => (
            <article
              key={t.role}
              className="flex flex-col justify-between rounded-[24px] border border-[#ECE6DE] bg-white p-6 sm:p-7 shadow-[0_2px_16px_rgba(28,26,23,0.02)] hover:shadow-[0_6px_24px_rgba(28,26,23,0.05)] transition-all duration-200 min-h-[210px]"
            >
              {/* Quote text */}
              <p className="text-sm sm:text-[0.92rem] leading-[1.7] text-[#4A4540] font-normal">
                {t.quote}
              </p>

              {/* Author / Role info */}
              <div className="pt-5 border-t border-[#F0EBE3] mt-5">
                <p className="text-sm font-semibold text-[#2D2926]">
                  {t.role}
                </p>
                <p className="text-xs text-[#9E9890] mt-0.5 font-normal">
                  {t.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
