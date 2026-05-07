import type { Metadata } from 'next'
import HeroBand from '@/components/HeroBand'
import HierarchyDiagram from '@/components/HierarchyDiagram'
import { SERVICES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services, FRST',
  description:
    'Three services. One sequence. Foresight & AI Strategy, AI Trainings + Digital Programme, and AI Solutions.',
}

export default function ServicesPage() {
  const { hero, foresight, training, solutions } = SERVICES

  return (
    <>
      <HeroBand
        eyebrow={hero.eyebrow}
        headline={hero.headline}
        subhead={hero.subhead}
        size="medium"
      />

      {/* Service 01: Foresight */}
      <section id="foresight" style={{ backgroundColor: '#F5F1E8', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ position: 'relative', paddingTop: 96, marginBottom: 48 }}>
            <p
              className="float-ghost"
              style={{
                position: 'absolute',
                top: -20,
                left: 0,
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(96px, 13vw, 200px)',
                fontWeight: 400,
                color: '#C5E858',
                lineHeight: 0.9,
                opacity: 0.85,
                zIndex: 0,
                margin: 0,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              {foresight.number}
            </p>
            <h2
              style={{
                position: 'relative',
                zIndex: 1,
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(28px, 3vw, 44px)',
                fontWeight: 700,
                color: '#1A1A1A',
                lineHeight: 1.1,
              }}
            >
              {foresight.title}
            </h2>
          </div>

          {/* Phase 1 */}
          <div style={{ marginBottom: 64 }}>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#8A8A8A',
                marginBottom: 8,
              }}
            >
              {foresight.phase1.title}
            </p>
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontSize: 15,
                color: '#5A5A5A',
                marginBottom: 32,
              }}
            >
              {foresight.phase1.subtitle}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 32,
              }}
            >
              {[foresight.phase1.day1, foresight.phase1.day2].map((day) => (
                <div key={day.label} style={{ border: '1px solid #D9D6CC', padding: 32 }}>
                  <p
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#1A1A1A',
                      marginBottom: 16,
                    }}
                  >
                    {day.label}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {day.bullets.map((b, i) => (
                      <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <span style={{ color: '#C5E858', fontWeight: 700, flexShrink: 0, marginTop: 2 }}>
                          +
                        </span>
                        <span
                          style={{
                            fontFamily: 'Inter, system-ui, sans-serif',
                            fontSize: 15,
                            lineHeight: 1.6,
                            color: '#3A3A3A',
                          }}
                        >
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Phase 2 */}
          <div style={{ marginBottom: 48 }}>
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
              {foresight.phase2.title}
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 24,
              }}
            >
              {foresight.phase2.blocks.map((block) => (
                <div key={block.label} style={{ border: '1px solid #D9D6CC', padding: 32 }}>
                  <p
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#1A1A1A',
                      marginBottom: 16,
                    }}
                  >
                    {block.label}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {block.bullets.map((b, i) => (
                      <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <span style={{ color: '#C5E858', fontWeight: 700, flexShrink: 0, marginTop: 2 }}>+</span>
                        <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, lineHeight: 1.6, color: '#3A3A3A' }}>
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <OutcomeBar outcome={foresight.outcome} />
        </div>
      </section>

      {/* Service 02: Training */}
      <section id="training" style={{ backgroundColor: '#EDE7D6', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ position: 'relative', paddingTop: 96, marginBottom: 48 }}>
            <p
              className="float-ghost"
              style={{
                position: 'absolute',
                top: -20,
                left: 0,
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(96px, 13vw, 200px)',
                fontWeight: 400,
                color: '#C5E858',
                lineHeight: 0.9,
                opacity: 0.85,
                zIndex: 0,
                margin: 0,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              {training.number}
            </p>
            <h2
              style={{
                position: 'relative',
                zIndex: 1,
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(28px, 3vw, 44px)',
                fontWeight: 700,
                color: '#1A1A1A',
                lineHeight: 1.1,
              }}
            >
              {training.title}
            </h2>
          </div>

          {/* Workshop sessions */}
          <div style={{ marginBottom: 64 }}>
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
              {training.workshop.title}
            </p>
            <div style={{ border: '1px solid #D9D6CC', overflow: 'hidden' }}>
              {training.workshop.sessions.map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 24,
                    padding: '16px 24px',
                    borderBottom: i < training.workshop.sessions.length - 1 ? '1px solid #D9D6CC' : 'none',
                    backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(245,241,232,0.5)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#8A8A8A',
                      width: 48,
                      flexShrink: 0,
                    }}
                  >
                    {s.time}
                  </span>
                  <span
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 15,
                      color: '#1A1A1A',
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 35-day programme */}
          <div style={{ marginBottom: 64 }}>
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
              {training.programme.title}
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 16,
              }}
            >
              {training.programme.weeks.map((week) => (
                <div key={week.week} style={{ border: '1px solid #D9D6CC', padding: 24 }}>
                  <p
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: '#8A8A8A',
                      marginBottom: 4,
                    }}
                  >
                    {week.week}
                  </p>
                  <p
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#1A1A1A',
                      marginBottom: 16,
                    }}
                  >
                    {week.label}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {week.bullets.map((b, i) => (
                      <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                        <span style={{ color: '#C5E858', fontWeight: 700, flexShrink: 0, marginTop: 2 }}>+</span>
                        <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, lineHeight: 1.6, color: '#3A3A3A' }}>
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Cohort tracks */}
          <div style={{ marginBottom: 48 }}>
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
              {training.cohorts.title}
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 24,
              }}
            >
              {training.cohorts.tracks.map((track) => (
                <div key={track.label} style={{ border: '1px solid #D9D6CC', padding: 32 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#C5E858', marginBottom: 12 }} />
                  <p
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#1A1A1A',
                      marginBottom: 16,
                    }}
                  >
                    {track.label}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {track.outcomes.map((o, i) => (
                      <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <span style={{ color: '#C5E858', fontWeight: 700, flexShrink: 0, marginTop: 2 }}>+</span>
                        <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, lineHeight: 1.6, color: '#3A3A3A' }}>
                          {o}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <OutcomeBar outcome={training.outcome} />
        </div>
      </section>

      {/* Service 03: Solutions */}
      <section id="solutions" style={{ backgroundColor: '#F5F1E8', padding: '96px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ position: 'relative', paddingTop: 96, marginBottom: 40 }}>
            <p
              className="float-ghost"
              style={{
                position: 'absolute',
                top: -20,
                left: 0,
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(96px, 13vw, 200px)',
                fontWeight: 400,
                color: '#C5E858',
                lineHeight: 0.9,
                opacity: 0.85,
                zIndex: 0,
                margin: 0,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              {solutions.number}
            </p>
            <h2
              style={{
                position: 'relative',
                zIndex: 1,
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(28px, 3vw, 44px)',
                fontWeight: 700,
                color: '#1A1A1A',
                lineHeight: 1.1,
              }}
            >
              {solutions.title}
            </h2>
          </div>

          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 17,
              lineHeight: 1.7,
              color: '#3A3A3A',
              maxWidth: 700,
              marginBottom: 48,
            }}
          >
            {solutions.agentIntro}
          </p>

          <div style={{ marginBottom: 64 }}>
            <HierarchyDiagram />
          </div>

          <div style={{ marginBottom: 48 }}>
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: 22,
                fontWeight: 700,
                color: '#1A1A1A',
                marginBottom: 32,
              }}
            >
              Beyond Sarah and Jane
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 24,
              }}
            >
              {solutions.categories.map((cat) => (
                <div key={cat.title} style={{ border: '1px solid #D9D6CC', padding: 32 }}>
                  <h3
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#1A1A1A',
                      marginBottom: 12,
                    }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 15,
                      lineHeight: 1.6,
                      color: '#3A3A3A',
                    }}
                  >
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <OutcomeBar outcome={solutions.outcome} />

          {/* Built in-house panel */}
          <div
            style={{
              marginTop: 48,
              backgroundColor: '#000000',
              padding: '48px 40px',
              borderTop: '3px solid #A100FF',
              display: 'grid',
              gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
              gap: '0 64px',
              alignItems: 'center',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.22em',
                  color: 'rgba(255,255,255,0.2)',
                  marginBottom: 16,
                }}
              >
                THE LAB
              </p>
              <p
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: 'clamp(22px, 2.5vw, 34px)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                  letterSpacing: '-0.025em',
                }}
              >
                Built in-house.{'\n'}Running in production.
              </p>
            </div>
            <div>
              <p
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.5)',
                  marginBottom: 24,
                }}
              >
                Before we propose an agent system to a client, we run it ourselves. SARAH, JANE, and ZOYA are live inside our own practice. The Stack is the toolchain we built to get them there.
              </p>
              <a
                href="/lab"
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#A100FF',
                  textDecoration: 'none',
                  letterSpacing: '-0.01em',
                }}
              >
                See the Lab →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function OutcomeBar({ outcome }: { outcome: string }) {
  return (
    <div
      style={{
        borderLeft: '4px solid #C5E858',
        paddingLeft: 24,
        marginTop: 16,
      }}
    >
      <p
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 11,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          color: '#8A8A8A',
          marginBottom: 6,
        }}
      >
        OUTCOME
      </p>
      <p
        style={{
          fontFamily: 'Georgia, serif',
          fontStyle: 'italic',
          fontSize: 17,
          color: '#1A1A1A',
          lineHeight: 1.6,
        }}
      >
        {outcome}
      </p>
    </div>
  )
}
