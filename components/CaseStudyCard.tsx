'use client'

import Link from 'next/link'

interface CaseStudyCardProps {
  category?: string
  client: string
  result: string
  subtitle: string
  description: string
  href: string
  variant?: 'home' | 'index'
  statNumber?: string
  placeholder?: boolean
  image?: string
}

export default function CaseStudyCard({
  category,
  client,
  result,
  subtitle,
  description,
  href,
  variant = 'home',
  statNumber,
  placeholder,
  image,
}: CaseStudyCardProps) {
  if (variant === 'home') {
    return (
      <Link href={href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
        <div
          className="case-card"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E8E8E8',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            cursor: 'pointer',
            overflow: 'hidden',
          }}
        >
          {/* Image top — 55% */}
          <div style={{ position: 'relative', paddingBottom: '55%', overflow: 'hidden', flexShrink: 0 }}>
            {image ? (
              <img
                src={image}
                alt={client}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 200ms ease',
                }}
                className="case-card-img"
              />
            ) : (
              <div style={{
                position: 'absolute', inset: 0,
                backgroundColor: '#F2F2F2',
              }} />
            )}
            {placeholder && (
              <div style={{
                position: 'absolute', top: 16, right: 16,
                backgroundColor: '#000000',
                padding: '4px 10px',
              }}>
                <span style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 9, fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.18em',
                  color: '#A100FF',
                }}>
                  Coming soon
                </span>
              </div>
            )}
          </div>

          {/* Content bottom */}
          <div style={{ padding: '28px 28px 24px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
            {category && (
              <p style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11, fontWeight: 600,
                textTransform: 'uppercase', letterSpacing: '0.18em',
                color: '#A100FF',
              }}>
                {category}
              </p>
            )}

            {statNumber && (
              <p
                className="stat-resolve"
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: 'clamp(40px, 6vw, 64px)',
                  fontWeight: 700,
                  color: '#000000',
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                }}
              >
                {statNumber}
              </p>
            )}

            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11, fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.18em',
              color: '#BBBBBB',
            }}>
              {client}
            </p>

            <h3 style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(18px, 2vw, 24px)',
              fontWeight: 700, color: '#000000',
              lineHeight: 1.15, letterSpacing: '-0.02em',
              flex: 1,
            }}>
              {result}
            </h3>

            <span style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 13, fontWeight: 600, color: '#A100FF',
              letterSpacing: '0.01em',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              {placeholder ? 'Request a briefing' : 'Read the full story'} →
            </span>
          </div>
        </div>
      </Link>
    )
  }

  // index / case-studies page variant — full card with description
  return (
    <Link href={href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div
        className="case-card"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E8E8E8',
          padding: '40px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          cursor: 'pointer',
        }}
      >
        {category && (
          <p style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 11, fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.18em',
            color: '#A100FF', marginBottom: -2,
          }}>
            {category}
          </p>
        )}

        {statNumber && (
          <p
            className="stat-resolve"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(48px, 6vw, 80px)',
              fontWeight: 700, color: '#000000',
              lineHeight: 1, letterSpacing: '-0.04em', marginBottom: 4,
            }}
          >
            {statNumber}
          </p>
        )}

        <p style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 11, fontWeight: 600,
          textTransform: 'uppercase', letterSpacing: '0.18em', color: '#BBBBBB',
        }}>
          {client}
        </p>

        <h3 style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 'clamp(24px, 2.8vw, 32px)',
          fontWeight: 700, color: '#000000',
          lineHeight: 1.15, letterSpacing: '-0.02em',
        }}>
          {result}
        </h3>

        <p style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 14, color: '#888888', fontStyle: 'italic',
        }}>
          {subtitle}
        </p>

        <p style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 15, lineHeight: 1.6, color: '#5A5A5A', flex: 1,
        }}>
          {description}
        </p>

        <span style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 13, fontWeight: 600, color: '#A100FF',
          letterSpacing: '0.01em',
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          Read the full story →
        </span>
      </div>
    </Link>
  )
}
