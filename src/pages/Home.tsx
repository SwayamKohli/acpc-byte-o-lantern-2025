import { Link } from 'react-router-dom';
import CountdownTimer from '../components/CountdownTimer';
import EventFooter from '../components/EventFooter';

export default function Home() {
  const eventStartTime = new Date('2025-10-30T14:30:00+05:30'); // IST Time

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>

      {/* Countdown Timer */}
      <CountdownTimer targetDate={eventStartTime} />

      <p style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem', color: '#ddd' }}>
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

      {/* Event Overview */}
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.5rem', 
        borderRadius: '12px',
        marginBottom: '2rem'
      }}>
        <h2 className="section-header">Event Overview</h2>
        <p style={{ textAlign: 'center', fontSize: '1rem', lineHeight: 1.6 }}>
          Byte-o-Lantern is a Halloween-inspired coding adventure featuring themed logic puzzles.
          Teams will solve algorithmic challenges in a spooky, interactive UI — no full code submission required!
        </p>
      </div>

      {/* Key Details */}
      <div style={{ 
        backgroundColor: '#1A0A0A', 
        padding: '1.5rem', 
        borderRadius: '12px', 
        marginBottom: '2rem'
      }}>
        <h2 className="section-header">Key Details</h2>
        <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.05rem', lineHeight: 1.8 }}>
          <li><strong>📅 Date:</strong> 30th October 2025</li>
          <li><strong>👥 Team Size:</strong> Exactly 2 participants</li>
          <li><strong>🎟️ Registration:</strong> Free of cost</li>
        </ul>
      </div>

      {/* Rounds */}
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.5rem', 
        borderRadius: '12px'
      }}>
        <h2 className="section-header">Rounds</h2>
        <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.05rem', lineHeight: 1.8 }}>
          <li>• <strong>Spot the Curse:</strong> Find bugs in code snippets</li>
          <li>• <strong>Spell Sequence:</strong> Compose spooky function calls</li>
          <li>• <strong>Ghost Path:</strong> Solve visual algorithmic puzzles</li>
        </ul>
      </div>

      {/* Fallback Link */}
      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#888', marginTop: '2rem' }}>
        Having trouble?{' '}
        <Link 
          to="/register" 
          style={{ color: '#FF7F00', textDecoration: 'underline' }}
        >
          Register directly on Luma
        </Link>
      </p>
    <EventFooter />
    </div>
  );
}