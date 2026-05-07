import type { Metadata } from 'next'
import { CASE_STUDIES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Riphah International University, FRST',
  description:
    'PKR 100M committed. Two-day Future Foresight workshop with senior leadership.',
}

export default function RiphahPage() {
  const cs = CASE_STUDIES.riphah

  return <CaseStudyLayout cs={cs} />
}

function CaseStudyLayout({ cs }: { cs: typeof CASE_STUDIES.riphah }) {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          backgroundColor: '#081A2E',
          minHeight: '40vh',
          display: 'flex',
          alignItems: 'flex-end',
          paddingBottom: 64,
          paddingTop: 100,
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', width: '100%' }}>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'rgba(245,241,232,0.5)',
              marginBottom: 24,
            }}
          >
            {cs.hero.eyebrow}
          </p>
          <div style={{ width: 4, height: 40, backgroundColor: '#C5E858', marginBottom: 24 }} />
          <h1
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontWeight: 700,
              lineHeight: 1.05,
              color: '#F5F1E8',
              letterSpacing: '-0.02em',
              maxWidth: 800,
              marginBottom: 16,
            }}
          >
            {cs.hero.headline}
          </h1>
          <p
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(16px, 1.5vw, 20px)',
              color: 'rgba(245,241,232,0.7)',
              maxWidth: 600,
            }}
          >
            {cs.hero.subhead}
          </p>
        </div>
      </section>

      {/* Situation */}
      <section style={{ backgroundColor: '#F5F1E8', padding: '96px 24px', borderTop: '1px solid #D9D6CC' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ maxWidth: 760 }}>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#8A8A8A',
                marginBottom: 24,
              }}
            >
              THE SITUATION
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {cs.situation.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 17,
                    lineHeight: 1.7,
                    color: '#3A3A3A',
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What we did */}
      <section style={{ backgroundColor: '#EDE7D6', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#8A8A8A',
              marginBottom: 40,
            }}
          >
            WHAT WE DID
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {cs.whatWeDid.map((item, i) => (
              <div
                key={item.step}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 1fr',
                  gap: 24,
                  paddingBottom: 32,
                  marginBottom: i < cs.whatWeDid.length - 1 ? 0 : 0,
                  borderBottom: i < cs.whatWeDid.length - 1 ? '1px solid #D9D6CC' : 'none',
                  paddingTop: i > 0 ? 32 : 0,
                }}
              >
                <span
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#C5E858',
                  }}
                >
                  {item.step}
                </span>
                <div>
                  <p
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#1A1A1A',
                      marginBottom: 8,
                    }}
                  >
                    {item.label}
                  </p>
                  <p
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 16,
                      lineHeight: 1.6,
                      color: '#3A3A3A',
                    }}
                  >
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section style={{ backgroundColor: '#081A2E', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'rgba(245,241,232,0.4)',
              marginBottom: 40,
            }}
          >
            {cs.outcome.eyebrow}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 32,
              marginBottom: 40,
            }}
          >
            {cs.outcome.numbers.map((n) => (
              <div key={n.label}>
                <p
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 'clamp(40px, 5vw, 64px)',
                    fontWeight: 700,
                    color: '#C5E858',
                    lineHeight: 1.1,
                    marginBottom: 6,
                  }}
                >
                  {n.value}
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 14,
                    color: 'rgba(245,241,232,0.6)',
                  }}
                >
                  {n.label}
                </p>
              </div>
            ))}
          </div>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              lineHeight: 1.6,
              color: 'rgba(245,241,232,0.7)',
              maxWidth: 640,
            }}
          >
            {cs.outcome.detail}
          </p>
        </div>
      </section>

      {/* What it proves */}
      <section style={{ backgroundColor: '#F5F1E8', padding: '96px 24px', borderTop: '1px solid #D9D6CC' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ maxWidth: 760 }}>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#8A8A8A',
                marginBottom: 24,
              }}
            >
              WHAT IT PROVES
            </p>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 17,
                lineHeight: 1.7,
                color: '#3A3A3A',
              }}
            >
              {cs.whatItProves}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
