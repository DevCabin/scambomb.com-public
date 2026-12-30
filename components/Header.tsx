'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/#topics', label: 'Start here' },
  { href: '/blog', label: 'Scam guides' },
  { href: '/resources', label: 'Free resources' },
  { href: '/#recovery', label: 'Already scammed?' },
  { href: '/about', label: 'About' },
]
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C84C]'
const trialHref = 'https://app.scambomb.com'

export default function UniversalHeader() {
  const pathname = usePathname()
  const isCreditUnions = pathname === '/credit-unions'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const actionHref = isCreditUnions ? '/credit-unions#partnership-form' : trialHref
  const actionText = isCreditUnions ? 'Discuss a partnership' : 'Scam checker'
  const pricingHref = isCreditUnions ? '/credit-unions#partnership-pricing' : '/#pricing'

  function closeMenu() { setIsMobileMenuOpen(false) }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-yellow-300 focus:text-black focus:px-3 focus:py-2 focus:rounded-lg">Skip to content</a>
      <a href="/#topics" className={'block border-b border-white/10 bg-[#0B1324] px-4 py-2 text-center text-xs text-white/80 sm:text-sm ' + focus}>
        <span className="font-semibold text-[#F5C84C]">Practical scam guidance for families</span>
        <span className="hidden sm:inline"> · Real guidance. Clear next steps. No shame.</span>
      </a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1324] shadow-md shadow-black/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex min-h-[64px] items-center justify-between gap-4">
            <a href="/" className={'inline-flex min-h-[44px] shrink-0 items-center text-xl font-black tracking-wide sm:text-2xl ' + focus} aria-label="ScamBomb home">
              <span className="text-white">SCAM</span><span className="text-[#F5C84C]">B💣MB</span>
            </a>

            <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
              {links.map((link) => <a key={link.href} href={link.href} className={'inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-semibold text-white/85 hover:text-[#F5C84C] ' + focus}>{link.label}</a>)}
            </nav>
            <div className="hidden shrink-0 items-center gap-4 xl:flex">
              {isCreditUnions && <a href={pricingHref} className={'text-sm font-semibold text-white/80 hover:text-[#F5C84C] ' + focus}>Pricing</a>}
              <a href={actionHref} className={'inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#F5C84C]/75 px-4 py-2.5 text-sm font-bold text-[#F5C84C] transition-colors hover:bg-[#F5C84C]/10 ' + focus}>{actionText}</a>
            </div>

            <button type="button" className={'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg p-2 text-white hover:bg-white/10 xl:hidden ' + focus} aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMobileMenuOpen} aria-controls="scambomb-mobile-nav" onClick={() => setIsMobileMenuOpen(prev => !prev)}>
              <span className="text-sm font-semibold">{isMobileMenuOpen ? 'Close' : 'Menu'}</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                {isMobileMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 18 6M6 6l12 12"/> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
              </svg>
            </button>
          </div>
          <nav id="scambomb-mobile-nav" aria-label="Mobile primary" className={isMobileMenuOpen ? 'max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-white/10 pb-5 pt-3 xl:hidden' : 'hidden'} onKeyDown={event => { if (event.key === 'Escape') closeMenu() }}>
              {links.map(link => <a key={link.href} href={link.href} onClick={closeMenu} className={'block min-h-[44px] rounded-lg px-3 py-3 text-base font-semibold text-white/90 hover:bg-white/10 ' + focus}>{link.label}</a>)}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <a className={'rounded-lg px-3 py-3 text-sm text-white/85 hover:bg-white/10 ' + focus} href={pricingHref} onClick={closeMenu}>Membership &amp; pricing</a>
                <a className={'rounded-lg px-3 py-3 text-sm text-white/85 hover:bg-white/10 ' + focus} href="/extension" onClick={closeMenu}>Extension</a>
                <a className={'rounded-lg px-3 py-3 text-sm text-white/85 hover:bg-white/10 ' + focus} href="/#faq" onClick={closeMenu}>FAQ</a>
                <a className={'rounded-lg px-3 py-3 text-sm text-white/85 hover:bg-white/10 ' + focus} href="/contact" onClick={closeMenu}>Contact</a>
              </div>
              <a href={actionHref} className={'mt-4 block rounded-xl border border-[#F5C84C] px-4 py-3 text-center font-bold text-[#F5C84C] hover:bg-[#F5C84C]/10 ' + focus} onClick={closeMenu}>{actionText}</a>
          </nav>
        </div>
      </header>
    </>
  )
}
