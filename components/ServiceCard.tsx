import Link from 'next/link'

interface ServiceCardProps {
  number: string
  title: string
  description: string
  href: string
}

function ForesightIcon() {
  return (
    <svg className="service-icon" width="28" height="28" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <circle cx="19" cy="19" r="14" stroke="#000000" strokeWidth="1.5" />
      <circle cx="19" cy="19" r="6"  stroke="#000000" strokeWidth="1.5" />
      <circle cx="19" cy="19" r="2"  fill="#000000" />
      <line x1="19" y1="4"  x2="19" y2="11" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="19" y1="27" x2="19" y2="34" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="4"  y1="19" x2="11" y2="19" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="27" y1="19" x2="34" y2="19" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function TrainingIcon() {
  return (
    <svg className="service-icon" width="28" height="28" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <circle cx="19" cy="13" r="5.5" stroke="#000000" strokeWidth="1.5" />
      <circle cx="8"  cy="13" r="3.5" stroke="#000000" strokeWidth="1.5" />
      <circle cx="30" cy="13" r="3.5" stroke="#000000" strokeWidth="1.5" />
      <path d="M8  18c-4 0-6.5 2-6.5 5"  stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 18c4  0 6.5 2 6.5 5"  stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13.5 20.5C10 21 5 23 5 27" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24.5 20.5C28 21 33 23 33 27" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13.5 20.5Q19 19 24.5 20.5" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function SolutionsIcon() {
  return (
    <svg className="service-icon" width="28" height="28" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <circle cx="19" cy="7"  r="3.5" stroke="#000000" strokeWidth="1.5" />
      <circle cx="7"  cy="29" r="3.5" stroke="#000000" strokeWidth="1.5" />
      <circle cx="31" cy="29" r="3.5" stroke="#000000" strokeWidth="1.5" />
      <circle cx="19" cy="21" r="3.5" stroke="#000000" strokeWidth="1.5" />
      <line x1="19" y1="10.5" x2="19" y2="17.5" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="23"   x2="9.5"  y2="26.5" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="22" y1="23"   x2="28.5" y2="26.5" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function ServiceIcon({ number }: { number: string }) {
  if (number === '01') return <ForesightIcon />
  if (number === '02') return <TrainingIcon />
  return <SolutionsIcon />
}

export default function ServiceCard({ number, title, href }: ServiceCardProps) {
  return (
    <Link href={href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div
        className="service-card"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E8E8E8',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          height: '100%',
          cursor: 'pointer',
        }}
      >
        <ServiceIcon number={number} />

        <span style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 11, fontWeight: 600,
          textTransform: 'uppercase' as const,
          letterSpacing: '0.18em', color: '#CCCCCC',
        }}>
          {number}
        </span>

        <h3 style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 'clamp(22px, 2.5vw, 28px)',
          fontWeight: 700, color: '#000000',
          lineHeight: 1.2, letterSpacing: '-0.02em',
          flex: 1,
        }}>
          {title}
        </h3>

        <span style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 13, fontWeight: 600, color: '#000000',
          letterSpacing: '0.01em',
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          Explore →
        </span>
      </div>
    </Link>
  )
}
