import type { Metadata } from 'next'
import Link from 'next/link'
import { WHATSAPP_URL } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Mobilink Microfinance Bank, Design Thinking Workshop, FRST',
  description: 'Case study coming soon. Contact us for a private briefing.',
}

export default function MobilinkDesignThinkingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="hero-bg"
        style={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '120px 24px 80px',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}>
          <p
            className="hero-item hero-item-0"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11, fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.18em',
              color: 'rgba(255,255,255,0.25)', marginBottom: 20,
            }}
          >
            BANKING · 2026
          </p>
          <h1
            className="hero-item hero-item-1"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(44px, 7.5vw, 88px)',
              fontWeight: 700, lineHeight: 1.0,
              color: '#FFFFFF', letterSpacing: '-0.025em',
              maxWidth: 800, marginBottom: 24,
            }}
          >
            Mobilink Microfinance Bank,
            Design Thinking Workshop.
          </h1>
          <p
            className="hero-item hero-item-2"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16, lineHeight: 1.5,
              color: 'rgba(255,255,255,0.45)', maxWidth: '55ch',
            }}
          >
            Case study coming soon. Contact us for a private briefing.
          </p>
        </div>
      </section>

      {/* Placeholder body */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ maxWidth: 640 }}>
            <p style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(28px, 3.5vw, 48px)',
              fontWeight: 700, color: '#000000',
              lineHeight: 1.1, letterSpacing: '-0.025em',
              marginBottom: 32,
            }}>
              30 participants. 6 departments. One shared process structure they all agreed on.
            </p>

            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16, lineHeight: 1.7,
              color: '#5A5A5A', maxWidth: '60ch', marginBottom: 24,
            }}>
              The full write-up of this engagement is being prepared. If you are evaluating a Design Thinking programme for your organisation, we are happy to brief you directly on the methodology and outcomes.
            </p>

            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16, lineHeight: 1.7,
              color: '#5A5A5A', maxWidth: '60ch', marginBottom: 48,
            }}>
              This is one of four active engagements we have documented. The others are available in full.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn"
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  backgroundColor: '#A100FF', color: '#FFFFFF',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 14, fontWeight: 600,
                  padding: '14px 28px', textDecoration: 'none',
                }}
              >
                Request a briefing
                <span className="cta-arrow" style={{ marginLeft: 10 }}>→</span>
              </a>
              <Link
                href="/contact"
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 14, color: '#555555', textDecoration: 'none',
                }}
              >
                Contact page →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other case studies */}
      <section style={{ backgroundColor: '#F2F2F2', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 11, fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.18em',
            color: '#AAAAAA', marginBottom: 32,
          }}>
            READ THE FULL STORIES
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              { label: 'Riphah International University', href: '/case-studies/riphah-international-university', tag: 'UNIVERSITY 2025' },
              { label: 'IOM — 100% recommendation.', href: '/case-studies/iom-pakistan', tag: 'INGO 2025' },
              { label: 'Mobilink Microfinance Bank — Phase 2 signed.', href: '/case-studies/mobilink-microfinance-bank', tag: 'BANKING 2026' },
            ].map((item) => (
              <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 20,
                  padding: '20px 0', borderTop: '1px solid #E4E4E4',
                }}>
                  <span style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 11, fontWeight: 600, color: '#A100FF',
                    textTransform: 'uppercase', letterSpacing: '0.15em', minWidth: 120,
                  }}>
                    {item.tag}
                  </span>
                  <span style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: 18, fontWeight: 700,
                    color: '#000000', flex: 1,
                  }}>
                    {item.label}
                  </span>
                  <span style={{ color: '#AAAAAA', fontSize: 14 }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
