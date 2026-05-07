import Image from 'next/image'

interface FounderCardProps {
  initials: string
  name: string
  role: string
  bio: string
  image?: string
}

export default function FounderCard({ initials, name, role, bio, image }: FounderCardProps) {
  return (
    <div
      style={{
        border: '1px solid #E4E4E4',
        padding: '40px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {image ? (
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              overflow: 'hidden',
              flexShrink: 0,
              border: '2px solid #A100FF',
            }}
          >
            <Image
              src={image}
              alt={name}
              width={64}
              height={64}
              style={{ objectFit: 'cover', width: '100%', height: '100%' }}
            />
          </div>
        ) : (
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              backgroundColor: '#A100FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 18,
                color: '#081A2E',
              }}
            >
              {initials}
            </span>
          </div>
        )}
        <div>
          <h3
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 24,
              fontWeight: 700,
              color: '#1A1A1A',
              marginBottom: 4,
            }}
          >
            {name}
          </h3>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#8A8A8A',
            }}
          >
            {role}
          </p>
        </div>
      </div>

      <p
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 16,
          lineHeight: 1.6,
          color: '#3A3A3A',
        }}
      >
        {bio}
      </p>
    </div>
  )
}
