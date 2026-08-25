import { Check } from 'lucide-react'

const plans = [
  {
    id: 'free',
    eyebrow: 'FOR PERSONAL LEARNERS',
    name: 'Free',
    subheading: 'Start free',
    desc: 'A personal study space, AI access with plan limits, PDF reading, notes, and self-practice.',
    cta: 'Get started',
    ctaHref: '/auth/signup',
    highlighted: false,
    features: [
      'Personal study space',
      'AI study styles',
      'PDF notes and highlights',
      'Self-practice quizzes',
    ],
  },
  {
    id: 'pro',
    eyebrow: 'FOR HEAVIER PERSONAL USE',
    name: 'Pro',
    subheading: 'For focused study',
    desc: 'More room for private study materials and higher plan-based AI capacity.',
    cta: 'Start Pro',
    ctaHref: '/auth/signup?plan=pro',
    highlighted: true,
    features: [
      'Everything in Free',
      'Expanded study space capacity',
      'More AI study budget',
      'Deeper quiz generation allowance',
    ],
  },
  {
    id: 'school',
    eyebrow: 'FOR SCHOOLS AND COACHING TEAMS',
    name: 'School',
    subheading: 'For school teams',
    desc: 'Class spaces, protected curriculum, teacher assessments, and school-wide administration.',
    cta: 'Set up your school',
    ctaHref: '/contact',
    highlighted: false,
    features: [
      'Admin and sub-admin roles',
      'Class spaces',
      'Teacher-created assessments',
      'Guided school onboarding',
    ],
  },
]

export function Pricing() {
  return (
    <section
      className="relative isolate overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8 border-y border-[#ECE6DE]"
      id="pricing"
      aria-labelledby="pricing-title"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header (Left-aligned, strictly 3 lines) */}
        <div className="mb-14 sm:mb-16">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--sn-primary)] mb-5">
            <span>05 — PRICING</span>
            <span className="inline-block w-6 h-[1.5px] bg-[var(--sn-primary)] opacity-70" />
          </div>
          <h2
            id="pricing-title"
            className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.04em] text-[var(--sn-ink-pure)] leading-[1.06]"
          >
            <div>
              Start <span className="text-[var(--sn-primary)]">personally.</span>
            </div>
            <div className="text-[#B8B2A8]">
              Bring the school
            </div>
            <div className="text-[#B8B2A8]">
              when it matters.
            </div>
          </h2>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 sm:gap-7 items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-8 transition-all duration-200 ${
                plan.highlighted
                  ? 'bg-[#FDF5EC] border-2 border-[#DF9A4E] shadow-[0_8px_32px_rgba(193,125,44,0.06)]'
                  : 'bg-white border border-[#E2DAD0] shadow-[0_2px_16px_rgba(28,26,23,0.02)] hover:border-[#D5CCC0]'
              }`}
            >
              <div>
                {/* Top Eyebrow */}
                <p
                  className={`font-mono text-[0.66rem] font-semibold uppercase tracking-[0.18em] ${
                    plan.highlighted ? 'text-[#C17D2C]' : 'text-[var(--sn-fg-muted)]'
                  }`}
                >
                  {plan.eyebrow}
                </p>

                {/* Plan Name */}
                <h3 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--sn-fg-heading)]">
                  {plan.name}
                </h3>

                {/* Subheading */}
                <h4 className="mt-2 text-base font-bold text-[var(--sn-fg-heading)]">
                  {plan.subheading}
                </h4>

                {/* Description */}
                <p className="mt-2 text-xs sm:text-[0.84rem] leading-relaxed text-[var(--sn-fg-body)] min-h-[44px]">
                  {plan.desc}
                </p>

                {/* Feature List */}
                <ul
                  className={`mt-8 space-y-3.5 border-t pt-6 ${
                    plan.highlighted ? 'border-[#EFE1CE]' : 'border-[#F0EBE3]'
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-xs sm:text-[0.84rem] text-[var(--sn-fg-heading)]">
                      <Check
                        size={14}
                        className="shrink-0 text-[var(--sn-primary)] stroke-[2.5]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom CTA Button (Black rounded-full) */}
              <div className="mt-10">
                <a
                  href={plan.ctaHref}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#1C1A17] hover:bg-black px-5 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 shadow-sm focus-visible:outline-2 focus-visible:outline-[var(--sn-primary)]"
                >
                  {plan.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
