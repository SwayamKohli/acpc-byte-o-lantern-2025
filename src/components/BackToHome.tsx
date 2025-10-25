import { Link } from 'react-router-dom';

export default function BackToHome() {
  return (
    <div style={{
      textAlign: 'center',
      marginBottom: '1.5rem',
      fontSize: '0.95rem'
    }}>
      <Link
        to="/"
        style={{
          color: '#FF7F00',
          textDecoration: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.6rem 1.2rem',
          borderRadius: '8px',
          border: '1px solid rgba(255, 127, 0, 0.3)',
          background: 'rgba(255, 127, 0, 0.05)',
          transition: 'all 0.3s ease',
          fontWeight: '500',
          boxShadow: '0 2px 8px rgba(255, 127, 0, 0.2)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(255, 127, 0, 0.15)';
          e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
          e.currentTarget.style.transform = 'translateX(-4px)';
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(255, 127, 0, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 127, 0, 0.05)';
          e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
          e.currentTarget.style.transform = 'translateX(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(255, 127, 0, 0.2)';
        }}
      >
        <span style={{ 
          fontSize: '1.2rem',
          transition: 'transform 0.3s ease'
        }}>←</span>
        <span>Back to Home</span>
      </Link>
    </div>
  );
}