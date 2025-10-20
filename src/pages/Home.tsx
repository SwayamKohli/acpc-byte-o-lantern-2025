import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.1rem' }}>
        Halloween Hack ‘n Solve by Amity Competitive Programming Club (ACPC)
      </p>

      {/* Luma Embed */}
      <div style={{ 
        width: '100%', 
        maxWidth: '600px', 
        margin: '0 auto 2.5rem',
        borderRadius: '8px',
        overflow: 'hidden',
        border: '1px solid rgba(191, 203, 218, 0.5)'
      }}>
        <iframe
          src="https://luma.com/embed/event/evt-vTXfBEGQ6R7bHqk/simple"
          width="100%"
          height="450"
          frameBorder="0"
          allow="fullscreen; payment"
          aria-hidden="false"
          tabIndex={0}
          title="Byte-o-Lantern Registration"
          style={{ 
            border: 'none', 
            display: 'block',
            minHeight: '450px'
          }}
        />
      </div>

      {/* Fallback Link */}
      <p style={{ textAlign: 'center', fontSize: '0.95rem', color: '#aaa' }}>
        Can't see the form?{' '}
        <Link 
          to="/register" 
          style={{ color: '#FF7F00', textDecoration: 'underline' }}
        >
          Register directly on Luma
        </Link>
      </p>

      {/* Event Details (brief) */}
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.25rem', 
        borderRadius: '12px',
        marginTop: '2rem'
      }}>
        <h2 className="section-header">Event Details</h2>
        <p style={{ textAlign: 'center', fontSize: '1rem' }}>
          <strong>Date:</strong> 30th October 2025<br/>
          <strong>Team Size:</strong> 2 participants<br/>
          <strong>Entry:</strong> Free for all
        </p>
      </div>
    </div>
  );
}