export default function HierarchyDiagram() {
  return (
    <div
      style={{
        border: '1px solid #D9D6CC',
        padding: '40px 32px',
        maxWidth: 480,
      }}
    >
      {/* Principal */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
        <div
          style={{
            border: '1px solid #081A2E',
            backgroundColor: '#F5F1E8',
            padding: '10px 24px',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 13,
            fontWeight: 500,
            color: '#1A1A1A',
            textAlign: 'center',
          }}
        >
          Bank Principal / CEO
        </div>
      </div>

      {/* Connector */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 0 }}>
        <div style={{ width: 1, height: 24, backgroundColor: '#D9D6CC' }} />
      </div>

      {/* Jane */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 0 }}>
        <div
          style={{
            backgroundColor: '#081A2E',
            border: '2px solid #C5E858',
            padding: '16px 40px',
            fontFamily: 'Georgia, serif',
            fontSize: 18,
            fontWeight: 700,
            color: '#F5F1E8',
            textAlign: 'center',
            minWidth: 200,
          }}
        >
          Jane
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 400,
              color: 'rgba(245,241,232,0.6)',
              marginTop: 4,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            AI Chief of Staff
          </div>
        </div>
      </div>

      {/* Connectors to Sarah row */}
      <svg
        width="100%"
        height="40"
        viewBox="0 0 400 40"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <line x1="200" y1="0" x2="200" y2="20" stroke="#D9D6CC" strokeWidth="1" />
        <line x1="80" y1="20" x2="320" y2="20" stroke="#D9D6CC" strokeWidth="1" />
        <line x1="80" y1="20" x2="80" y2="40" stroke="#D9D6CC" strokeWidth="1" />
        <line x1="200" y1="20" x2="200" y2="40" stroke="#D9D6CC" strokeWidth="1" />
        <line x1="320" y1="20" x2="320" y2="40" stroke="#D9D6CC" strokeWidth="1" />
      </svg>

      {/* Sarah row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 8,
        }}
      >
        {['Sarah', 'Inbox', 'Research'].map((label) => (
          <div
            key={label}
            style={{
              border: '1px solid #D9D6CC',
              backgroundColor: '#F5F1E8',
              padding: '10px 8px',
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 13,
              fontWeight: label === 'Sarah' ? 600 : 400,
              color: '#3A3A3A',
              textAlign: 'center',
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
