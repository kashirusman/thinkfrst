'use client'

import Link from 'next/link'
import { FOOTER } from '@/lib/content'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0E2A47', borderTop: '2px solid #A100FF' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 24px 0' }}>

        {/* Three columns */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 48 }}
          className="md:grid-cols-3"
        >
          {/* Left: wordmark + tagline */}
          <div>
            <div style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 700,
              fontSize: 32,
              color: '#A100FF',
              marginBottom: 14,
              letterSpacing: '-0.02em',
            }}>
              FRST
            </div>
            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 400,
              color: '#C8D5E0',
              lineHeight: 1.6,
            }}>
              {FOOTER.tagline}
            </p>
          </div>

          {/* Middle: nav */}
          <div>
            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              color: 'rgba(200,213,224,0.4)',
              marginBottom: 20,
            }}>
              PAGES
            </p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {FOOTER.nav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 14,
                    color: '#C8D5E0',
                    textDecoration: 'none',
                    transition: 'color 200ms ease',
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#A100FF')}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#C8D5E0')}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: contact */}
          <div>
            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              color: 'rgba(200,213,224,0.4)',
              marginBottom: 20,
            }}>
              GET IN TOUCH
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href={FOOTER.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 14,
                  color: '#A100FF',
                  textDecoration: 'none',
                  transition: 'color 200ms ease',
                }}
              >
                WhatsApp: +92 300 555 0835
              </a>
              <a
                href={FOOTER.email}
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 14,
                  color: '#C8D5E0',
                  textDecoration: 'none',
                  transition: 'color 200ms ease',
                }}
              >
                raheel@thinkfrst.com
              </a>
              <p style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                color: 'rgba(200,213,224,0.5)',
                marginTop: 4,
              }}>
                Available globally.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{
          borderTop: '1px solid #1F3A5C',
          marginTop: 64,
          padding: '32px 0',
        }}>
          <p style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 12,
            fontWeight: 400,
            color: '#8AA0B5',
          }}>
            {FOOTER.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
