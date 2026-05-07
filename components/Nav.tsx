'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV } from '@/lib/content'

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
        style={{
          backgroundColor: scrolled ? '#FFFFFF' : 'transparent',
          borderBottom: scrolled ? '1px solid #E8E8E8' : 'none',
        }}
      >
        <div
          style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}
          className="flex items-center justify-between h-16 md:h-18"
        >
          {/* Wordmark — always accent purple */}
          <Link
            href="/"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 700,
              fontSize: 24,
              color: '#A100FF',
              letterSpacing: '-0.02em',
              textDecoration: 'none',
            }}
          >
            FRST
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV.links.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 14,
                    fontWeight: 500,
                    letterSpacing: '0.02em',
                    color: scrolled
                      ? active ? '#000000' : '#555555'
                      : active ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    paddingBottom: active ? 2 : 0,
                    borderBottom: active ? '2px solid #A100FF' : '2px solid transparent',
                  }}
                >
                  {link.label}
                  {link.accent && (
                    <span style={{
                      display: 'inline-block',
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      backgroundColor: '#A100FF',
                      flexShrink: 0,
                      marginBottom: 6,
                    }} />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span style={{
              display: 'block', width: 22, height: 2,
              backgroundColor: scrolled ? '#000000' : '#FFFFFF',
              transition: 'all 200ms ease',
              transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
            }} />
            <span style={{
              display: 'block', width: 22, height: 2,
              backgroundColor: scrolled ? '#000000' : '#FFFFFF',
              transition: 'all 200ms ease',
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: 'block', width: 22, height: 2,
              backgroundColor: scrolled ? '#000000' : '#FFFFFF',
              transition: 'all 200ms ease',
              transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
            }} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className="fixed inset-0 z-40 md:hidden"
        style={{ pointerEvents: menuOpen ? 'auto' : 'none' }}
      >
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'absolute', inset: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            opacity: menuOpen ? 1 : 0,
            transition: 'opacity 200ms ease',
          }}
        />
        <div style={{
          position: 'absolute', top: 0, right: 0, bottom: 0, width: 300,
          backgroundColor: '#FFFFFF',
          transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 200ms ease',
          padding: '80px 32px 40px',
          display: 'flex', flexDirection: 'column', gap: 0,
        }}>
          {NAV.links.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: 32,
                  fontWeight: 700,
                  color: active ? '#A100FF' : '#000000',
                  textDecoration: 'none',
                  padding: '12px 0',
                  borderBottom: '1px solid #F0F0F0',
                  transition: 'color 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                {link.label}
                {link.accent && (
                  <span style={{
                    display: 'inline-block', width: 7, height: 7,
                    borderRadius: '50%', backgroundColor: '#A100FF',
                    flexShrink: 0, marginBottom: 4,
                  }} />
                )}
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
