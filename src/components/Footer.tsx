const footerColumns = [
  {
    heading: 'PRODUCT',
    links: [
      { label: 'AI study', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'For schools', href: '#for-schools' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    heading: 'ACCOUNT',
    links: [
      { label: 'Sign in', href: '/auth/signin' },
      { label: 'Get started', href: '/auth/signup' },
    ],
  },
  {
    heading: 'LEGAL',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Security', href: '/security' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 border-t border-[#ECE6DE]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] items-start">
          {/* Brand Column */}
          <div>
            {/* Logo Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#E2DAD0] bg-[#FAF6F0] px-4 py-2 shadow-sm">
              <div className="relative flex items-center justify-center size-5" aria-hidden="true">
                <span className="size-2 rounded-full bg-[#C17D2C]" />
                <span className="ml-1 h-3.5 w-[2px] -rotate-12 bg-[#8C847A]" />
              </div>
              <span className="text-base font-bold tracking-tight text-[#1C1A17]">
                Study<span className="text-[#C17D2C]">Node</span>
              </span>
            </div>

            {/* Tagline */}
            <p className="mt-6 text-base font-bold leading-snug text-[#1C1A17]">
              Made for learners.
              <br />
              Built for schools.
            </p>

            {/* Paragraph */}
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#6B6560] max-w-sm font-normal">
              The book stays at the center while AI, notes, practice, and school controls orbit
              quietly around it.
            </p>
          </div>

          {/* Links Columns */}
          {footerColumns.map((col) => (
            <div key={col.heading} className="pt-2">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#9E9890] mb-5">
                {col.heading}
              </p>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-[#4A4540] transition-colors duration-150 hover:text-[#1C1A17] font-normal focus-visible:outline-2 focus-visible:outline-[var(--sn-primary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#ECE6DE] pt-8 sm:flex-row">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#9E9890]">
            © {new Date().getFullYear()} STUDYNODE
          </p>
          <p className="font-mono text-[0.68rem] text-[#9E9890] tracking-wider">
            Quiet study. Serious tools.
          </p>
        </div>
      </div>
    </footer>
  )
}
