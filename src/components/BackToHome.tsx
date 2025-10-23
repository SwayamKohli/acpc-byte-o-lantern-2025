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
          textDecoration: 'underline',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.25rem'
        }}
      >
        ← Back to Home
      </Link>
    </div>
  );
}