import type { Metadata } from 'next'
import Link from 'next/link'
import AnimatedEntry from '@/components/AnimatedEntry'
import { WHATSAPP_URL } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'The Lab, FRST',
  description: 'The internal engineering lab at FRST. We build what we deliver.',
}

const ACCENT_PURPLE = '#A100FF'

const EYEBROW: React.CSSProperties = {
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.18em',
  marginBottom: 20,
}

const AGENTS = [
  {
    name: 'SARAH',
    full: 'Strategic AI Research & Advisory Hub',
    status: 'RUNNING',
    description:
      'SARAH is our internal intelligence layer. She monitors sector developments, synthesises research into client-ready briefings, and flags strategic signals before they become common knowledge. Every client engagement starts with a SARAH brief.',
  },
  {
    name: 'JANE',
    full: 'Junior AI Navigator for Education',
    status: 'PILOTING',
    description:
      'JANE is a learning-companion agent built for the university context. Piloted inside Riphah International University with 7 campuses in scope. She answers student queries, guides resource discovery, and surfaces learning gaps to faculty in real time.',
  },
  {
    name: 'ZOYA',
    full: 'AI Facilitation Guide',
    status: 'RUNNING',
    description:
      'ZOYA runs before, during, and after our training days. Pre-session: participant diagnostics and agenda calibration. Live: real-time prompt support and example generation. Post-session: follow-up nudges and adoption tracking.',
  },
  {
    name: 'THE STACK',
    full: 'Internal Toolchain',
    status: 'LIVE',
    description:
      'The Stack is the infrastructure underneath SARAH, JANE, and ZOYA: prompt libraries, evaluation frameworks, deployment templates, and the integration layer that connects them to client systems. Open to clients as part of AI Solutions engagements.',
  },
]

const HOW_WE_BUILD = [
  {
    number: '01',
    headline: 'We use it ourselves first.',
    body: 'Nothing goes to a client that has not run inside our own practice. SARAH has been briefing our team for months. ZOYA ran our last 12 facilitation days before we offered her to anyone else.',
  },
  {
    number: '02',
    headline: 'We build for the human, not the demo.',
    body: 'Most AI demos are optimised for the pitch room. Our systems are optimised for the person sitting in the workshop, the student at 11pm, the manager trying to close a brief on Friday afternoon.',
  },
  {
    number: '03',
    headline: 'We hand over and stay.',
    body: 'Every system we build includes full documentation, a training session for internal owners, and a 90-day support window. We are done when the client is running it without us.',
  },
]

export default function LabPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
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
            style={{ ...EYEBROW, color: 'rgba(255,255,255,0.2)' }}
          >
            THE INTERNAL LAB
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
              maxWidth: 800,
              marginBottom: 28,
            }}
          >
            We build what we deliver.
          </h1>
          <p
            className="hero-item hero-item-2"
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(18px, 2vw, 24px)',
              fontStyle: 'italic',
              fontWeight: 400,
              lineHeight: 1.4,
              color: ACCENT_PURPLE,
              maxWidth: 520,
            }}
          >
            Most consultancies stop at the deck. We ship the system.
          </p>
        </div>
      </section>

      {/* ── PREMISE ──────────────────────────────────── */}
      <section style={{ backgroundColor: '#000000', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginBottom: 72 }} />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)',
            gap: '0 80px',
            alignItems: 'start',
          }}>
            <AnimatedEntry>
              <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.2)', paddingTop: 4 }}>
                THE PREMISE
              </p>
            </AnimatedEntry>
            <AnimatedEntry delay={100}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {[
                  'The lab is not a portfolio page. It is the engineering half of FRST, running in parallel with the consulting practice. Usman runs it. Every system here is live, tested, and either deployed in a client context or running inside our own operations.',
                  'When a client commissions AI Solutions from FRST, they are not getting a prototype. They are getting a version of something we have already operated. That is the point.',
                ].map((p, i) => (
                  <p key={i} style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: 'rgba(255,255,255,0.5)',
                    maxWidth: '55ch',
                  }}>
                    {p}
                  </p>
                ))}
              </div>
            </AnimatedEntry>
          </div>
        </div>
      </section>

      {/* ── AGENT SYSTEMS ────────────────────────────── */}
      <section style={{ backgroundColor: '#0D0D0D', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: 'rgba(255,255,255,0.2)', marginBottom: 52 }}>
              AGENT SYSTEMS
            </p>
          </AnimatedEntry>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {AGENTS.map((agent, i) => (
              <AnimatedEntry key={agent.name} delay={i * 60}>
                <div style={{
                  backgroundColor: '#161616',
                  padding: '40px 36px',
                  display: 'grid',
                  gridTemplateColumns: '220px minmax(0,1fr)',
                  gap: '0 64px',
                  alignItems: 'start',
                }}>
                  <div>
                    <p style={{
                      fontFamily: 'Georgia, "Times New Roman", serif',
                      fontSize: 'clamp(20px, 2vw, 28px)',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      letterSpacing: '-0.02em',
                      marginBottom: 6,
                      lineHeight: 1.1,
                    }}>
                      {agent.name}
                    </p>
                    <p style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 12,
                      color: 'rgba(255,255,255,0.3)',
                      lineHeight: 1.4,
                      marginBottom: 16,
                    }}>
                      {agent.full}
                    </p>
                    <span style={{
                      display: 'inline-block',
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 9,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.18em',
                      color: ACCENT_PURPLE,
                      border: `1px solid ${ACCENT_PURPLE}`,
                      padding: '3px 8px',
                    }}>
                      {agent.status}
                    </span>
                  </div>
                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 15,
                    lineHeight: 1.7,
                    color: 'rgba(255,255,255,0.4)',
                    maxWidth: '60ch',
                    paddingTop: 4,
                  }}>
                    {agent.description}
                  </p>
                </div>
              </AnimatedEntry>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE BUILD ─────────────────────────────── */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: '#AAAAAA' }}>HOW WE BUILD</p>
            <h2 style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(36px, 5.5vw, 64px)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: '#000000',
              marginBottom: 64,
            }}>
              Three principles.
            </h2>
          </AnimatedEntry>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '0 24px',
          }}>
            {HOW_WE_BUILD.map((item, i) => (
              <AnimatedEntry key={item.number} delay={i * 100}>
                <div style={{ padding: '32px 0', borderTop: '1px solid #E8E8E8' }}>
                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#CCCCCC',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    marginBottom: 20,
                  }}>
                    {item.number}
                  </p>
                  <p style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: 'clamp(18px, 2vw, 24px)',
                    fontWeight: 700,
                    color: '#000000',
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                    marginBottom: 14,
                  }}>
                    {item.headline}
                  </p>
                  <p style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: '#5A5A5A',
                    maxWidth: '52ch',
                  }}>
                    {item.body}
                  </p>
                </div>
              </AnimatedEntry>
            ))}
          </div>
        </div>
      </section>

      {/* ── USMAN CARD ───────────────────────────────── */}
      <section style={{ backgroundColor: '#F2F2F2', padding: '120px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p style={{ ...EYEBROW, color: '#AAAAAA', marginBottom: 40 }}>THE ENGINEER</p>
            <div style={{
              backgroundColor: '#FFFFFF',
              padding: '40px',
              borderTop: '3px solid #000000',
              maxWidth: 680,
            }}>
              <div style={{
                width: 48, height: 48, backgroundColor: '#000000',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 28,
              }}>
                <span style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 12, fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.05em',
                }}>UZ</span>
              </div>
              <p style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: 'clamp(20px, 2.2vw, 26px)',
                fontWeight: 700, color: '#000000',
                letterSpacing: '-0.02em', marginBottom: 8, lineHeight: 1.1,
              }}>
                Usman Zahid
              </p>
              <p style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11, fontWeight: 600,
                textTransform: 'uppercase', letterSpacing: '0.18em',
                color: '#A100FF', marginBottom: 28,
              }}>
                COO · AI LAB & ENGINEERING
              </p>
              <p style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 15, lineHeight: 1.75, color: '#5A5A5A', maxWidth: '60ch',
              }}>
                Usman runs the lab. He builds what FRST delivers. SARAH, JANE, and ZOYA are not concept slides -- they are systems in production, running on real client data, already tested on real facilitation days. 19 years of certified behavioural design practice across IOM, FAO, UNFPA, and World Bank, now applied to how AI agents should actually behave inside institutions.
              </p>
            </div>
          </AnimatedEntry>
        </div>
      </section>

      {/* ── CLOSING CTA ──────────────────────────────── */}
      <section style={{ backgroundColor: '#000000', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <AnimatedEntry>
            <p style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontSize: 'clamp(20px, 2.5vw, 32px)',
              fontWeight: 400,
              color: '#A100FF',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 24,
            }}>
              We do not show slides about agents. We show the agents.
            </p>
            <h2 style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 700, color: '#FFFFFF',
              lineHeight: 1.05, letterSpacing: '-0.025em',
              maxWidth: 640, marginBottom: 20,
            }}>
              Want the system, not just the strategy?
            </h2>
            <p style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16, lineHeight: 1.6,
              color: 'rgba(255,255,255,0.4)',
              maxWidth: '55ch', marginBottom: 40,
            }}>
              AI Solutions engagements include strategy, build, and 90-day embedded support. We take on a small number each quarter.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn"
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  backgroundColor: '#A100FF', color: '#FFFFFF',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 14, fontWeight: 600, padding: '14px 28px', textDecoration: 'none',
                }}
              >
                Start the conversation
                <span className="cta-arrow" style={{ marginLeft: 10 }}>→</span>
              </a>
              <Link href="/services" style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14, color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
              }}>
                See all services →
              </Link>
            </div>
          </AnimatedEntry>
        </div>
      </section>
    </>
  )
}
