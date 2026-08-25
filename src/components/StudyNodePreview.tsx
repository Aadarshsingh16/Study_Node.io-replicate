import { BookOpen } from 'lucide-react'
import { StudySidebar } from './study/StudySidebar'
import { Reader } from './study/Reader'
import { AIStudyBuddy } from './study/AIStudyBuddy'

export function StudyNodePreview() {
  return (
    <div className="relative w-full px-3 sm:px-5">
      {/* Glow effect */}
      <div
        className="absolute -left-10 top-10 hidden h-36 w-36 rounded-full opacity-35 blur-3xl md:block"
        style={{
          background: 'radial-gradient(circle, color-mix(in oklch, var(--sn-primary) 32%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[22px] bg-[var(--sn-card)] shadow-[var(--sn-shadow-floating)]">
        {/* Inner gradient overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(circle at 28% 22%, color-mix(in oklch, var(--sn-primary) 10%, transparent), transparent 180px)',
          }}
        />
        {/* Border overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-[22px]"
          aria-hidden="true"
          style={{ boxShadow: '0 0 0 0.5px color-mix(in oklch, var(--sn-fg-heading) 8%, transparent)' }}
        />

        {/* Title bar */}
        <div className="flex h-12 items-center justify-between border-b border-[var(--sn-stroke-light)] bg-[var(--sn-card)] px-4 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[var(--sn-primary)]" />
            <span className="size-2.5 rounded-full bg-[var(--sn-stroke-mid)]" />
            <span className="size-2.5 rounded-full bg-[var(--sn-border)]" />
          </div>
          <p className="font-mono hidden text-[0.65rem] uppercase tracking-[0.18em] text-[var(--sn-fg-muted)] sm:block">
            Grade 10 physics / active reader
          </p>
          <BookOpen size={16} className="text-[var(--sn-fg-muted)]" aria-hidden="true" />
        </div>

        {/* Three-column layout */}
        <div className="grid min-h-[520px] grid-cols-1 bg-[var(--sn-card)] md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)_330px]">
          <StudySidebar />
          <Reader />
          <AIStudyBuddy />
        </div>
      </div>
    </div>
  )
}
