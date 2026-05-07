'use client'

interface CtaBandProps {
  quote: string
  body: string
  ctaPrimary: { label: string; href: string }
  ctaSecondary: { label: string; href: string }
}

export default function CtaBand({ quote, body, ctaPrimary, ctaSecondary }: CtaBandProps) {
  return (
    <section style={{ backgroundColor: '#000000', padding: '80px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontStyle: 'normal',
            fontSize: 'clamp(36px, 5vw, 72px)',
            fontWeight: 900,
            color: '#FFFFFF',
            marginBottom: 32,
            maxWidth: 700,
            letterSpacing: '-0.04em',
            lineHeight: 0.95,
            whiteSpace: 'pre-line',
          }}
        >
          {quote}
        </p>

        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 17,
            lineHeight: 1.6,
            color: 'rgba(255,255,255,0.65)',
            maxWidth: 600,
            marginBottom: 40,
          }}
        >
          {body}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
          <a
            href={ctaPrimary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: '#A100FF',
              color: '#FFFFFF',
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              padding: '14px 28px',
              textDecoration: 'none',
              transition: 'background-color 200ms ease',
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.backgroundColor = '#8800d4')
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.backgroundColor = '#A100FF')
            }
          >
            {ctaPrimary.label}
            <span className="cta-arrow">→</span>
          </a>
          <a
            href={ctaSecondary.href}
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 14,
              color: 'rgba(255,255,255,0.55)',
              textDecoration: 'none',
              transition: 'color 200ms ease',
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = '#A100FF')
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.55)')
            }
          >
            {ctaSecondary.label}
          </a>
        </div>
      </div>
    </section>
  )
}
