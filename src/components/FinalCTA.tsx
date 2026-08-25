import { ArrowRight } from 'lucide-react'

export function FinalCTA() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--sn-bg)] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      id="begin"
      aria-labelledby="cta-title"
    >
      <div className="mx-auto max-w-6xl">
        {/* Dark Rounded Banner Container Card */}
        <div className="relative overflow-hidden rounded-[32px] sm:rounded-[36px] bg-[#29221C] border border-[rgba(255,255,255,0.06)] p-8 sm:p-12 lg:p-16 shadow-[0_20px_60px_rgba(0,0,0,0.16)] text-white">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            {/* Left: Eyebrow + 4-line Headline */}
            <div>
              {/* Eyebrow badge */}
              <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#E09848] mb-6">
                <span>08 — BEGIN</span>
                <span className="inline-block w-6 h-[1.5px] bg-[#E09848] opacity-70" />
              </div>

              {/* 4-Line Headline */}
              <h2
                id="cta-title"
                className="text-3xl sm:text-4xl lg:text-[3.6rem] font-bold tracking-[-0.04em] leading-[1.08]"
              >
                <div>
                  Turn every <span className="text-[#E09848]">textbook</span>
                </div>
                <div className="text-white">
                  into a 24/7 tutor
                </div>
                <div className="text-[#8C847A]">
                  that guides you
                </div>
                <div className="text-[#8C847A]">
                  step by step.
                </div>
              </h2>
            </div>

            {/* Right: Stacked Action Buttons */}
            <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col shrink-0 min-w-[170px]">
              <a
                href="/auth/signup"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C17D2C] hover:bg-[#B06F24] px-7 py-3 text-sm sm:text-base font-semibold text-white transition-colors duration-150 shadow-md focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Get started</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#for-schools"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[rgba(255,255,255,0.2)] bg-transparent hover:bg-white/5 px-7 py-3 text-sm sm:text-base font-medium text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>For schools</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
