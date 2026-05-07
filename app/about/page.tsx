import type { Metadata } from 'next'
import AnimatedEntry from '@/components/AnimatedEntry'
import { ABOUT } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About, FRST',
  description: 'A consulting practice and an engineering lab. One team.',
}

const EYEBROW: React.CSSProperties = {
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.18em',
  marginBottom: 20,
}

export default function AboutPage() {
  const { hero, frame, founders, principles, closingQuote } = ABOUT

  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
      <section
        className="hero-bg"
        style={{
          minHeight: '56vh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '120px 24px 80px',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}>
          <h1
            className="hero-item hero-item-0"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(44px, 7.5vw, 88px)',
              fontWeight: 700,
              lineHeight: 1.0,
              color: '#FFFFFF',
              letterSpacing: '-0.025em',
              maxWidth: 720,
              marginBottom: 24,
              whiteSpace: 'pre-line',
            }}
          >
            {hero.headline}
          </h1>
          <p
            className="hero-item hero-item-1"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'rgba(255,255,255,0.45)',
              maxWidth: '55ch',
            }}
          >
            {hero.subhead}
          </p>
        </div>
      </section>

      {/* ── THE FRAME ────────────────────────────────── */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)',
            gap: '0 80px',
            alignItems: 'start',
          }}>
            <AnimatedEntry>
              <p style={{ ...EYEBROW, color: '#AAAAAA', paddingTop: 4 }}>THE FRAME</p>
            </AnimatedEntry>
            <AnimatedEntry delay={100}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {frame.map((p, i) => (
                  <p key={i} style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: '#333333',
                    maxWidth: '65ch',
                  }}>
                    {p}
                  </p>
                ))}
              </div>
            </AnimatedEntry>
          </div>
        </div>
      </section>

      {/* ── FOUNDERS ─────────────────────────────────── */}
      <section style={{ backgroundColor: '#F2F2F2', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: '#AAAAAA', marginBottom: 52 }}>THE FOUNDERS</p>
          </AnimatedEntry>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px 24px',
          }}>
            {founders.map((f, i) => (
              <AnimatedEntry key={f.initials} delay={i * 120}>
                <div style={{
                  backgroundColor: '#FFFFFF',
                  padding: '40px',
                  borderTop: '3px solid #000000',
                  height: '100%',
                }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    backgroundColor: '#000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 28,
                  }}>
                    <span style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 12,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      letterSpacing: '0.05em',
                    }}>
                      {f.initials}
                    </span>
                  </div>

                  <p style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: 'clamp(20px, 2.2vw, 26px)',
                    fontWeight: 700,
                    color: '#000000',
                    letterSpacing: '-0.02em',
                    marginBottom: 8,
                    lineHeight: 1.1,
                  }}>
                    {f.name}
                  </p>

                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.18em',
                    color: '#A100FF',
                    marginBottom: 28,
                  }}>
                    {f.role}
                  </p>

                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 15,
                    lineHeight: 1.75,
                    color: '#5A5A5A',
                    maxWidth: '60ch',
                  }}>
                    {f.bio}
                  </p>
                </div>
              </AnimatedEntry>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES ───────────────────────────────── */}
      <section id="principles" style={{ backgroundColor: '#000000', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.2)', marginBottom: 52 }}>
              OUR PRINCIPLES
            </p>
          </AnimatedEntry>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '0 24px',
            marginBottom: 80,
          }}>
            {principles.map((p, i) => (
              <AnimatedEntry key={p.number} delay={i * 80}>
                <div style={{ padding: '36px 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.2)',
                    letterSpacing: '0.18em',
                    marginBottom: 20,
                    textTransform: 'uppercase',
                  }}>
                    {p.number}
                  </p>
                  <p style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: 'clamp(18px, 2vw, 24px)',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                    marginBottom: 14,
                  }}>
                    {p.headline}
                  </p>
                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: 'rgba(255,255,255,0.4)',
                    maxWidth: '50ch',
                  }}>
                    {p.body}
                  </p>
                </div>
              </AnimatedEntry>
            ))}
          </div>

          <AnimatedEntry>
            <p style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontSize: 'clamp(24px, 3vw, 40px)',
              fontWeight: 700,
              color: '#A100FF',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 32,
            }}>
              Raheel sells the decision. Usman builds what gets delivered.
            </p>
            <p style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 400,
              color: '#FFFFFF',
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              borderLeft: '3px solid #A100FF',
              paddingLeft: 28,
            }}>
              {closingQuote}
            </p>
          </AnimatedEntry>
        </div>
      </section>
    </>
  )
}
