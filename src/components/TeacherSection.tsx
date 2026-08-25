import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const principles = [
  {
    num: '01',
    title: 'Shaped by educators',
    desc: 'The way we explain a concept comes from how teachers actually teach it, not from what an LLM defaults to.',
  },
  {
    num: '02',
    title: 'Refined every week',
    desc: "Teachers review and correct the system's answers across subjects so it gets sharper as you use it.",
  },
  {
    num: '03',
    title: 'Built for classrooms',
    desc: 'Curriculum, age range, language, and pace are decided by the school.',
  },
]

export function TeacherSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('article')
      if (!cards) return

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] px-4 pb-24 pt-32 sm:px-6 lg:px-8"
      aria-labelledby="teachers-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-y border-[color-mix(in_oklch,var(--sn-fg-heading)_8%,transparent)] py-12 lg:grid-cols-[0.48fr_1fr] lg:items-start">
          {/* Left: heading */}
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.1em] text-[var(--sn-primary)]">
              <span>01 — Method</span>
              <span aria-hidden="true" className="h-px w-6 bg-[color-mix(in_oklch,var(--sn-primary)_44%,transparent)]" />
            </div>
            <h2
              id="teachers-title"
              className="mt-5 overflow-hidden text-5xl font-semibold leading-[0.94] tracking-[-0.035em] sm:text-6xl"
              style={{ textWrap: 'balance' } as React.CSSProperties}
            >
              <span className="block text-[var(--sn-ink-pure)]">Not built by AI.</span>
              <span className="block text-[color-mix(in_oklch,var(--sn-fg-heading)_30%,transparent)]">
                Built with <span className="text-[var(--sn-primary)]">teachers.</span>
              </span>
            </h2>
          </div>

          {/* Right: content */}
          <div>
            <p className="max-w-2xl text-lg leading-8 text-[var(--sn-fg-body)]">
              Teachers review every mode, explanation pattern, and quiz template so answers stay
              accurate, age-appropriate, and aligned to how students learn.
            </p>

            <div ref={cardsRef} className="mt-8 rounded-[22px] border border-[var(--sn-border)] bg-[var(--sn-warm-light)] p-2">
              <div className="grid gap-2 md:grid-cols-3">
                {principles.map((p) => (
                  <article
                    key={p.num}
                    className="h-full rounded-[18px] bg-[var(--sn-card)] p-5 shadow-[var(--sn-shadow-resting)]"
                    style={{ boxShadow: '0 0 0 0.5px color-mix(in oklch, var(--sn-fg-heading) 8%, transparent)' }}
                  >
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--sn-primary)] mb-3">{p.num}</p>
                    <h3 className="text-base font-semibold text-[var(--sn-fg-heading)]">{p.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--sn-fg-body)]">{p.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
