import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'How is StudyNode different from ChatGPT?',
    a: 'StudyNode is grounded in your specific textbooks and study materials. Every AI response is tied to what you are reading, not a general knowledge base. You also get persistent study state, annotations, and school-ready controls — things ChatGPT was not built for.',
  },
  {
    q: 'Can my school deploy it?',
    a: 'Yes. Schools get their own managed space with teacher controls, class management, formal assessments, and student progress tracking. Contact us to set up your school.',
  },
  {
    q: 'Is my data private?',
    a: 'Your study materials, notes, and annotations are private to you. Class materials are visible to your teacher and classmates within that class space. We do not sell your data or use it for training without explicit consent.',
  },
  {
    q: 'What ages is this for?',
    a: 'StudyNode is designed for secondary and post-secondary students. The AI explanation styles and quiz difficulty are tuned for grades 8 through university level.',
  },
  {
    q: 'What devices does it support?',
    a: 'StudyNode works in any modern browser on desktop, tablet, and mobile. No app download required.',
  },
  {
    q: 'What happens if I leave my school?',
    a: 'Your personal study spaces remain yours. Class spaces provided by your school will no longer be accessible once you leave, but you keep everything in your personal spaces.',
  },
  {
    q: 'Does it support every language?',
    a: 'AI responses are currently best in English, but support for other languages is actively expanding. You can upload PDFs in any language.',
  },
  {
    q: 'What are the free tier limits?',
    a: 'The free plan includes 3 study spaces, a PDF reader with highlights, limited AI queries per day, and basic quizzes. Upgrade to Pro for unlimited access.',
  },
]

interface FAQItemProps {
  q: string
  a: string
  open: boolean
  onToggle: () => void
}

function FAQItem({ q, a, open, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-[#F0EBE3] last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left focus-visible:outline-2 focus-visible:outline-[var(--sn-primary)] group"
        aria-expanded={open}
      >
        <span
          className={`text-sm sm:text-base font-bold transition-colors duration-150 ${
            open ? 'text-[var(--sn-primary)]' : 'text-[var(--sn-fg-heading)] group-hover:text-[var(--sn-primary)]'
          }`}
        >
          {q}
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-[#9E9890] transition-transform duration-200 ${
            open ? 'rotate-180 text-[var(--sn-primary)]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-xs sm:text-sm leading-relaxed text-[var(--sn-fg-body)]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(4)

  return (
    <section
      className="relative isolate overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8 border-y border-[#ECE6DE]"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14 xl:gap-16 items-start">
          {/* Left Column: Heading */}
          <div className="pt-2">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--sn-primary)] mb-5">
              <span>07 — FAQ</span>
              <span className="inline-block w-6 h-[1.5px] bg-[var(--sn-primary)] opacity-70" />
            </div>
            <h2
              id="faq-title"
              className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.04em] leading-[1.06]"
            >
              <span className="block text-[#B8B2A8]">The practical</span>
              <span className="block text-[var(--sn-primary)]">questions.</span>
            </h2>
          </div>

          {/* Right Column: FAQ Accordion Card */}
          <div className="overflow-hidden rounded-[28px] border border-[#E2DAD0] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(28,26,23,0.03)]">
            {faqs.map((item, i) => (
              <FAQItem
                key={item.q}
                q={item.q}
                a={item.a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
