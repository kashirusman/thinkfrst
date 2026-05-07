import type { Metadata } from 'next'
import { CONTACT } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contact, FRST',
  description: 'Start the conversation. We respond personally. Usually within a working day.',
}

const EYEBROW: React.CSSProperties = {
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.18em',
  marginBottom: 20,
}

export default function ContactPage() {
  const { hero, panel, note } = CONTACT

  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
      <section
        className="hero-bg"
        style={{
          minHeight: '48vh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '120px 24px 80px',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}>
          <p
            className="hero-item hero-item-0"
            style={{ ...EYEBROW, color: 'rgba(255,255,255,0.25)' }}
          >
            {hero.eyebrow}
          </p>
          <h1
            className="hero-item hero-item-1"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(44px, 7.5vw, 88px)',
              fontWeight: 700,
              lineHeight: 1.0,
              color: '#FFFFFF',
              letterSpacing: '-0.025em',
              maxWidth: 640,
              marginBottom: 24,
            }}
          >
            {hero.headline}
          </h1>
          <p
            className="hero-item hero-item-2"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              lineHeight: 1.5,
              color: 'rgba(255,255,255,0.45)',
              maxWidth: '55ch',
            }}
          >
            {hero.subhead}
          </p>
        </div>
      </section>

      {/* ── CONTACT PANEL ────────────────────────────── */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ maxWidth: 600 }}>

            {/* Contact details panel */}
            <div style={{
              backgroundColor: '#000000',
              padding: '48px 40px',
              marginBottom: 40,
              borderTop: '3px solid #A100FF',
            }}>
              {/* WhatsApp */}
              <div style={{ marginBottom: 36 }}>
                <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.3)' }}>WHATSAPP</p>
                <a
                  href={panel.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: 'clamp(24px, 3vw, 36px)',
                    fontWeight: 700,
                    color: '#A100FF',
                    textDecoration: 'none',
                    display: 'block',
                    lineHeight: 1.1,
                    letterSpacing: '-0.02em',
                    transition: 'opacity 200ms ease',
                  }}
                >
                  {panel.whatsapp.number}
                </a>
              </div>

              {/* Email */}
              <div style={{ marginBottom: 36 }}>
                <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.3)' }}>EMAIL</p>
                <a
                  href={panel.email.href}
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 18,
                    color: 'rgba(255,255,255,0.8)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease',
                  }}
                >
                  {panel.email.address}
                </a>
              </div>

              {/* Location */}
              <div>
                <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.3)' }}>BASED IN</p>
                <p style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 16,
                  color: 'rgba(255,255,255,0.55)',
                }}>
                  {panel.locations}
                </p>
              </div>
            </div>

            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              lineHeight: 1.7,
              color: '#5A5A5A',
              maxWidth: '60ch',
            }}>
              {note}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
