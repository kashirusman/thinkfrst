'use client'

const ITEMS = 'ALSO TRUSTED BY · UNICEF · WHO · WORLD BANK · IOM · OGDCL · JAZZ · '

export default function TrustedByTicker() {
  return (
    <div
      className="marquee-outer"
      style={{ borderTop: '1px solid #E4E4E4', paddingTop: 32 }}
    >
      <div className="marquee-track">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#8A8A8A',
              whiteSpace: 'nowrap',
              paddingRight: 64,
            }}
          >
            {ITEMS}
          </span>
        ))}
      </div>
    </div>
  )
}
