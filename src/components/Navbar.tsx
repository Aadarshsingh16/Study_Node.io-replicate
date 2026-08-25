import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#product', label: 'Product' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#schools', label: 'For Schools' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:px-6 sm:pt-4 pointer-events-none"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
    >
      <nav
        className={`pointer-events-auto flex items-center justify-between rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2 transition-all duration-300 ease-out backdrop-blur-md ${
          scrolled
            ? 'w-full max-w-4xl bg-white/25 border border-white/35 shadow-[0_4px_20px_rgba(0,0,0,0.02)]'
            : 'w-full max-w-6xl bg-white/10 border border-white/20 shadow-none'
        }`}
        style={{
          minHeight: scrolled ? '52px' : '58px',
        }}
        aria-label="Primary navigation"
      >
        {/* Logo */}
        <a
          href="/"
          aria-label="StudyNode home"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sn-primary)] active:scale-[0.98] transition-transform duration-150 pl-0.5"
        >
          <div
            className="relative flex shrink-0 items-center justify-center rounded-[9px] bg-white/30 border border-white/40 px-2 py-0.5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-[var(--sn-primary)]" />
              <span className="text-[13px] font-bold text-[var(--sn-fg-heading)] leading-none -rotate-12">/</span>
            </div>
          </div>
          <span
            className="font-bold tracking-[-0.03em] text-[var(--sn-fg-heading)] text-[15px] sm:text-[16px] leading-none"
          >
            Study<span className="text-[var(--sn-primary)]">Node</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-[0.86rem] font-medium text-[var(--sn-fg-body)] transition-colors duration-150 hover:text-[var(--sn-fg-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sn-primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="flex items-center gap-2 pr-0.5">
          <a
            href="/auth/signin"
            className="hidden min-h-8 items-center rounded-full px-3.5 text-xs sm:text-sm font-semibold text-[var(--sn-fg-heading)] hover:text-[var(--sn-primary)] md:inline-flex transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sn-primary)]"
          >
            Sign in
          </a>
          <a
            href="/auth/signup"
            className="hidden min-h-8 items-center gap-1.5 rounded-full bg-[#1C1A17] px-4 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-black md:inline-flex transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sn-primary)] shadow-xs"
          >
            Get started
            <ArrowRight size={13} aria-hidden="true" />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex size-8 items-center justify-center rounded-full bg-white/30 text-[var(--sn-fg-heading)] hover:bg-white/50 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sn-primary)] transition-colors duration-150 active:scale-[0.98]"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
            className="pointer-events-auto absolute top-full inset-x-4 mt-2 mx-auto max-w-md overflow-hidden rounded-[24px] border border-[var(--sn-border)] bg-[var(--sn-bg)] p-3 shadow-[var(--sn-shadow-floating)]"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--sn-fg-heading)] hover:bg-[var(--sn-primary-soft)] hover:text-[var(--sn-primary)] transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-[var(--sn-border)] pt-2.5">
                <a
                  href="/auth/signin"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--sn-fg-body)] hover:text-[var(--sn-fg-heading)] transition-colors duration-150"
                >
                  Sign in
                </a>
                <a
                  href="/auth/signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[var(--sn-fg-heading)] px-4 py-2.5 text-sm font-semibold text-[var(--sn-bg)]"
                >
                  Get started
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
