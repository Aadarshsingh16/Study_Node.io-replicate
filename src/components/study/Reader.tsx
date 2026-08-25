import { FileText } from 'lucide-react'

export function Reader() {
  return (
    <section className="relative min-w-0 overflow-hidden bg-[var(--sn-bg)] p-3 sm:p-5">
      <div className="relative mx-auto max-w-2xl rounded-[1.35rem] border border-[var(--sn-border)] bg-[var(--sn-warm-light)] shadow-[var(--sn-shadow-resting)]">
        {/* File header */}
        <div className="flex items-center justify-between border-b border-[var(--sn-stroke-light)] px-4 py-3 bg-[var(--sn-warm-light)] rounded-t-[1.35rem]">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-[var(--sn-primary)]" aria-hidden="true" />
            <p className="text-sm font-semibold text-[var(--sn-fg-heading)]">
              Waves and oscillations.pdf
            </p>
          </div>
          <p className="font-mono hidden text-[0.68rem] text-[var(--sn-fg-muted)] sm:block">
            Saved page
          </p>
        </div>

        {/* Reader body */}
        <div className="relative px-5 py-6 sm:px-8 sm:py-8">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[var(--sn-fg-muted)]">
            Chapter 3
          </p>
          <h3 className="mt-3 text-2xl font-bold leading-snug tracking-[-0.03em] text-[var(--sn-fg-heading)] sm:text-3xl lg:text-[2rem]">
            Interference is a rule for{' '}
            <span className="text-[var(--sn-primary)]">adding waves.</span>
          </h3>

          <div className="mt-6 space-y-4 text-[0.92rem] leading-relaxed text-[var(--sn-fg-body)]">
            <p>
              When two coherent waves meet, the displacement at a point is
              the algebraic sum of their individual displacements.
            </p>
            <p className="relative inline-block rounded-md bg-[#F4E3CB] px-2 py-1 text-[var(--sn-fg-heading)] font-medium">
              Constructive interference appears when the path difference is an
              integral multiple of the wavelength.
            </p>
            <p>
              Destructive interference appears at odd half-wavelength path
              differences, reducing the observed intensity.
            </p>
          </div>

          {/* Floating note saved tooltip */}
          <div
            className="mt-6 rounded-2xl border border-[var(--sn-border)] bg-white p-3.5 shadow-[0_8px_24px_rgba(28,26,23,0.08)] sm:absolute sm:right-6 sm:top-44 sm:mt-0 sm:max-w-[240px] z-10"
          >
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[var(--sn-primary)]">
              Note saved
            </p>
            <p className="mt-1 text-[0.82rem] font-medium leading-snug text-[var(--sn-fg-heading)]">
              Ask why maxima need coherent sources.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
