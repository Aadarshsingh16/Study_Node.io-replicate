import { NotebookPen, LockKeyhole } from 'lucide-react'

interface StudySpaceItemProps {
  name: string
  tag: string
  icon: 'personal' | 'class'
  active?: boolean
}

function StudySpaceItem({ name, tag, icon, active }: StudySpaceItemProps) {
  return (
    <div
      className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-[var(--sn-fg-heading)] transition-colors duration-150 ${
        active
          ? 'border border-[var(--sn-border)] bg-[var(--sn-card)] font-semibold'
          : 'border border-transparent hover:bg-[var(--sn-card)]/60'
      }`}
    >
      {icon === 'personal' ? (
        <NotebookPen size={16} className="shrink-0 text-[var(--sn-primary)]" aria-hidden="true" />
      ) : (
        <LockKeyhole size={16} className="shrink-0 text-[var(--sn-primary)]" aria-hidden="true" />
      )}
      <span className="min-w-0 flex-1 truncate">{name}</span>
      <span className="font-mono shrink-0 text-[0.58rem] uppercase tracking-[0.12em] text-[var(--sn-fg-muted)]">
        {tag}
      </span>
    </div>
  )
}

export function StudySidebar() {
  return (
    <aside className="hidden border-r border-[var(--sn-stroke-light)] bg-[var(--sn-card)] p-4 md:block">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div
          className="relative flex shrink-0 items-center justify-center overflow-hidden border border-[var(--sn-border)] bg-[var(--sn-primary-soft)] size-6 rounded-[7px]"
          aria-hidden="true"
        >
          <span className="absolute left-[18%] top-1/2 size-[27%] -translate-y-1/2 rounded-full bg-[var(--sn-primary)]">
            <span className="absolute left-[12%] top-[15%] size-[42%] rounded-full bg-white/30" />
          </span>
          <span className="absolute right-[27%] w-[2px] rotate-[26deg] rounded-full bg-[var(--sn-fg-body)] h-4" />
        </div>
        <span className="font-semibold tracking-[-0.03em] text-[var(--sn-fg-heading)] text-sm">
          Study<span className="text-[var(--sn-primary)]">Node</span>
        </span>
      </div>

      <div className="mt-8 space-y-6">
        {/* Study spaces */}
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--sn-fg-muted)]">
            Study spaces
          </p>
          <div className="mt-3 space-y-1 rounded-2xl bg-[var(--sn-warm-light)] p-2">
            <StudySpaceItem name="JEE Prep" tag="personal" icon="personal" active />
            <StudySpaceItem name="10-A Physics" tag="class" icon="class" />
            <StudySpaceItem name="School Chemistry" tag="class" icon="class" />
          </div>
        </div>

        {/* Continue studying */}
        <div className="rounded-2xl border border-[var(--sn-border)] bg-[var(--sn-card)] p-3 shadow-[var(--sn-shadow-resting)]">
          <p className="text-xs font-semibold text-[var(--sn-fg-heading)]">Continue studying</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--sn-fg-body)]">
            Wave optics, saved page
          </p>
        </div>
      </div>
    </aside>
  )
}
