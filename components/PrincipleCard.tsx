interface PrincipleCardProps {
  number: string
  headline: string
  body: string
}

export default function PrincipleCard({ number, headline, body }: PrincipleCardProps) {
  return (
    <div
      style={{
        borderTop: '4px solid #A100FF',
        paddingTop: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 11,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          color: '#8A8A8A',
        }}
      >
        {number}
      </span>
      <h3
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: 22,
          fontWeight: 700,
          color: '#1A1A1A',
          lineHeight: 1.25,
        }}
      >
        {headline}
      </h3>
      <p
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 16,
          lineHeight: 1.6,
          color: '#3A3A3A',
        }}
      >
        {body}
      </p>
    </div>
  )
}
