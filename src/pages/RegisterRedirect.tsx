import { Link } from 'react-router-dom';
import BackToHome from '../components/BackToHome';
import EventFooter from '../components/EventFooter';

export default function RegisterRedirect() {
  return (
    <div className="container" style={{ 
      paddingTop: '3rem', 
      paddingBottom: '3rem',
      textAlign: 'center'
    }}>
    <BackToHome />
      <h1 className="spooky-title">Register for Byte-o-Lantern</h1>
      
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.5rem', 
        borderRadius: '12px',
        maxWidth: '600px',
        margin: '0 auto 2rem'
      }}>
        <p style={{ fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          Registration for <strong>Byte-o-Lantern</strong> is managed exclusively through Luma.
        </p>
        
        <a 
          href="https://luma.com/zcqxximk" 
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{ 
            display: 'inline-block',
            padding: '0.85rem 2rem',
            fontSize: '1.2rem',
            textDecoration: 'none'
          }}
        >
          Register Now on Luma
        </a>

        <p style={{ marginTop: '1.25rem', fontSize: '0.95rem', color: '#aaa' }}>
          📌 <strong>Note:</strong> For outside Amity students, registration closes on<br/>
          <strong>28th October at 12 AM IST!</strong>
        </p>
      </div>

      <Link to="/" style={{ color: '#FF7F00', textDecoration: 'underline' }}>
        ← Back to Home
      </Link>
    <EventFooter />
    </div>
  );
}