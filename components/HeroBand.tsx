interface HeroBandProps {
  eyebrow?: string
  headline: string
  subhead?: string
  subheadItalic?: boolean
  size?: 'full' | 'medium' | 'small'
  children?: React.ReactNode
}

export default function HeroBand({
  eyebrow,
  headline,
  subhead,
  subheadItalic = false,
  size = 'medium',
  children,
}: HeroBandProps) {
  const minHeight =
    size === 'full' ? '100vh' : size === 'medium' ? '52vh' : '44vh'

  return (
    <section
      className="hero-bg"
      style={{
        minHeight,
        display: 'flex',
        alignItems: 'flex-end',
        padding: '120px 24px 80px',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}>
        {eyebrow && (
          <p
            className="hero-item hero-item-0"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              color: 'rgba(255,255,255,0.25)',
              marginBottom: 20,
            }}
          >
            {eyebrow}
          </p>
        )}

        <h1
          className="hero-item hero-item-1"
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 'clamp(44px, 7.5vw, 88px)',
            fontWeight: 700,
            lineHeight: 1.0,
            color: '#FFFFFF',
            letterSpacing: '-0.025em',
            maxWidth: 860,
            marginBottom: subhead ? 24 : 0,
          }}
        >
          {headline}
        </h1>

        {subhead && (
          <p
            className="hero-item hero-item-2"
            style={{
              fontFamily: subheadItalic ? 'Georgia, "Times New Roman", serif' : 'Inter, system-ui, sans-serif',
              fontStyle: subheadItalic ? 'italic' : 'normal',
              fontSize: 'clamp(16px, 1.8vw, 20px)',
              lineHeight: 1.5,
              color: subheadItalic ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.45)',
              maxWidth: '60ch',
            }}
          >
            {subhead}
          </p>
        )}

        {children}
      </div>
    </section>
  )
}
