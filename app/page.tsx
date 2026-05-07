import type { Metadata } from 'next'
import Link from 'next/link'
import ServiceCard from '@/components/ServiceCard'
import CaseStudyCard from '@/components/CaseStudyCard'
import CtaBand from '@/components/CtaBand'
import AnimatedEntry from '@/components/AnimatedEntry'
import TrustedByTicker from '@/components/TrustedByTicker'
import { HOME } from '@/lib/content'

export const metadata: Metadata = {
  title: 'FRST — Strategy before AI',
  description: 'We work with institutions to decide where AI takes the organisation, before they spend on tools.',
}

const ACCENT_PURPLE = '#A100FF'

// Shared typography tokens
const EYEBROW: React.CSSProperties = {
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.18em',
  marginBottom: 20,
}

const SECTION_H2: React.CSSProperties = {
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: 'clamp(36px, 5.5vw, 64px)',
  fontWeight: 700,
  lineHeight: 1.05,
  letterSpacing: '-0.025em',
  marginBottom: 64,
}

export default function HomePage() {
  const { hero, shift, services, lab, engagements, insightBand, notForUs, closingBand } = HOME

  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
      <section
        className="hero-bg"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '140px 24px 96px',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}>

          <h1
            className="hero-item hero-item-0"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(56px, 10vw, 120px)',
              fontWeight: 700,
              lineHeight: 0.95,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              maxWidth: 900,
              marginBottom: 36,
              whiteSpace: 'pre-line',
            }}
          >
            {hero.headline}
          </h1>

          <p
            className="hero-item hero-item-1"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(20px, 2.2vw, 28px)',
              fontStyle: 'italic',
              fontWeight: 400,
              lineHeight: 1.3,
              color: 'rgba(255,255,255,0.65)',
              maxWidth: 600,
              marginBottom: 28,
            }}
          >
            {hero.subhead}
          </p>

          <p
            className="hero-item hero-item-2"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 400,
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: '65ch',
              marginBottom: 52,
            }}
          >
            {hero.body}
          </p>

          <div
            className="hero-item hero-item-3"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}
          >
            <Link
              href={hero.ctaPrimary.href}
              className="cta-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                backgroundColor: '#A100FF',
                color: '#FFFFFF',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                padding: '15px 30px',
                textDecoration: 'none',
                letterSpacing: '0.01em',
              }}
            >
              {hero.ctaPrimary.label}
              <span className="cta-arrow" style={{ marginLeft: 10 }}>→</span>
            </Link>
            <a
              href={hero.ctaSecondary.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 500,
                color: 'rgba(255,255,255,0.4)',
                textDecoration: 'none',
                letterSpacing: '0.01em',
              }}
            >
              {hero.ctaSecondary.label} →
            </a>
          </div>
        </div>
      </section>

      {/* ── THE SHIFT ────────────────────────────────── */}
      <section style={{ backgroundColor: '#000000', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginBottom: 80 }} />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
              gap: '0 80px',
              alignItems: 'start',
            }}
          >
            {/* Left: headline + tiles */}
            <AnimatedEntry>
              <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.25)' }}>
                {shift.eyebrow}
              </p>
              <h2 style={{ ...SECTION_H2, color: '#FFFFFF', marginBottom: 52, whiteSpace: 'pre-line' }}>
                {shift.headline}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {shift.tiles.map((tile) => (
                  <Link key={tile.number} href={tile.href} style={{ textDecoration: 'none' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 20,
                        padding: '20px 0',
                        borderTop: '1px solid rgba(255,255,255,0.08)',
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontSize: 11,
                        fontWeight: 600,
                        color: 'rgba(255,255,255,0.2)',
                        letterSpacing: '0.12em',
                        minWidth: 28,
                      }}>
                        {tile.number}
                      </span>
                      <span style={{
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontSize: 15,
                        fontWeight: 500,
                        color: 'rgba(255,255,255,0.65)',
                        flex: 1,
                        letterSpacing: '0.01em',
                      }}>
                        {tile.label}
                      </span>
                      <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 14 }}>→</span>
                    </div>
                  </Link>
                ))}
              </div>
            </AnimatedEntry>

            {/* Right: 3 paragraphs */}
            <AnimatedEntry delay={120}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 60 }}>
                {shift.paragraphs.map((para, i) => (
                  <p key={i} style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 16,
                    lineHeight: 1.65,
                    color: 'rgba(255,255,255,0.5)',
                    maxWidth: '55ch',
                  }}>
                    {para}
                  </p>
                ))}
              </div>
            </AnimatedEntry>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────── */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>

          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: '#AAAAAA' }}>{services.eyebrow}</p>
            <h2 style={{ ...SECTION_H2, color: '#000000' }}>{services.headline}</h2>
          </AnimatedEntry>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px 24px',
          }}>
            {services.items.map((item, i) => (
              <AnimatedEntry key={item.number} delay={i * 100}>
                <ServiceCard {...item} />
              </AnimatedEntry>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERNAL LAB ─────────────────────────────── */}
      <section style={{ backgroundColor: '#0D0D0D', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>

          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.2)' }}>{lab.eyebrow}</p>
            <h2 style={{ ...SECTION_H2, color: '#FFFFFF', marginBottom: 12 }}>{lab.headline}</h2>
            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              color: 'rgba(255,255,255,0.4)',
              marginBottom: 64,
              letterSpacing: '0.01em',
            }}>
              {lab.subhead}
            </p>
          </AnimatedEntry>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '32px 24px',
            marginBottom: 52,
          }}>
            {lab.items.map((item, i) => (
              <AnimatedEntry key={item.name} delay={i * 80}>
                <div style={{
                  backgroundColor: '#161616',
                  padding: '32px',
                  borderTop: '2px solid #A100FF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}>
                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 11, fontWeight: 600,
                    color: '#A100FF', letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                  }}>
                    LIVE
                  </p>
                  <h3 style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: 'clamp(20px, 2.2vw, 26px)',
                    fontWeight: 700, color: '#FFFFFF',
                    lineHeight: 1.15, letterSpacing: '-0.02em',
                    flex: 1,
                  }}>
                    {item.name}
                  </h3>
                  <span style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 13, fontWeight: 600,
                    color: 'rgba(255,255,255,0.3)',
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                  }}>
                    Learn more →
                  </span>
                </div>
              </AnimatedEntry>
            ))}
          </div>

          <AnimatedEntry>
            <Link
              href={lab.cta.href}
              className="cta-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                backgroundColor: 'transparent',
                color: '#FFFFFF',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                padding: '13px 26px',
                textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.2)',
                letterSpacing: '0.01em',
              }}
            >
              {lab.cta.label}
              <span className="cta-arrow" style={{ marginLeft: 10 }}>→</span>
            </Link>
          </AnimatedEntry>
        </div>
      </section>

      {/* ── ENGAGEMENTS ──────────────────────────────── */}
      <section style={{ backgroundColor: '#F2F2F2', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>

          <AnimatedEntry style={{ marginBottom: 0 }}>
            <p style={{ ...EYEBROW, color: '#AAAAAA' }}>{engagements.eyebrow}</p>
            <h2 style={{ ...SECTION_H2, color: '#000000', whiteSpace: 'pre-line' }}>
              {engagements.headline}
            </h2>
          </AnimatedEntry>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px 24px',
            marginBottom: 64,
          }}>
            {engagements.items.map((item, i) => (
              <AnimatedEntry key={i} delay={i * 80} style={{ height: '100%' }}>
                <CaseStudyCard
                  category={item.category}
                  client={item.client}
                  result={item.result}
                  subtitle={item.subtitle}
                  description={item.description}
                  href={item.href}
                  statNumber={item.statNumber}
                  image={item.image}
                  placeholder={item.placeholder}
                  variant="home"
                />
              </AnimatedEntry>
            ))}
          </div>

          <TrustedByTicker />
        </div>
      </section>

      {/* ── INSIGHT BAND ─────────────────────────────── */}
      <section style={{ backgroundColor: '#000000', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontStyle: 'italic',
                fontSize: 'clamp(48px, 8vw, 96px)',
                fontWeight: 400,
                color: '#FFFFFF',
                lineHeight: 1.0,
                letterSpacing: '-0.025em',
                maxWidth: 800,
                marginBottom: 32,
                whiteSpace: 'pre-line',
              }}
            >
              {insightBand.quote}
            </p>
            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.4)',
              maxWidth: '55ch',
              marginBottom: 36,
            }}>
              {insightBand.body}
            </p>
            <Link
              href={insightBand.cta.href}
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                color: ACCENT_PURPLE,
                textDecoration: 'none',
                letterSpacing: '0.01em',
              }}
            >
              {insightBand.cta.label} →
            </Link>
          </AnimatedEntry>
        </div>
      </section>

      {/* ── NOT FOR US ───────────────────────────────── */}
      <section style={{ backgroundColor: '#F8F8F8', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: '#CCCCCC' }}>{notForUs.eyebrow}</p>
            <h2 style={{ ...SECTION_H2, color: '#000000', maxWidth: 700, whiteSpace: 'pre-line' }}>
              {notForUs.headline}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, maxWidth: 640 }}>
              {notForUs.reasons.map((reason, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: 24,
                  padding: '24px 0',
                  borderTop: '1px solid #E4E4E4',
                }}>
                  <span style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#CCCCCC',
                    letterSpacing: '0.12em',
                    minWidth: 24,
                    paddingTop: 3,
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 16,
                    lineHeight: 1.6,
                    color: '#555555',
                    maxWidth: '55ch',
                  }}>
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedEntry>
        </div>
      </section>

      {/* ── CLOSING CTA ──────────────────────────────── */}
      <CtaBand {...closingBand} />
    </>
  )
}
