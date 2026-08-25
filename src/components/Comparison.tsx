const comparisonData = [
  {
    differentiator: 'AI grounded in your books',
    studynode: 'Reader-first',
    chatgpt: 'Manual context',
    notion: 'Page notes',
  },
  {
    differentiator: 'Study state persists',
    studynode: 'Study space and book linked',
    chatgpt: 'Chat thread based',
    notion: 'Page based',
  },
  {
    differentiator: 'Practice tuned to the book',
    studynode: 'Created from the book',
    chatgpt: 'Prompt each time',
    notion: 'Manual setup',
  },
  {
    differentiator: 'School-ready permissions',
    studynode: 'Admin, sub-admin, teacher, student',
    chatgpt: 'General accounts',
    notion: 'Team permissions',
  },
]

export function Comparison() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--sn-bg)] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      id="comparison"
      aria-labelledby="comparison-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-14 xl:gap-16 items-start">
          {/* Left Column: Heading (Smaller, strictly 3 lines) */}
          <div className="pt-2">
            {/* Eyebrow badge */}
            <div className="flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[var(--sn-primary)] mb-5">
              <span>06 — COMPARISON</span>
              <span className="inline-block w-6 h-[1.5px] bg-[var(--sn-primary)] opacity-60" />
            </div>

            {/* Headline (Strictly 3 lines, smaller scale) */}
            <h2
              id="comparison-title"
              className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.035em] text-[var(--sn-ink-pure)] leading-[1.08]"
            >
              <span className="block whitespace-nowrap">Not a general</span>
              <span className="block whitespace-nowrap text-[var(--sn-primary)]">notebook.</span>
              <span className="block whitespace-nowrap text-[#A8A29A]">
                Not a <span className="text-[var(--sn-primary)] font-bold">chat.</span>
              </span>
            </h2>
          </div>

          {/* Right Column: White Comparison Table Card */}
          <div className="overflow-hidden rounded-[28px] border border-[#E2DAD0] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(28,26,23,0.03)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left" role="table">
                <thead>
                  <tr className="border-b border-[#F0EBE3] pb-4">
                    <th scope="col" className="pb-4 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[var(--sn-fg-muted)] w-[30%]">
                      Differentiator
                    </th>
                    <th scope="col" className="pb-4 text-xs font-bold text-[var(--sn-primary)] w-[30%]">
                      StudyNode
                    </th>
                    <th scope="col" className="pb-4 text-xs font-medium text-[var(--sn-fg-muted)] w-[20%]">
                      ChatGPT
                    </th>
                    <th scope="col" className="pb-4 text-xs font-medium text-[var(--sn-fg-muted)] w-[20%]">
                      Notion AI
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EBE3]">
                  {comparisonData.map((row) => (
                    <tr key={row.differentiator} className="transition-colors hover:bg-[#FAF8F5]/60">
                      <td className="py-5 pr-4 text-xs sm:text-[0.84rem] font-bold text-[var(--sn-fg-heading)] leading-snug">
                        {row.differentiator}
                      </td>
                      <td className="py-5 pr-4 text-xs sm:text-[0.84rem] font-medium text-[var(--sn-primary)] leading-snug">
                        {row.studynode}
                      </td>
                      <td className="py-5 pr-4 text-xs sm:text-[0.82rem] font-normal text-[var(--sn-fg-body)] leading-snug">
                        {row.chatgpt}
                      </td>
                      <td className="py-5 text-xs sm:text-[0.82rem] font-normal text-[var(--sn-fg-body)] leading-snug">
                        {row.notion}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
