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
        className="hero-bg"
        style={{ minHeight: '52vh', display: 'flex', alignItems: 'flex-end', padding: '120px 24px 80px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}>
          <p
            className="hero-item hero-item-0"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11, fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.18em',
              color: 'rgba(255,255,255,0.3)', marginBottom: 20,
            }}
          >
            {cs.hero.eyebrow}
          </p>
          <div
            className="hero-item hero-item-1"
            style={{ width: 4, height: 40, backgroundColor: '#A100FF', marginBottom: 24 }}
          />
          <h1
            className="hero-item hero-item-2"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(44px, 7.5vw, 88px)',
              fontWeight: 700, lineHeight: 1.0,
              color: '#FFFFFF', letterSpacing: '-0.025em',
              maxWidth: 860, marginBottom: 20,
            }}
          >
            {cs.hero.headline}
          </h1>
          <p
            className="hero-item hero-item-3"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontSize: 'clamp(18px, 1.8vw, 24px)',
              color: 'rgba(255,255,255,0.55)', maxWidth: '60ch',
            }}
          >
            {cs.hero.subhead}
          </p>
        </div>
      </section>

      {/* Situation */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '96px 24px', borderTop: '1px solid #E4E4E4' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ maxWidth: 760 }}>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#AAAAAA',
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
                    color: '#5A5A5A',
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
      <section style={{ backgroundColor: '#F2F2F2', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#AAAAAA',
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
                  borderBottom: i < cs.whatWeDid.length - 1 ? '1px solid #E4E4E4' : 'none',
                  paddingTop: i > 0 ? 32 : 0,
                }}
              >
                <span
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#A100FF',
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
                      color: '#000000',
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
                      color: '#5A5A5A',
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
      <section style={{ backgroundColor: '#000000', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'rgba(255,255,255,0.3)',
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
                    color: '#A100FF',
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
                    color: 'rgba(255,255,255,0.5)',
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
              color: 'rgba(255,255,255,0.7)',
              maxWidth: 640,
            }}
          >
            {cs.outcome.detail}
          </p>
        </div>
      </section>

      {/* What it proves */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '96px 24px', borderTop: '1px solid #E4E4E4' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ maxWidth: 760 }}>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#AAAAAA',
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
                color: '#5A5A5A',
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
