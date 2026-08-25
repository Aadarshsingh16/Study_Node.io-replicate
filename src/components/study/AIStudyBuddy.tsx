import { useState } from 'react'
import { MessageSquareText, ChevronDown } from 'lucide-react'

type AIMode = 'Explain' | 'Guide Me' | 'Step by Step'

const modes: AIMode[] = ['Explain', 'Guide Me', 'Step by Step']

export function AIStudyBuddy() {
  const [activeMode, setActiveMode] = useState<AIMode>('Explain')

  return (
    <aside className="border-t border-[var(--sn-stroke-light)] bg-[var(--sn-card)] p-4 sm:p-5 lg:border-l lg:border-t-0">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--sn-fg-muted)]">
            AI study buddy
          </p>
          <h3 className="mt-1 text-base sm:text-lg font-bold text-[var(--sn-fg-heading)]">
            Linked to the saved page
          </h3>
        </div>
        <div className="flex size-7 items-center justify-center rounded-lg text-[var(--sn-primary)]">
          <MessageSquareText size={19} aria-hidden="true" />
        </div>
      </div>

      {/* Mode selector card */}
      <div className="mt-4 rounded-2xl border border-[var(--sn-border)] bg-[var(--sn-warm-light)] p-2">
        {/* Trigger button */}
        <div className="flex min-h-10 w-full items-center justify-between rounded-xl bg-white px-3.5 text-sm font-semibold text-[var(--sn-fg-heading)] shadow-xs">
          <span>{activeMode}</span>
          <ChevronDown
            size={16}
            className="text-[var(--sn-fg-muted)] rotate-180"
            aria-hidden="true"
          />
        </div>

        {/* Dropdown options — Always visible without shrinking */}
        <div className="mt-2 space-y-1">
          {modes.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setActiveMode(mode)}
              className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                activeMode === mode
                  ? 'bg-[#F4E3CB] text-[var(--sn-primary)] font-bold'
                  : 'text-[var(--sn-fg-body)] hover:bg-white/80'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation Messages */}
      <div className="mt-4 space-y-3">
        {/* User Prompt */}
        <div className="rounded-2xl bg-[#F5ECDC] p-3 text-xs sm:text-[0.82rem] leading-relaxed font-medium text-[var(--sn-fg-heading)]">
          Explain constructive interference from the highlighted line.
        </div>

        {/* AI Response */}
        <div className="rounded-2xl border border-[var(--sn-border)] bg-white p-3.5 text-xs sm:text-[0.82rem] leading-relaxed text-[var(--sn-fg-body)]">
          It is the moment two waves arrive in step. Their crests align, so the{' '}
          <span className="font-semibold text-[var(--sn-primary)]">displacement adds</span>{' '}
          instead of cancelling.
        </div>
      </div>
    </aside>
  )
}
